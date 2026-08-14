# Portfolio Content Guide

## Project writing standard

Every project must answer four questions once, clearly and without repetition:

1. **Objective / problem** — What technical or practical issue was addressed?
2. **System or acquisition design** — What hardware, dataset, optical path, sensor chain, or software architecture was used?
3. **Method or model** — How was the data processed, modelled, validated, or deployed?
4. **Result or intended output** — What measured result, working system, dataset, or deliverable was produced?

Use direct engineering language. Avoid phrases such as “innovative solution,” “cutting-edge technology,” “seamless integration,” “robust,” or “state-of-the-art” unless the source material proves the claim.

Keep each brief field to one compact paragraph. Use the actual sensor, model, workflow, result, or deployment condition.

## Project data structure

```javascript
brief: {
  objective: "Problem statement and project purpose.",
  system: "System or acquisition architecture.",
  method: "Processing, model, evaluation, or deployment method.",
  output: "Measured result or concrete intended output."
}
```

The brief appears before the project figures. It provides context; the visual chapters provide evidence.

## Visual chapter order

Figures must support the text beside or directly above them. Do not append miscellaneous images at the bottom of a project page.

Recommended sequence:

```text
Objective in the structured brief
→ system / acquisition design
→ method / implementation
→ result / evaluation / deployment
```

For field projects, use chronology:

```text
Device revision
→ training
→ field practice
```

For comparative studies, keep paired items at equal visual weight:

```text
Method A | Method B
Before   | After
2024     | 2025
```

## Image preparation

- Charts and diagrams: WebP quality 90–92, normally 2,000–2,600 px wide.
- Photos: WebP quality 85–88, normally 1,500–1,800 px wide.
- Preserve complete axes, legends, labels, and device boundaries.
- Use concise filenames such as `water-quality-field-2025.webp`.
- Choose the correct `variant`; do not fix a poor layout by adding arbitrary CSS per image.
- Use `feature` when one diagram or photo needs explanatory text beside it.
- Use `pair` or `compare` only for directly comparable images.
- Use `stack` for sequential wide figures, not unrelated images.

## Homepage selection

The homepage is curated, not exhaustive. It shows a small set of views that represent model diagnostics, feature comparison, edge deployment, field use, classification, and spectral reconstruction. Additional figures belong in their case studies.

## Internship and hardware projects

For PCB work, do not place board screenshots in an undifferentiated image row. Use this order:

```text
system block diagram
→ schematic and routed PCB
→ 3D review and assembled board
→ test equipment and measured output
```

Pair schematic and PCB only because they represent the same design stage. Pair the test bench and telemetry only because they document the same verification stage.
