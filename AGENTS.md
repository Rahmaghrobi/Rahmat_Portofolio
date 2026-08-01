# Repository Maintenance Rules

This static portfolio follows the optimization approach supplied in `ponytail-main.zip`:

1. Keep the site static unless a build system becomes necessary.
2. Reuse existing HTML, CSS, and JavaScript patterns before adding new helpers.
3. Prefer browser-native APIs and the standard library.
4. Do not add dependencies for features already supported by the platform.
5. Keep project content in `assets/js/projects-data.js` as the single source of truth.
6. Fix shared logic once instead of patching each project separately.
7. Preserve accessibility, security, responsive behavior, and source-data accuracy.
8. Run `python scripts/validate.py` after structural changes.
