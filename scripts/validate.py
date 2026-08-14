#!/usr/bin/env python3
# Dependency-free structural checks for the portfolio.

from __future__ import annotations

import re
import shutil
import subprocess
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
        "README.md",
        "PROFILE-PHOTO.md",
        "replace-profile.bat",
        "profile-input/README.txt",
        "scripts/prepare_profile.py",
        "assets/css/style.css",
        "assets/js/projects-data.js",
        "assets/js/main.js",
        "assets/js/home.js",
        "assets/js/project.js",
        "assets/images/profile-placeholder.webp",
        "assets/icons/projects/vision.svg",
        "assets/icons/projects/hemocytometer.svg",
        "assets/icons/projects/predictive-analysis.svg",
        "assets/icons/projects/water-quality.svg",
        "assets/icons/projects/rgb.svg",
        "assets/icons/projects/shrimp.svg",
        "assets/icons/projects/find.svg",
        "assets/images/portfolio/master-system-design.webp",
        "assets/images/portfolio/master-prototype-assembly.webp",
        "assets/images/portfolio/master-dgs-prototype.webp",
        "assets/images/portfolio/master-integrated-predictions.webp",
        "assets/images/portfolio/master-feature-model-performance.webp",
        "assets/images/portfolio/hemocytometer-before.webp",
        "assets/images/portfolio/hemocytometer-after.webp",
        "assets/images/portfolio/bachelor-polychromatic-optical-path.webp",
        "assets/images/portfolio/bachelor-monochromatic-optical-path.webp",
        "assets/images/portfolio/bachelor-polychromatic-prototype.webp",
        "assets/images/portfolio/bachelor-monochromatic-prototype.webp",
        "assets/images/portfolio/bachelor-classification-comparison.webp",
        "assets/images/portfolio/bachelor-regression-calibration.webp",
        "assets/images/portfolio/rgb-reconstruction-overview.webp",
        "assets/images/portfolio/rgb-spectral-signatures.webp",
        "assets/images/portfolio/rgb-relative-heatmap.webp",
        "assets/images/portfolio/rgb-model-performance.webp",
        "assets/images/portfolio/water-quality-development-overview.webp",
        "assets/images/portfolio/water-quality-training-2024.webp",
        "assets/images/portfolio/water-quality-field-2024.webp",
        "assets/images/portfolio/water-quality-training-2025.webp",
        "assets/images/portfolio/water-quality-field-2025.webp",
        "assets/images/portfolio/anidect-deployment-summary.webp",
        "assets/images/portfolio/anidect-card-kit.webp",
        "assets/images/portfolio/infoglobal-system-block.webp",
        "assets/images/portfolio/infoglobal-schematic.webp",
        "assets/images/portfolio/infoglobal-pcb-layout.webp",
        "assets/images/portfolio/infoglobal-pcb-3d.webp",
        "assets/images/portfolio/infoglobal-pcb-assembled.webp",
        "assets/images/portfolio/infoglobal-pitot-test.webp",
        "assets/images/portfolio/infoglobal-serial-output.webp",
        "assets/icons/projects/altimeter-pcb.svg",
        "assets/documents/Infoglobal_Altitude_Measurement_Internship_Report.pdf",
        "assets/documents/Infoglobal_Altitude_Measurement_Presentation.pptx",
        "assets/documents/Infoglobal_Altitude_Airspeed_KiCad_Source.rar",
        "assets/documents/CV_Rahmat_Maghrobi_Alwafi.pdf",
        "assets/documents/semiconductor/Introduction_to_Semiconductor_Packaging.pdf",
        "assets/documents/semiconductor/Semiconductor_Packaging_Manufacturing.pdf",
        "assets/documents/semiconductor/Advanced_Semiconductor_Packaging.pdf",
        "assets/documents/semiconductor/Fundamentals_of_Semiconductor_Characterization.pdf",
        "assets/documents/semiconductor/Electrical_Characterization_Diodes.pdf",
        "assets/documents/semiconductor/Electrical_Characterization_MOSFETs.pdf",
        "assets/documents/semiconductor/Electrical_Properties_and_Semiconductors.pdf",
        "assets/documents/semiconductor/Electron_and_Ion_Beam_Characterization.pdf",
        "assets/documents/semiconductor/Optical_and_X-Ray_Characterization.pdf",
        "assets/documents/Shrimp_Dataset_Studio_GitHub_Ready_v3.zip",
        "assets/documents/Bachelor_Final_Project_Rahmat_Maghrobi_Alwafi.pdf",
        ".github/workflows/pages.yml",
        ".nojekyll",
    ]
    missing = [item for item in required if not (ROOT / item).exists()]
    if missing:
        fail(f"Missing required files: {', '.join(missing)}")


