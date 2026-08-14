# Repository Maintenance Rules

This portfolio follows the supplied Ponytail and UI/UX guidance.

1. Keep the website static unless a build system becomes genuinely necessary.
2. Reuse existing HTML, CSS, and JavaScript patterns before adding helpers.
3. Prefer browser-native APIs and the standard library.
4. Do not add a dependency for a feature already supported by the platform.
5. Keep project content in `assets/js/projects-data.js` as the single source of truth.
6. Fix shared logic once instead of patching every project page.
7. Preserve accessibility, source accuracy, responsive behaviour, and external-link security.
8. Keep the palette neutral with one muted accent; do not add neon glows or decorative gradients.
9. Do not invent metrics, testimonials, employers, publications, or research results.
10. Animate only opacity and transform, and respect `prefers-reduced-motion`.
11. Optimise raster images and retain meaningful alternative text and captions.
12. Run `python scripts/validate.py` after structural changes.
