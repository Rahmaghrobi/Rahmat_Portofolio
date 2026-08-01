#!/usr/bin/env python3
"""Dependency-free structural checks for the static portfolio."""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = tuple(ROOT.glob("*.html"))
JS_FILES = tuple((ROOT / "assets/js").glob("*.js"))


def fail(message: str) -> None:
    print(f"FAIL: {message}")
    raise SystemExit(1)


def check_required_files() -> None:
    required = [
        "index.html",
        "project.html",
        "404.html",
        "assets/css/style.css",
        "assets/js/projects-data.js",
        "assets/js/main.js",
        "assets/js/home.js",
        "assets/js/project.js",
        "assets/documents/CV_Rahmat_Maghrobi_Alwafi.pdf",
        ".github/workflows/pages.yml",
        ".nojekyll",
    ]
    missing = [item for item in required if not (ROOT / item).exists()]
    if missing:
        fail(f"Missing required files: {', '.join(missing)}")


def check_html_references() -> None:
    pattern = re.compile(r'''(?:href|src)=["']([^"']+)["']''', re.IGNORECASE)
    ignored = ("#", "http://", "https://", "mailto:", "tel:", "javascript:")
    for html in HTML_FILES:
        text = html.read_text(encoding="utf-8")
        if "<title>" not in text:
            fail(f"Missing title in {html.name}")
        for reference in pattern.findall(text):
            if reference.startswith(ignored):
                continue
            path = reference.split("?", 1)[0].split("#", 1)[0]
            if path and not (ROOT / path).exists():
                fail(f"Broken reference in {html.name}: {reference}")


def check_project_assets() -> None:
    data = (ROOT / "assets/js/projects-data.js").read_text(encoding="utf-8")
    slugs = re.findall(r'"slug":\s*"([^"]+)"', data)
    if len(slugs) != 7 or len(set(slugs)) != 7:
        fail(f"Expected 7 unique projects, found {len(set(slugs))}")
    for slug in slugs:
        cover = ROOT / "assets/images/covers" / f"{slug}.svg"
        if not cover.exists():
            fail(f"Missing project cover: {cover.relative_to(ROOT)}")
    for image in re.findall(r'"src":\s*"([^"]+)"', data):
        if not (ROOT / image).exists():
            fail(f"Missing project image: {image}")


def check_no_hugo_runtime() -> None:
    excluded = {"README.md", "AGENTS.md"}
    forbidden = ("hugoblox.yaml", "hugo.yaml", "go.mod", "node_modules")
    for path in ROOT.rglob("*"):
        if not path.is_file() or path.name in excluded or ".git" in path.parts:
            continue
        if path.suffix.lower() not in {".html", ".css", ".js", ".yml", ".yaml", ".json", ".txt"}:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore").lower()
        if any(token in text for token in forbidden):
            fail(f"Found Hugo or build-system runtime reference in {path.relative_to(ROOT)}")


def check_javascript_syntax() -> None:
    for path in JS_FILES:
        result = subprocess.run(["node", "--check", str(path)], capture_output=True, text=True)
        if result.returncode:
            fail(f"JavaScript syntax error in {path.name}: {result.stderr.strip()}")


def main() -> None:
    check_required_files()
    check_html_references()
    check_project_assets()
    check_no_hugo_runtime()
    check_javascript_syntax()
    print("PASS: static portfolio structure, assets, project data, and JavaScript syntax are valid.")


if __name__ == "__main__":
    main()