def check_html_references() -> None:
    pattern = re.compile(r"(?:href|src)=[\"']([^\"']+)[\"']", re.IGNORECASE)
    ignored = ("#", "http://", "https://", "mailto:", "tel:", "javascript:")
    for html in HTML_FILES:
        text = html.read_text(encoding="utf-8")
        if "<title>" not in text:
            fail(f"Missing title in {html.name}")
        if "viewport-fit=cover" not in text:
            fail(f"Missing mobile safe-area viewport setting in {html.name}")
        for reference in pattern.findall(text):
            if reference.startswith(ignored):
                continue
            path = reference.split("?", 1)[0].split("#", 1)[0]
            if path and not (ROOT / path).exists():
                fail(f"Broken reference in {html.name}: {reference}")


def check_project_data() -> None:
    data = (ROOT / "assets/js/projects-data.js").read_text(encoding="utf-8")
    slugs = re.findall(r'"slug":\s*"([^"]+)"', data)
    codes = re.findall(r'"code":\s*"([^"]+)"', data)
    icons = re.findall(r'"icon":\s*"([^"]+)"', data)

    if len(slugs) != 8 or len(set(slugs)) != 8:
        fail(f"Expected 8 unique projects, found {len(set(slugs))}")
    if len(codes) != len(slugs) or len(set(codes)) != len(codes):
        fail("Each project needs a unique code")
    if len(icons) != len(slugs) or len(set(icons)) != len(icons):
        fail("Each project needs one unique SVG icon filename")

    for icon in icons:
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]*\.svg", icon):
            fail(f"Invalid project icon filename: {icon}")
        if not (ROOT / "assets/icons/projects" / icon).exists():
            fail(f"Missing project icon: assets/icons/projects/{icon}")

    for reference in re.findall(r'"(?:src|href)":\s*"(assets/[^"]+)"', data):
        if not (ROOT / reference).exists():
            fail(f"Missing project asset: {reference}")


def check_content_contract() -> None:
    index = (ROOT / "index.html").read_text(encoding="utf-8")
    project = (ROOT / "project.html").read_text(encoding="utf-8")
    css = (ROOT / "assets/css/style.css").read_text(encoding="utf-8")
    main = (ROOT / "assets/js/main.js").read_text(encoding="utf-8")
    project_js = (ROOT / "assets/js/project.js").read_text(encoding="utf-8")

    if "Thesis and final project books" in index or "document-grid" in index:
        fail("Standalone research-book section is still present")
    if index.count('class="timeline-resources"') != 2:
        fail("Degree books must be linked from the two education entries")
    if "assets/images/covers" in index + project + css + main:
        fail("Generated project cover references are still present")
    if (ROOT / "assets/images/covers").exists():
        fail("Unused project cover directory is still present")
    if "projectMark" not in main or "assets/icons/projects/" not in main:
        fail("Shared external SVG project icon renderer is missing")
    if 'class="project-mark-icon"' not in main or "object-fit: contain" not in css:
        fail("Project SVG image renderer is missing")
    if "mask-image: var(--project-icon)" in css or "--project-icon" in main:
        fail("Legacy CSS mask renderer is still present")
    if 'class="mobile-dock"' not in index or 'class="mobile-dock"' not in project:
        fail("Mobile quick navigation is missing")
    if "@media (max-width: 760px)" not in css:
        fail("Primary mobile breakpoint is missing")
    if "min-height: 100dvh" not in css:
        fail("Hero must use dynamic viewport height")
    if "prefers-reduced-motion" not in css:
        fail("Reduced-motion fallback is missing")
    if "overflow-x: clip" not in css:
        fail("Horizontal overflow protection is missing")
    if "result-showcase" not in index or "result-card" not in index:
        fail("Curated analytical visual section is missing")
    if "System evidence" in index or "Optical systems, prototypes, and validation" in index:
        fail("Duplicated homepage evidence section is still present")
    if "portrait-metrics" in index or "portrait-metrics" in css:
        fail("Portrait metric overlay is still present")
    project_data = (ROOT / "assets/js/projects-data.js").read_text(encoding="utf-8")
    if "visual-chapter-list" not in css or "visual-chapter-feature-grid" not in css or "project-image-button" not in project_js:
        fail("Integrated project narrative is missing")
    if "visualGroups" not in project_data or project_data.count('"storyTitle"') != 8:
        fail("Each project needs an ordered case-study narrative")
    if project_data.count('"brief"') != 8:
        fail("Each project needs one structured engineering brief")
    for field in ('"objective"', '"system"', '"method"', '"output"'):
        if project_data.count(field) != 8:
            fail(f"Each project brief needs the field {field}")
    if "project-brief-grid" not in css or "briefEntries" not in project_js:
        fail("Structured Objective/System/Method/Output rendering is missing")
    if "width: min(100%, 1060px)" not in css or "justify-self: end" not in css:
        fail("Centred Hero composition is missing")
    if "water-quality-development-overview.webp" not in project_data or "anidect-deployment-summary.webp" not in project_data:
        fail("The latest Water Quality Meter and Anidect content is missing")
    if "Key evidence" not in project_js or "Project overview" not in project_js:
        fail("Project page copy and sidebar structure are incomplete")
    if index.count("assets/images/portfolio/") < 4:
        fail("Homepage analytical selection is incomplete")
    if "SMAN 2 Surabaya" not in index or "Aug 2018 – Jul 2020" not in index:
        fail("SMAN 2 Surabaya education entry is missing")
    if "credential-disclosure" not in index or "9 verified PDFs" not in index:
        fail("Semiconductor certificate disclosure is missing")
    if "Shrimp Dataset Studio source package" not in project_data or "leakage-safe" not in project_data:
        fail("Expanded Shrimp Dataset Studio case study is missing")
    if "https://github.com/Rahmaghrobi/Anidect" not in (ROOT / "assets/js/projects-data.js").read_text(encoding="utf-8"):
        fail("Animal Card Detection repository link is missing")
    if "infoglobal-drone-altitude-pcb" not in project_data or "infoglobal-pcb-assembled.webp" not in project_data:
        fail("Infoglobal internship case study or PCB evidence is missing")
    if "experience-project-grid" not in css or "View internship case study" not in index:
        fail("Infoglobal experience evidence is not integrated into the timeline")


