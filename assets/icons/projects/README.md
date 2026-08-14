# Project icons

Each project uses one SVG file from this folder. The filename is set in:

```text
assets/js/projects-data.js
```

Example:

```javascript
{
  slug: "hemocytometer-biovolume-estimator",
  icon: "hemocytometer.svg",
  title: "Hemocytometer Image Processing and Biovolume Estimator"
}
```

## Replace an icon

1. Export or download an SVG.
2. Keep a valid `viewBox` in the SVG file.
3. Give it the same filename as the icon being replaced.
4. Replace the file in this folder.
5. Refresh the browser with `Ctrl + Shift + R`.

No path conversion, scaling calculation, or edit to `main.js` is needed.

## Add a different icon

1. Put the new SVG in this folder, for example `microchip.svg`.
2. Change the project entry to:

```javascript
icon: "microchip.svg",
```

The interface displays SVGs as a single-colour mask so different source sizes and view boxes remain visually consistent in light and dark themes.

## Rendering method

Project icons are rendered with a normal `<img>` element. This intentionally replaces the older CSS `mask-image` approach because external SVG masks can fail in local previews and some browser configurations.

To replace an icon, overwrite the SVG file while keeping its filename, or change the `icon` filename in `assets/js/projects-data.js`. Different `viewBox` dimensions are handled automatically through `object-fit: contain`.
