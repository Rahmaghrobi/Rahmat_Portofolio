#!/usr/bin/env python3
"""Prepare a profile portrait for the static portfolio.

The script performs EXIF orientation correction, focal-point-aware 4:5 cropping,
resizing, and high-quality WebP export. It intentionally does not use face
beautification or generative processing.
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

try:
    from PIL import Image, ImageEnhance, ImageOps
except ImportError as exc:  # pragma: no cover - user environment guidance
    raise SystemExit(
        "Pillow is required. Install it with: python -m pip install Pillow"
    ) from exc

ROOT = Path(__file__).resolve().parents[1]
INPUT_DIR = ROOT / "profile-input"
DEFAULT_OUTPUT = ROOT / "assets/images/profile-photo.webp"
SUPPORTED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
TARGET_WIDTH = 900
TARGET_HEIGHT = 1125


def clamp(value: float, minimum: float, maximum: float) -> float:
    return max(minimum, min(maximum, value))


def find_source() -> Path:
    candidates = sorted(
        path
        for path in INPUT_DIR.iterdir()
        if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS
    )
    if not candidates:
        raise FileNotFoundError(
            "No source photo found in profile-input/. Add one JPG, PNG, or WebP file."
        )
    if len(candidates) > 1:
        names = ", ".join(path.name for path in candidates)
        raise RuntimeError(
            f"More than one source photo was found: {names}. Keep only one file or pass a path explicitly."
        )
    return candidates[0]


def crop_around_focus(
    image: Image.Image,
    target_ratio: float,
    focus_x: float,
    focus_y: float,
) -> Image.Image:
    width, height = image.size
    source_ratio = width / height

    focus_px_x = focus_x * width
    focus_px_y = focus_y * height

    if source_ratio > target_ratio:
        crop_height = height
        crop_width = int(round(crop_height * target_ratio))
        left = int(round(focus_px_x - crop_width / 2))
        left = int(clamp(left, 0, width - crop_width))
        top = 0
    else:
        crop_width = width
        crop_height = int(round(crop_width / target_ratio))
        left = 0
        top = int(round(focus_px_y - crop_height / 2))
        top = int(clamp(top, 0, height - crop_height))

    return image.crop((left, top, left + crop_width, top + crop_height))


def prepare_photo(
    source: Path,
    output: Path,
    focus_x: float,
    focus_y: float,
    quality: int,
    brightness: float,
    contrast: float,
    sharpness: float,
) -> None:
    with Image.open(source) as opened:
        image = ImageOps.exif_transpose(opened)
        image = image.convert("RGB")

        cropped = crop_around_focus(
            image,
            target_ratio=TARGET_WIDTH / TARGET_HEIGHT,
            focus_x=focus_x,
            focus_y=focus_y,
        )
        resized = cropped.resize(
            (TARGET_WIDTH, TARGET_HEIGHT),
            Image.Resampling.LANCZOS,
        )

        if brightness != 1.0:
            resized = ImageEnhance.Brightness(resized).enhance(brightness)
        if contrast != 1.0:
            resized = ImageEnhance.Contrast(resized).enhance(contrast)
        if sharpness != 1.0:
            resized = ImageEnhance.Sharpness(resized).enhance(sharpness)

        output.parent.mkdir(parents=True, exist_ok=True)
        resized.save(
            output,
            format="WEBP",
            quality=quality,
            method=6,
            optimize=True,
            exif=b"",
        )


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Crop and export a profile photo for the portfolio."
    )
    parser.add_argument(
        "source",
        nargs="?",
        type=Path,
        help="Source JPG, PNG, or WebP. When omitted, one file is read from profile-input/.",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=DEFAULT_OUTPUT,
        help="Output path. Default: assets/images/profile-photo.webp",
    )
    parser.add_argument(
        "--focus-x",
        type=float,
        default=0.50,
        help="Horizontal focal point from 0.0 (left) to 1.0 (right). Default: 0.50",
    )
    parser.add_argument(
        "--focus-y",
        type=float,
        default=0.42,
        help="Vertical focal point from 0.0 (top) to 1.0 (bottom). Default: 0.42",
    )
    parser.add_argument(
        "--quality",
        type=int,
        default=88,
        help="WebP quality from 1 to 100. Default: 88",
    )
    parser.add_argument(
        "--brightness",
        type=float,
        default=1.0,
        help="Brightness multiplier. Keep 1.0 for no change.",
    )
    parser.add_argument(
        "--contrast",
        type=float,
        default=1.0,
        help="Contrast multiplier. Keep 1.0 for no change.",
    )
    parser.add_argument(
        "--sharpness",
        type=float,
        default=1.0,
        help="Sharpness multiplier. Keep 1.0 for no change.",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()

    try:
        source = args.source.resolve() if args.source else find_source()
    except (FileNotFoundError, RuntimeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if not source.exists() or not source.is_file():
        print(f"ERROR: Source photo not found: {source}", file=sys.stderr)
        return 1
    if source.suffix.lower() not in SUPPORTED_EXTENSIONS:
        allowed = ", ".join(sorted(SUPPORTED_EXTENSIONS))
        print(f"ERROR: Unsupported image format. Use one of: {allowed}", file=sys.stderr)
        return 1

    if not 0.0 <= args.focus_x <= 1.0 or not 0.0 <= args.focus_y <= 1.0:
        print("ERROR: --focus-x and --focus-y must be between 0.0 and 1.0", file=sys.stderr)
        return 1
    if not 1 <= args.quality <= 100:
        print("ERROR: --quality must be between 1 and 100", file=sys.stderr)
        return 1
    if min(args.brightness, args.contrast, args.sharpness) <= 0:
        print("ERROR: Image adjustment multipliers must be greater than zero", file=sys.stderr)
        return 1

    output = args.output
    if not output.is_absolute():
        output = (ROOT / output).resolve()

    try:
        prepare_photo(
            source=source,
            output=output,
            focus_x=args.focus_x,
            focus_y=args.focus_y,
            quality=args.quality,
            brightness=args.brightness,
            contrast=args.contrast,
            sharpness=args.sharpness,
        )
    except Exception as exc:  # report source decoding/export failures clearly
        print(f"ERROR: Could not prepare the profile photo: {exc}", file=sys.stderr)
        return 1

    size_kb = output.stat().st_size / 1024
    print("Profile photo prepared successfully.")
    print(f"Source : {source}")
    print(f"Output : {output}")
    print(f"Size   : {TARGET_WIDTH} x {TARGET_HEIGHT}px, {size_kb:.1f} KB")
    print("Preview the site and adjust --focus-x or --focus-y only if needed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