def check_profile_photo_setup() -> None:
    index = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "assets/css/style.css").read_text(encoding="utf-8")
    script = (ROOT / "scripts/prepare_profile.py").read_text(encoding="utf-8")

    if index.count('src="assets/images/profile-photo.webp"') != 1:
        fail("Hero must reference profile-photo.webp exactly once")
    if 'class="profile-photo"' not in index or 'decoding="async"' not in index:
        fail("Responsive profile image markup is incomplete")
    if "assets/images/profile-placeholder.webp" not in index:
        fail("Profile image fallback is missing")
    if "object-fit: cover" not in css:
        fail("Profile photo must use object-fit: cover")
    if "height: auto; aspect-ratio: 4 / 5" not in css:
        fail("Profile photo must scale from its width instead of retaining the HTML height attribute")
    if "@media (min-width: 821px) and (max-height: 820px)" not in css:
        fail("Low-height desktop Hero sizing is missing")
    if "--profile-position-x" not in css or "--profile-position-y" not in css:
        fail("Editable profile focal-position variables are missing")
    if "TARGET_WIDTH = 900" not in script or "TARGET_HEIGHT = 1125" not in script:
        fail("Profile preparation script must export the documented 4:5 dimensions")
    if "ImageOps.exif_transpose" not in script or 'format="WEBP"' not in script:
        fail("Profile preparation script is missing orientation correction or WebP export")


def check_no_build_runtime() -> None:
    forbidden_names = {"hugoblox.yaml", "hugo.yaml", "go.mod", "package.json"}
    forbidden_directories = {"node_modules", "public", "resources"}
    for path in ROOT.rglob("*"):
        if path.name in forbidden_names:
            fail(f"Found unsupported build file: {path.relative_to(ROOT)}")
        if path.is_dir() and path.name in forbidden_directories:
            fail(f"Found unsupported build output or dependency directory: {path.relative_to(ROOT)}")


def check_javascript_syntax() -> None:
    node = shutil.which("node")
    if not node:
        print("SKIP: Node.js is unavailable; JavaScript syntax check was not run.")
        return
    for path in JS_FILES:
        result = subprocess.run([node, "--check", str(path)], capture_output=True, text=True, check=False)
        if result.returncode:
            fail(f"JavaScript syntax error in {path.name}: {result.stderr.strip()}")


def main() -> None:
    check_required_files()
    check_html_references()
    check_project_data()
    check_content_contract()
    check_profile_photo_setup()
    check_no_build_runtime()
    check_javascript_syntax()
    print("PASS: portfolio structure, supplied visual assets, profile workflow, project data, responsive layout, and JavaScript are valid.")


if __name__ == "__main__":
    main()
