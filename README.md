# Rahmat Maghrobi Alwafi — Engineering Portfolio

A static engineering portfolio prepared for GitHub Pages. The existing dark-mode-first template, project cards, responsive navigation, light theme, image modal, and profile-photo workflow are retained.

Project pages now use a consistent four-part engineering brief:

1. Objective / problem
2. System or acquisition design
3. Method or model
4. Result or intended output

The figures follow the same engineering sequence and stay beside the explanation they support. They are not appended as a detached gallery.

No Hugo, HugoBlox, React, npm install, or build step is required.

## Included work

- Master’s thesis: multimodal optical architecture, prototypes, feature selection, prediction diagnostics, and measured results.
- Hemocytometer workflow: before-and-after annotation review and geometry prepared for biovolume estimation.
- Bachelor final project: polychromatic and monochromatic acquisition paths, prototypes, classification, and regression calibration.
- Water Quality Meter: 2024 baseline, 2025 REC/FreeRTOS revision, training, field use, and calibration evidence.
- RGB-to-wavelength reconstruction: U-Net workflow, spectral signatures, heatmap, MAE, and R² by wavelength.
- Shrimp YOLO dataset workflow: class definitions, bounding-box rules, quality control, and YOLO-ready output.
- Anidect: ESP32-CAM inference, Edge Impulse FOMO, FastAPI learning application, physical animal cards, and GitHub repository.
- Infoglobal internship: pressure-and-temperature altitude measurement, ATmega328 electronics, custom PCB, 3D review, assembled hardware, and pitot-static bench verification.
- Education history including SMAN 2 Surabaya, Aug 2018–Jul 2020.

## Repository structure

```text
.
├── index.html
├── project.html
├── 404.html
├── assets/
│   ├── css/style.css
│   ├── js/
│   │   ├── projects-data.js
│   │   ├── main.js
│   │   ├── home.js
│   │   └── project.js
│   ├── images/portfolio/
│   ├── icons/projects/
│   └── documents/
├── scripts/
│   ├── prepare_profile.py
│   └── validate.py
└── .github/workflows/pages.yml
```

## Run locally

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Edit project content

Project copy, outcomes, technology, resources, the four-part brief, and ordered visual chapters live in:

```text
assets/js/projects-data.js
```

Each project uses this brief structure:

```javascript
brief: {
  objective: "Why the project was needed.",
  system: "The hardware, acquisition path, dataset, or software architecture.",
  method: "The processing, model, validation, or deployment method.",
  output: "The measured result or concrete intended deliverable."
}
```

Each `visualGroups` entry is one evidence chapter. Keep its order aligned with the real engineering process:

```text
system or acquisition design
→ method or implementation
→ result, evaluation, or deployment
```

Supported layouts:

- `feature`: explanation and one figure in a desktop split layout;
- `single`: one full-width figure;
- `stack`: multiple full-width figures;
- `pair` / `compare`: two equal figures;
- `split`: wide result paired with a narrower result;
- `hardware`: portrait prototype paired with a wider module;
- `text`: narrative chapter without a figure.

Images use `object-fit: contain`, so chart axes, legends, labels, and device boundaries remain visible. Clicking a figure opens the full-size modal.

## Replace the profile photo

The Hero uses:

```text
assets/images/profile-photo.webp
```

Place a JPG, PNG, or WebP image in `profile-input/`, then run `replace-profile.bat` on Windows. The included Python script crops to 4:5 and exports a 900 × 1125 WebP file.

## Validate before publishing

```bash
python scripts/validate.py
```

The validator checks the GitHub Pages files, local references, eight unique projects, the four-part brief for every project, JavaScript syntax, image assets, responsive layout, and the profile workflow.

## Push to GitHub Pages

Push the **contents of this folder** to the repository root:

```bash
git init
git add .
git commit -m "Publish engineering portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Then open:

```text
Settings → Pages → Build and deployment → GitHub Actions
```

The included workflow deploys the static site automatically.

## Design approach

- Existing template and component system retained rather than rebuilt.
- Hero text and portrait are centred as one compact desktop composition.
- Dark neutral palette with one restrained blue accent.
- Four-part project explanation uses editorial dividers instead of repetitive cards.
- Project figures are grouped by engineering stage and paired with their explanation.
- Concise factual copy; no decorative metrics, generic claims, or duplicate galleries.
- Visible focus states, keyboard-accessible image buttons, reduced-motion support, and no horizontal scrolling.
- No runtime dependency or unnecessary abstraction.

## Infoglobal internship resources

The internship case study includes the report, presentation, and original KiCad source archive under `assets/documents/`. The page presents the evidence in engineering order: acquisition path, schematic and PCB, 3D review and assembly, then pitot-static testing and serial output.


## Semiconductor certificates

The Semiconductor Incubator Program entry includes nine Arizona State University course certificates supplied with this portfolio. The PDFs are stored under `assets/documents/semiconductor/` and are exposed through a compact disclosure in the education timeline rather than a separate certificate gallery.

## Shrimp Dataset Studio

The `shrimp-yolo-detection` case study is grounded in the supplied Shrimp Dataset & Auto-Label Studio source package. The project page now documents polygon Ground Truth, immutable dataset versions, leakage-safe splitting, Train-only augmentation, YOLO segmentation training/fine-tuning, Auto Labels with human review, and traceable export.

## Responsive figure and Hero behavior

The homepage Hero uses a split layout on desktop with the portrait aligned to the top of the name block. Below 820 px it collapses to one column.

The curated Results section preserves each figure's native aspect ratio instead of forcing scientific graphics into fixed crop frames. On Android/mobile widths, project figures also switch to native aspect ratios so labels, axes, legends, and schematics remain readable.

Mobile controls use touch-friendly minimum heights and respect safe-area insets through the existing mobile dock.
