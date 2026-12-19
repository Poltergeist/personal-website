#!/usr/bin/env python3
"""
Regenerate src/font-features.ts from the full font files in github.com/google/fonts.

Run this after adding or removing a font in src/fonts.ts:

    python3 -m venv .venv && .venv/bin/pip install fonttools
    .venv/bin/python scripts/gen-font-features.py

Set GITHUB_TOKEN to avoid GitHub's anonymous rate limit (60 requests/hour).
"""
import argparse, json, os, re, sys, tempfile, urllib.request
from pathlib import Path

from fontTools.ttLib import TTFont

HERE = Path(__file__).resolve().parent.parent
TAGS = ["smcp", "c2sc", "onum", "lnum", "tnum", "pnum", "frac", "sups", "subs", "zero", "case", "liga", "dlig"]
CODE_LIG = re.compile(r"^(hyphen|equal|less|greater|exclam|bar|slash|colon|ampersand|asterisk|numbersign)(_(hyphen|equal|less|greater|exclam|bar|slash|colon|ampersand|asterisk|numbersign))+(\.liga|\.calt|\.code)?$|\.liga$")


def get(url: str) -> bytes:
    headers = {"User-Agent": "font-features-generator"}
    if token := os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = f"Bearer {token}"
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers)) as r:
        return r.read()


def catalogue() -> list[str]:
    src = (HERE / "src" / "fonts.ts").read_text()
    return re.findall(r'^\s*f\("([^"]+)", "(?:serif|sans|display|mono)"', src, re.M)


def fetch_family(family: str, dest: Path) -> list[Path]:
    slug = family.replace(" ", "").lower()
    for lic in ("ofl", "apache", "ufl"):
        try:
            listing = json.loads(get(f"https://api.github.com/repos/google/fonts/contents/{lic}/{slug}"))
            break
        except Exception:
            continue
    else:
        raise SystemExit(f"Not found in google/fonts: {family}")
    ttfs = [e for e in listing if e["name"].endswith(".ttf")]
    roman = [e for e in ttfs if "italic" not in e["name"].lower()]
    roman = [e for e in roman if "regular" in e["name"].lower() or "[" in e["name"]] or roman
    italic = [e for e in ttfs if "italic" in e["name"].lower()]
    out = []
    for e in roman[:1] + italic[:1]:
        p = dest / e["name"]
        p.write_bytes(get(e["download_url"]))
        out.append(p)
    return out


def analyse(files: list[Path]) -> dict:
    roman = next(p for p in files if "italic" not in p.name.lower())
    f = TTFont(roman)
    feats = {r.FeatureTag for r in f["GSUB"].table.FeatureList.FeatureRecord} if "GSUB" in f else set()
    cmap = f.getBestCmap()
    has = lambda s: all(ord(c) in cmap for c in s)
    glyphs = f.getGlyphOrder()
    return {
        "italic": any("italic" in p.name.lower() for p in files),
        "axes": {a.axisTag: [int(a.minValue), int(a.maxValue)] for a in f["fvar"].axes} if "fvar" in f else {},
        "glyphs": len(glyphs),
        "features": [t for t in TAGS if t in feats],
        "stylisticSets": sum(1 for t in feats if re.fullmatch(r"ss\d\d", t)),
        "characterVariants": sum(1 for t in feats if re.fullmatch(r"cv\d\d", t)),
        "codeLigatures": sum(1 for g in glyphs if CODE_LIG.search(g) and "_" in g) >= 10,
        "scripts": [k for k, ok in [("latin-ext", has("ąęłőűřšžčğ")), ("vietnamese", has("ạừỹđ")),
                                    ("cyrillic", has("ЖжЯя")), ("greek", has("ΩωλΣ"))] if ok],
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(HERE / "src" / "font-features.ts"))
    args = ap.parse_args()
    result = {}
    with tempfile.TemporaryDirectory() as tmp:
        for family in catalogue():
            d = Path(tmp) / family.replace(" ", "")
            d.mkdir()
            result[family] = analyse(fetch_family(family, d))
            print(f"{family:24} {' '.join(result[family]['features'])}", file=sys.stderr)
    ts = [
        "// Generated from the full font files in github.com/google/fonts (not the reduced files Google Fonts serves).",
        "// Regenerate rather than edit by hand: packages/wizard/scripts/gen-font-features.py",
        "",
        "export type FeatureTag = " + " | ".join(f'"{t}"' for t in TAGS) + ";",
        "",
        "export interface FontFeatures {", "  italic: boolean;", "  axes: Record<string, [number, number]>;",
        "  glyphs: number;", "  features: FeatureTag[];", "  stylisticSets: number;", "  characterVariants: number;",
        "  codeLigatures: boolean;", "  scripts: string[];", "}",
        "",
        "export const FONT_FEATURES: Record<string, FontFeatures> = " + json.dumps(result, indent=2, ensure_ascii=False) + ";",
        "",
    ]
    Path(args.out).write_text("\n".join(ts))
    print(f"Wrote {args.out} ({len(result)} fonts)", file=sys.stderr)


if __name__ == "__main__":
    main()
