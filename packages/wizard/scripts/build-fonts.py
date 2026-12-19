#!/usr/bin/env python3
"""
Self-host the fonts chosen in packages/tokens/tokens.json.

    pnpm fonts            (from the repo root)

For every family used (heading, body, ui, mono) this downloads the *full* font files from
github.com/google/fonts, keeps every OpenType feature and variable axis, subsets them to
Latin and Latin Extended (two files, selected by unicode-range), and writes:

    packages/tokens/fonts/*.woff2         the font files
    packages/tokens/fonts/licenses/*      the families' licence files
    packages/tokens/fonts/manifest.json   what was built (the wizard reads this)
    packages/tokens/fonts.css             @font-face rules

Set GITHUB_TOKEN to avoid GitHub's anonymous rate limit.
"""
import io
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

sys.path.insert(0, str(Path(__file__).resolve().parent))
from google_fonts import get, list_family  # noqa: E402

TOKENS = Path(__file__).resolve().parents[2] / "tokens"
OUT = TOKENS / "fonts"

# Same split as Google Fonts' own "latin" and "latin-ext" subsets.
SUBSETS = {
    "latin": "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, "
    "U+2000-206F, U+20AC, U+2122, U+2190-2199, U+2212, U+2215, U+FEFF, U+FFFD",
    "latin-ext": "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, "
    "U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
}


def codepoints(spec: str) -> set[int]:
    out: set[int] = set()
    for part in spec.split(","):
        part = part.strip().removeprefix("U+")
        lo, _, hi = part.partition("-")
        out.update(range(int(lo, 16), int(hi or lo, 16) + 1))
    return out


def pick_files(listing: list[dict]) -> list[dict]:
    """Variable files if the family has them, otherwise every static style."""
    ttfs = [e for e in listing if e["name"].endswith(".ttf")]
    variable = [e for e in ttfs if "[" in e["name"]]
    return variable or ttfs


def describe(font: TTFont, filename: str) -> dict:
    italic = "italic" in filename.lower() or bool(font["OS/2"].fsSelection & 1)
    axes = {a.axisTag: (a.minValue, a.maxValue) for a in font["fvar"].axes} if "fvar" in font else {}
    if "wght" in axes:
        lo, hi = axes["wght"]
        weight, weight_css = f"{int(lo)}-{int(hi)}", f"{int(lo)} {int(hi)}"
    else:
        weight = weight_css = str(font["OS/2"].usWeightClass)
    stretch = None
    if "wdth" in axes:
        lo, hi = axes["wdth"]
        stretch = f"{lo:g}% {hi:g}%"
    return {"italic": italic, "weight": weight, "weight_css": weight_css, "stretch": stretch, "axes": sorted(axes)}


def subset_font(data: bytes, unicodes: set[int]) -> bytes | None:
    font = TTFont(io.BytesIO(data))
    if not unicodes & set(font.getBestCmap()):
        return None
    opts = subset.Options()
    opts.layout_features = ["*"]  # keep every OpenType feature (small caps, figures, ...)
    opts.name_IDs = ["*"]
    opts.name_languages = ["*"]
    opts.notdef_outline = True
    opts.hinting = False
    opts.desubroutinize = True
    opts.flavor = "woff2"
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=unicodes)
    sub.subset(font)
    buf = io.BytesIO()
    font.flavor = "woff2"
    font.save(buf)
    return buf.getvalue()


def main() -> None:
    decisions = json.loads((TOKENS / "tokens.json").read_text())["decisions"]["fonts"]
    families = list(dict.fromkeys(decisions[r] for r in ("heading", "body", "ui", "mono")))

    OUT.mkdir(exist_ok=True)
    (OUT / "licenses").mkdir(exist_ok=True)
    for old in list(OUT.glob("*.woff2")) + list((OUT / "licenses").glob("*")):
        old.unlink()

    faces, files = [], []
    for family in families:
        slug = re.sub(r"[^a-z0-9]+", "-", family.lower()).strip("-")
        listing = list_family(family)
        lic = next((e for e in listing if e["name"] in ("OFL.txt", "LICENSE.txt", "UFL.txt")), None)
        if lic:
            (OUT / "licenses" / f"{slug}-{lic['name']}").write_bytes(get(lic["download_url"]))
        for entry in pick_files(listing):
            data = get(entry["download_url"])
            info = describe(TTFont(io.BytesIO(data)), entry["name"])
            style = "italic" if info["italic"] else "normal"
            for name, spec in SUBSETS.items():
                woff2 = subset_font(data, codepoints(spec))
                if woff2 is None:
                    continue
                fname = f"{slug}-{info['weight']}-{style}-{name}.woff2"
                (OUT / fname).write_bytes(woff2)
                files.append({"file": fname, "family": family, "bytes": len(woff2)})
                rules = [
                    f'  font-family: "{family}";',
                    f"  font-style: {style};",
                    f"  font-weight: {info['weight_css']};",
                ]
                if info["stretch"]:
                    rules.append(f"  font-stretch: {info['stretch']};")
                rules += [
                    "  font-display: swap;",
                    f'  src: url("./fonts/{fname}") format("woff2");',
                    f"  unicode-range: {spec};",
                ]
                faces.append(f"/* {family} {style} {info['weight']}{' (' + ','.join(info['axes']) + ')' if info['axes'] else ''}, {name} */\n@font-face {{\n" + "\n".join(rules) + "\n}")
            print(f"  {family:22} {entry['name']}", file=sys.stderr)

    header = (
        "/*\n * Self-hosted fonts. Generated by `pnpm fonts` from packages/tokens/tokens.json.\n"
        " * Full font files from github.com/google/fonts: all OpenType features and variable axes kept,\n"
        " * subset to Latin + Latin Extended. Licences: ./fonts/licenses/. Do not edit by hand.\n */\n\n"
    )
    (TOKENS / "fonts.css").write_text(header + "\n\n".join(faces) + "\n")
    manifest = {
        "generated": datetime.now(timezone.utc).isoformat(),
        "families": families,
        "roles": {r: decisions[r] for r in ("heading", "body", "ui", "mono")},
        "files": files,
    }
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")

    total = sum(f["bytes"] for f in files)
    print(f"\nWrote {len(files)} files ({total / 1024:.0f} KiB) to {OUT.relative_to(TOKENS.parent.parent)}", file=sys.stderr)
    for f in files:
        print(f"  {f['bytes'] / 1024:7.1f} KiB  {f['file']}", file=sys.stderr)


if __name__ == "__main__":
    main()
