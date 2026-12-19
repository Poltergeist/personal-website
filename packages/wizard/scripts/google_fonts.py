"""Shared helpers for downloading full font files from github.com/google/fonts."""
import json
import os
import urllib.request


def get(url: str) -> bytes:
    headers = {"User-Agent": "personal-website-font-tools"}
    if token := os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = f"Bearer {token}"
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers)) as r:
        return r.read()


def list_family(family: str) -> list[dict]:
    """Directory listing (name, download_url, ...) of a family in google/fonts."""
    slug = family.replace(" ", "").lower()
    for lic in ("ofl", "apache", "ufl"):
        try:
            return json.loads(get(f"https://api.github.com/repos/google/fonts/contents/{lic}/{slug}"))
        except Exception:
            continue
    raise SystemExit(f"Not found in google/fonts: {family}")
