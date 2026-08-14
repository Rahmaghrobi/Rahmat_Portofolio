/*
Project content and case-study chapters. Keep each slug and code unique.
Each project includes a four-part engineering brief before the ordered visual evidence.
Visual groups are ordered as a narrative, not as a loose gallery.
*/
window.PORTFOLIO_PROJECTS = [
  {
    "slug": "optical-microalgae-estimation",
    "code": "R-01",
    "icon": "vision.svg",
    "title": "Optical-Based Microalgae Estimation System",
    "summary": "A multimodal optical platform for classifying microalgae and estimating relative concentration from four sensing modes and 22 derived features.",
    "status": "Master's Thesis",
    "role": "Graduate Researcher",
    "duration": "2024–2026",
    "tags": [
      "Machine Learning",
      "Optical Sensing",
      "Multimodal Data Fusion",
      "MQTT",
      "Embedded Systems"
    ],
    "tech": [
      "Python",
      "Scikit-Learn",
      "SVC",
      "MLP",
      "MQTT"
    ],
    "highlights": [
      "Four sensing modes: OD, IP, SA, and DGS",
      "Twenty-two optical features from transmission, colour, image, and spectral responses",
      "Classification accuracy 0.964 with weighted F1 0.963 ± 0.03",
      "Best regression result R² 0.899 ± 0.003 with MAE 7.1052 ± 0.71",
      "MQTT acquisition, prediction storage, and structured reporting"
    ],
    "storyTitle": "Multimodal optical acquisition and task-specific prediction",
    "storyIntro": "The case study moves from the measurement objective to the optical architecture, prototype configuration, model comparison, and selected classification and regression results.",
    "brief": {
      "objective": "Classify the microalgae group and estimate relative concentration from the same sample while keeping the acquisition and reporting workflow consistent across both tasks.",
      "system": "The instrument combines Optical Density, RGB Image Processing, AS7341 Spectral Analysis, and Diffraction Grating Spectral imaging. The four modes produce 22 features and share MQTT-based acquisition, storage, and reporting.",
      "method": "Linear and non-linear models were compared for classification and regression. Feature combinations were evaluated separately for each task instead of assuming that the full feature set would be optimal.",
      "output": "Spectral Analysis with SVC reached 0.964 accuracy and weighted F1 of 0.963 ± 0.03. An MLP using OD, SA, and IP reached R² 0.899 ± 0.003 with MAE 7.1052 ± 0.71."
    },
    "visualGroups": [
      {
        "kicker": "System / acquisition design",
        "title": "One measurement cycle, two prediction tasks",
        "description": "The platform had to identify the microalgae group and estimate relative concentration from the same sample. Optical Density, RGB Image Processing, AS7341 Spectral Analysis, and Diffraction Grating Spectral imaging produce 22 features that are routed to separate classification and regression models.",
        "points": [
          "The four sensing modes share one acquisition and reporting workflow.",
          "Measurements are transmitted through MQTT, processed, stored, and exported for review."
        ],
        "layout": "feature",
        "images": [
          {
            "src": "assets/images/portfolio/master-system-design.webp",
            "label": "Measurement architecture",
            "caption": "Acquisition, feature extraction, model inference, storage, and reporting in one system",
            "variant": "diagram"
          }
        ]
      },
      {
        "kicker": "Method / implementation",
        "title": "Repeatable geometry with a dedicated diffraction module",
        "description": "The integrated prototype fixes the sample, light source, camera, and sensors in a controlled arrangement. The diffraction-grating module is documented separately because it changes the optical path while retaining the same acquisition workflow.",
        "layout": "hardware",
        "images": [
          {
            "src": "assets/images/portfolio/master-prototype-assembly.webp",
            "label": "Integrated instrument",
            "caption": "Enclosure and internal arrangement for sample positioning, sensing, and image capture",
            "variant": "portrait"
          },
          {
            "src": "assets/images/portfolio/master-dgs-prototype.webp",
            "label": "Diffraction module",
            "caption": "Light source, cuvette, grating, lens, camera, and capture screen used for DGS acquisition",
            "variant": "photo"
          }
        ]
      },
      {
        "kicker": "Result / intended output",
        "title": "The strongest model depends on the prediction task",
        "description": "Spectral Analysis features with an SVC produced the strongest classification result. For concentration estimation, an MLP using OD, SA, and IP reached R² 0.899 ± 0.003 with MAE 7.1052 ± 0.71, outperforming the full 22-feature configuration.",
        "points": [
          "Classification: accuracy 0.964 and weighted F1 0.963 ± 0.03.",
          "Regression: the selected three-mode feature set performed better than using every feature."
        ],
        "layout": "split",
        "images": [
          {
            "src": "assets/images/portfolio/master-integrated-predictions.webp",
            "label": "Prediction diagnostics",
            "caption": "Class-level concentration predictions, residuals, errors, and per-class metrics",
            "variant": "dashboard"
          },
          {
            "src": "assets/images/portfolio/master-feature-model-performance.webp",
            "label": "Feature-model comparison",
            "caption": "Mean R² and weighted F1 across feature combinations and model families",
            "variant": "square"
          }
        ]
      }
    ],
    "featured": true,
    "documents": [
      {
        "label": "Master's thesis source",
        "type": "PDF",
        "href": "assets/documents/Master_Thesis_Rahmat_Maghrobi_Alwafi.pdf",
        "download": true
      }
    ]
  },
  {
    "slug": "hemocytometer-biovolume-estimator",
    "code": "CV-02",
    "icon": "hemocytometer.svg",
    "title": "Hemocytometer Image Processing and Biovolume Estimator",
    "summary": "A reviewable OpenCV workflow for annotating cells and filaments, retaining measurable geometry, and preparing validated dimensions for biovolume estimation.",
    "status": "Research Project",
    "role": "Developer",
    "duration": "2025–2026",
    "tags": [
      "Computer Vision",
      "Image Processing",
      "OpenCV",
      "Biological Measurement"
    ],
    "tech": [
      "Python",
      "OpenCV",
      "NumPy"
    ],
    "highlights": [
      "Batch processing for hemocytometer image sets",
      "Visible annotations for manual verification",
      "Geometry retained for cells and filaments",
      "Biovolume estimation from reviewed dimensions"
    ],
    "storyTitle": "Visible annotation and review before biovolume estimation",
    "storyIntro": "The workflow is documented around the laboratory review sequence: inspect the original image, verify the detected objects, then use the accepted geometry as measurement input.",
    "brief": {
      "objective": "Make cell and filament detection inspectable before measurements are used for biovolume estimation, reducing reliance on an unreviewable automated count.",
      "system": "Batch hemocytometer images are processed with an annotation layer that preserves the original field of view. The before-and-after montage keeps corresponding images in the same position for direct comparison.",
      "method": "OpenCV-based image processing identifies candidate cells and filaments and retains length, width, and shape information. Laboratory review is performed before dimensions are mapped to the relevant geometric formula.",
      "output": "The workflow produces annotated image sets and validated geometric measurements that can be converted into biovolume inputs and compared with optical concentration estimates."
    },
    "visualGroups": [
      {
        "kicker": "Method / model",
        "title": "Compare the same image set before and after annotation",
        "description": "The source montage and annotated montage use the same arrangement. This makes false detections, missed objects, and object boundaries easier to inspect without switching between separate views.",
        "points": [
          "Annotations remain attached to the original image context.",
          "Batch output supports review across multiple fields of view."
        ],
        "layout": "compare",
        "images": [
          {
            "src": "assets/images/portfolio/hemocytometer-before.webp",
            "label": "Input batch",
            "caption": "Hemocytometer fields before automated cell and filament annotation",
            "variant": "comparison"
          },
          {
            "src": "assets/images/portfolio/hemocytometer-after.webp",
            "label": "Reviewed output",
            "caption": "The same fields with detected objects marked for verification",
            "variant": "comparison"
          }
        ]
      },
      {
        "kicker": "Result / intended output",
        "title": "Use validated geometry for biovolume estimation",
        "description": "After review, object length, width, and shape descriptors can be mapped to the appropriate geometric formula. The resulting reference measurements support comparison with the optical platform’s relative-concentration estimates.",
        "layout": "text",
        "images": []
      }
    ],
    "featured": false,
    "documents": [
      {
        "label": "Related master's thesis",
        "type": "PDF",
        "href": "assets/documents/Master_Thesis_Rahmat_Maghrobi_Alwafi.pdf",
        "download": true
      }
    ]
  },
  {
    "slug": "predictive-algae-concentration",
    "code": "ML-03",
    "icon": "predictive-analysis.svg",
    "title": "Predictive Modeling of Algae Concentration",
    "summary": "A controlled comparison of polychromatic and diffraction-based monochromatic acquisition using ESP32–AS7341 sensing for algae classification and concentration regression.",
    "status": "Bachelor Final Project",
    "role": "Undergraduate Researcher",
    "duration": "2023–2024",
    "tags": [
      "Machine Learning",
      "Optical Sensing",
      "Regression",
      "Embedded Systems"
    ],
    "tech": [
      "Python",
      "Scikit-Learn",
      "ESP32",
      "AS7341",
      "Multiple Linear Regression",
      "Random Forest"
    ],
    "highlights": [
      "Two optical acquisition paths evaluated under one sensing workflow",
      "AS7341 spectral channels acquired through ESP32 over I²C",
      "Multiple Linear Regression for concentration estimation",
      "Random Forest for algae-type classification",
      "Desktop workflow for acquisition, prediction, and storage"
    ],
    "storyTitle": "Controlled comparison of two optical acquisition paths",
    "storyIntro": "The page keeps the sensing electronics and predictive workflow constant while showing how the direct and diffraction-based optical paths differ in design, prototype, and evaluation.",
    "brief": {
      "objective": "Determine how direct polychromatic illumination and diffraction-based monochromatic acquisition affect algae-type classification and concentration estimation.",
      "system": "Both configurations use an ESP32 and AS7341 sensor connected over I²C. The polychromatic path measures transmitted light directly, while the monochromatic path introduces diffraction optics before sensing.",
      "method": "Random Forest was used for algae-type classification and Multiple Linear Regression for concentration estimation. Confusion matrices and actual-versus-predicted calibration plots were reviewed separately.",
      "output": "The project produced two repeatable optical prototypes and a desktop workflow for acquisition, prediction, and storage, together with comparative classification and regression evidence for both paths."
    },
    "visualGroups": [
      {
        "kicker": "System / acquisition design",
        "title": "Direct illumination versus diffraction-based sensing",
        "description": "The polychromatic path sends light directly through the sample to the lens and AS7341 sensor. The monochromatic path introduces diffraction optics before sensing, allowing the two spectral acquisition conditions to be evaluated under the same control flow.",
        "layout": "stack",
        "images": [
          {
            "src": "assets/images/portfolio/bachelor-polychromatic-optical-path.webp",
            "label": "Polychromatic path",
            "caption": "Direct source-to-sample illumination followed by lens and AS7341 sensing",
            "variant": "panorama"
          },
          {
            "src": "assets/images/portfolio/bachelor-monochromatic-optical-path.webp",
            "label": "Monochromatic path",
            "caption": "Diffraction optics added before the AS7341 sensor",
            "variant": "panorama"
          }
        ]
      },
      {
        "kicker": "Method / implementation",
        "title": "Two physical configurations built for a controlled comparison",
        "description": "Each prototype fixes the optical components in a repeatable arrangement. Presenting the devices at equal visual weight makes the change in optical path easier to understand than showing them as unrelated hardware photos.",
        "layout": "pair",
        "images": [
          {
            "src": "assets/images/portfolio/bachelor-polychromatic-prototype.webp",
            "label": "Polychromatic prototype",
            "caption": "Direct-illumination prototype with sensor, lens, and source alignment",
            "variant": "photo"
          },
          {
            "src": "assets/images/portfolio/bachelor-monochromatic-prototype.webp",
            "label": "Monochromatic prototype",
            "caption": "Diffraction-based prototype used for the alternative acquisition path",
            "variant": "photo"
          }
        ]
      },
      {
        "kicker": "Result / intended output",
        "title": "Classification and calibration are reviewed separately",
        "description": "Random Forest is used for algae-type classification and Multiple Linear Regression for concentration estimation. The figures separate class-level confusion from actual-versus-predicted calibration so the two tasks can be judged on their own terms.",
        "layout": "stack",
        "images": [
          {
            "src": "assets/images/portfolio/bachelor-classification-comparison.webp",
            "label": "Classification comparison",
            "caption": "Polychromatic and monochromatic confusion matrices with class-level metrics",
            "variant": "landscape"
          },
          {
            "src": "assets/images/portfolio/bachelor-regression-calibration.webp",
            "label": "Regression calibration",
            "caption": "Actual-versus-predicted concentration by algae class and acquisition mode",
            "variant": "landscape"
          }
        ]
      }
    ],
    "featured": true,
    "documents": [
      {
        "label": "Bachelor final project book",
        "type": "PDF",
        "href": "assets/documents/Bachelor_Final_Project_Rahmat_Maghrobi_Alwafi.pdf",
        "download": false
      }
    ]
  },
  {
    "slug": "iot-water-quality-monitoring",
    "code": "IOT-04",
    "icon": "water-quality.svg",
    "title": "IoT-Based Water Quality Monitoring for Shrimp Aquaculture",
    "summary": "A portable pH, temperature, and salinity monitor refined across two field cycles, with automatic calibration and concurrent ESP32 firmware in the 2025 revision.",
    "status": "Applied IoT Project",
    "role": "Developer and Trainer",
    "duration": "2024–2025",
    "tags": [
      "IoT",
      "Embedded Systems",
      "Environmental Monitoring",
      "Aquaculture"
    ],
    "tech": [
      "ESP32",
      "FreeRTOS",
      "MQTT",
      "Firebase",
      "pH Sensor",
      "Salinity Sensor"
    ],
    "highlights": [
      "Portable measurement of pH, temperature, and salinity",
      "2024 baseline device with MQTT/Firebase data transport",
      "2025 redesign with REC automatic calibration",
      "FreeRTOS tasks for sensing, display, calibration, and communication",
      "Training and field-practice activities across two deployment cycles"
    ],
    "storyTitle": "Field-driven redesign of a portable water-quality monitor",
    "storyIntro": "The project is presented chronologically: establish the 2024 baseline, revise calibration and firmware, then document training and field operation with the updated system.",
    "brief": {
      "objective": "Provide a portable monitoring tool for shrimp-aquaculture water quality and improve measurement reliability and field usability through repeated deployment.",
      "system": "The device combines pH, temperature, and salinity sensing with an ESP32, local display, and web-connected data transport. The 2025 redesign adds REC automatic calibration and a revised colour interface.",
      "method": "FreeRTOS separates sensing, display, calibration, and communication tasks. Calibration performance and operating procedures were verified before technical training and guided field practice.",
      "output": "The 2025 calibration summary reports mean error of 2.04% for pH and 6.03% for salinity. The system was transferred through training and field-practice activities in both deployment cycles."
    },
    "visualGroups": [
      {
        "kicker": "System / acquisition design",
        "title": "From portable baseline to calibrated concurrent firmware",
        "description": "The 2024 device combined pH, temperature, and salinity sensing with ESP32-based monitoring and web-connected data transport. The 2025 revision added REC automatic calibration, a colour display, and FreeRTOS task separation for sensing, display, calibration, and communication.",
        "points": [
          "The device comparison documents hardware, calibration, data transport, and firmware changes.",
          "The 2025 calibration summary reports mean error of 2.04% for pH and 6.03% for salinity."
        ],
        "layout": "feature",
        "images": [
          {
            "src": "assets/images/portfolio/water-quality-development-overview.webp",
            "label": "Development overview",
            "caption": "Verified device evolution, firmware architecture, calibration, and field contribution from 2024 to 2025",
            "variant": "poster"
          }
        ]
      },
      {
        "kicker": "Method / field deployment",
        "title": "Introduce the system, then verify it in practice",
        "description": "The first cycle paired classroom-style training with hands-on use of the monitoring hardware. The images are kept together because they represent one transfer sequence: explain the measurement workflow, then operate the device in a field setting.",
        "layout": "pair",
        "images": [
          {
            "src": "assets/images/portfolio/water-quality-training-2024.webp",
            "label": "Training session",
            "caption": "2024 technical briefing on the monitoring system and measurement workflow",
            "variant": "photo"
          },
          {
            "src": "assets/images/portfolio/water-quality-field-2024.webp",
            "label": "Field practice",
            "caption": "Hands-on operation of the water-quality monitor during the 2024 deployment cycle",
            "variant": "photo"
          }
        ]
      },
      {
        "kicker": "Result / field transfer",
        "title": "Repeat the handover with the revised device",
        "description": "The second cycle presents the updated monitoring process and then moves into guided practice. Grouping these images by year makes the progression from baseline use to the revised system explicit.",
        "layout": "pair",
        "images": [
          {
            "src": "assets/images/portfolio/water-quality-training-2025.webp",
            "label": "System briefing",
            "caption": "2025 introduction to the revised device and operating procedure",
            "variant": "photo"
          },
          {
            "src": "assets/images/portfolio/water-quality-field-2025.webp",
            "label": "Guided measurement",
            "caption": "Field practice with the updated water-quality monitoring system",
            "variant": "photo"
          }
        ]
      }
    ],
    "featured": true,
    "documents": []
  },
  {
    "slug": "rgb-wavelength-reconstruction",
    "code": "DL-05",
    "icon": "rgb.svg",
    "title": "RGB-to-Wavelength Image Transformation",
    "summary": "A U-Net reconstruction pipeline that maps RGB image patches to 31 spectral bands from 400–700 nm and evaluates reconstruction quality at each wavelength.",
    "status": "Deep Learning Project",
    "role": "Research Developer",
    "duration": "2026",
    "tags": [
      "Machine Learning",
      "Computer Vision",
      "Deep Learning",
      "Spectral Imaging"
    ],
    "tech": [
      "Python",
      "U-Net",
      "TensorFlow",
      "NumPy",
      "Matplotlib"
    ],
    "highlights": [
      "RGB input mapped to 31 wavelength bands",
      "Reconstruction range from 400 to 700 nm",
      "Spectral signatures compared across reference colours",
      "MAE and R² evaluated per wavelength"
    ],
    "storyTitle": "RGB-to-spectrum reconstruction evaluated by wavelength",
    "storyIntro": "The project is organized from paired data preparation and model reconstruction to spectral behaviour and per-band error, keeping the evaluation tied to the intended spectral output.",
    "brief": {
      "objective": "Estimate a dense spectral representation from RGB imagery so wavelength-dependent information can be recovered without a full multispectral camera at inference time.",
      "system": "Paired RGB and multispectral targets are prepared as training patches. The output representation contains 31 reconstructed bands covering 400–700 nm.",
      "method": "A U-Net learns the RGB-to-spectral mapping. Spectral signatures, normalized heatmaps, MAE, and R² are used to examine both spectral shape and wavelength-specific reconstruction reliability.",
      "output": "The pipeline produces a 31-band reconstruction and a wavelength-level performance profile that identifies bands with stronger and weaker agreement with the reference data."
    },
    "visualGroups": [
      {
        "kicker": "System / acquisition design",
        "title": "Reconstruct 31 bands from an RGB input patch",
        "description": "The workflow pairs RGB images with multispectral targets, trains a U-Net, and reconstructs bands spanning 400–700 nm. The overview also shows how the reconstructed output is compared with the target spectrum.",
        "layout": "feature",
        "images": [
          {
            "src": "assets/images/portfolio/rgb-reconstruction-overview.webp",
            "label": "Reconstruction workflow",
            "caption": "Dataset preparation, U-Net training, band reconstruction, and spectral evaluation",
            "variant": "diagram"
          }
        ]
      },
      {
        "kicker": "Method / model",
        "title": "Inspect the wavelength response before reducing it to metrics",
        "description": "Reference spectral signatures show where each colour is expected to peak. The normalized heatmap then provides a compact comparison of relative intensity across all reconstructed wavelengths.",
        "layout": "stack",
        "images": [
          {
            "src": "assets/images/portfolio/rgb-spectral-signatures.webp",
            "label": "Reference signatures",
            "caption": "Spectral response across the reconstructed wavelength bands",
            "variant": "panorama"
          },
          {
            "src": "assets/images/portfolio/rgb-relative-heatmap.webp",
            "label": "Relative intensity",
            "caption": "Normalized spectral intensity by wavelength and reference colour",
            "variant": "panorama"
          }
        ]
      },
      {
        "kicker": "Result / intended output",
        "title": "Locate the wavelength regions with stronger and weaker reconstruction",
        "description": "MAE and R² are reported for every predicted band. Reading the two curves together shows where the model remains stable and where reconstruction reliability declines.",
        "layout": "single",
        "images": [
          {
            "src": "assets/images/portfolio/rgb-model-performance.webp",
            "label": "Per-band performance",
            "caption": "MAE and R² across the 400–700 nm reconstruction range",
            "variant": "panorama"
          }
        ]
      }
    ],
    "featured": true,
    "documents": []
  },
  {
    "slug": "shrimp-yolo-detection",
    "code": "CV-06",
    "icon": "shrimp.svg",
    "title": "Shrimp Labeling for YOLO-Based Detection",
    "summary": "A local dataset-engineering workflow for shrimp polygon segmentation, leakage-safe train/validation splits, YOLO training and fine-tuning, model-assisted labeling, human review, and traceable export.",
    "status": "Dataset & ML Tooling",
    "role": "Dataset Workflow Developer",
    "duration": "2025 – 2026",
    "tags": [
      "Computer Vision",
      "YOLO",
      "Dataset Engineering",
      "Aquaculture"
    ],
    "tech": [
      "Python",
      "Ultralytics YOLO",
      "Flask",
      "pywebview"
    ],
    "highlights": [
      "Three segmentation classes: Small, Medium, and Large Shrimp",
      "Polygon Ground Truth with editable vertices and pixel measurements",
      "Immutable dataset versions with leakage-safe Train/Validation splitting",
      "Train-only augmentation with saved policy and training arguments",
      "YOLO segmentation training or fine-tuning from registered parent models",
      "Auto Labels remain predictions until human review and approval",
      "Traceable YOLO export with frozen split and audit metadata"
    ],
    "storyTitle": "A controlled data loop from capture to reviewed YOLO segmentation export",
    "storyIntro": "The project extends shrimp annotation into a local dataset studio where Ground Truth, split integrity, augmentation, training, Auto Labels, review, and export remain traceable across iterations. The emphasis is dataset reliability and reproducibility rather than presenting model accuracy without a fixed evaluation record.",
    "brief": {
      "objective": "Build a repeatable workflow for locating shrimp and assigning Small, Medium, or Large size classes while preventing inconsistent labels, data leakage, and unreviewed model predictions from entering Ground Truth.",
      "system": "A local Python application combines camera capture and large-image import, polygon annotation, dataset filtering, immutable dataset versions, leakage-safe splitting, augmentation preview, model registry, Auto Labels, review, and YOLO segmentation export in one workflow.",
      "method": "Manual polygons are treated as Ground Truth. Related samples are grouped using exact hashes, perceptual similarity, class and condition metadata, and object-aware checks before Train/Validation assignment. Training uses YOLO segmentation with Train-only augmentation; the default checkpoint is yolov9c-seg.pt, with support for fine-tuning a registered model on a newer cumulative Ground Truth version.",
      "output": "The output is a reviewed YOLO segmentation dataset with frozen split metadata and audit files, plus a model-assisted labeling loop in which predictions must be approved, edited, or rejected before they can become part of a later Ground Truth dataset version."
    },
    "visualGroups": [
      {
        "kicker": "System / acquisition design",
        "title": "Keep capture, labeling, dataset state, and training in one local workflow",
        "description": "The desktop application connects pywebview to a local Flask application. Images can be captured from a camera or imported in bounded batches, then filtered and annotated without moving between unrelated tools.",
        "points": [
          "Single-frame and sequential batch capture with controlled file naming.",
          "Large imports are handled in bounded batches for collections of 1,000+ images.",
          "Polygon annotations retain original-image coordinates and report length, perimeter, area, and vertex count."
        ],
        "layout": "text",
        "images": []
      },
      {
        "kicker": "Dataset integrity",
        "title": "Freeze dataset versions and split related samples before training",
        "description": "A dataset version snapshots approved labels and condition metadata so later edits do not silently alter an earlier experiment. The split engine groups potentially related samples before assigning Train or Validation, reducing the risk that near-duplicate content leaks across evaluation boundaries.",
        "points": [
          "Exact duplicate grouping and perceptual-similarity search.",
          "Condition-aware and class-aware grouping with object-level checks.",
          "Leakage audit and repair run before the split is frozen."
        ],
        "layout": "text",
        "images": []
      },
      {
        "kicker": "Method / model",
        "title": "Train or fine-tune YOLO segmentation with recorded provenance",
        "description": "Training runs in an isolated worker process and uses augmentation on Train only. The active augmentation policy and effective Ultralytics training arguments are written to the job folder, while the model registry retains the dataset version, frozen split, parent model, device, and metrics associated with each run.",
        "points": [
          "Default segmentation checkpoint: yolov9c-seg.pt.",
          "Hardware-aware runtime selection supports CUDA, Apple MPS, ROCm on Linux, CPU, and optional Intel XPU experiments.",
          "Fine-tuning uses a newer cumulative Ground Truth version rather than silently retraining on the same snapshot."
        ],
        "layout": "text",
        "images": []
      },
      {
        "kicker": "Result / intended output",
        "title": "Separate model predictions from Ground Truth until review is complete",
        "description": "Auto Labels are stored as predictions and do not overwrite manual Ground Truth. Each prediction can be approved, marked for editing, or rejected; approved labels can then enter a new dataset version and a new leakage-safe split for the next training cycle.",
        "points": [
          "Review states: Approve, Needs Edit, and Reject.",
          "YOLO segmentation export includes images, labels, data.yaml, split.json, split_map.json, and audit metadata.",
          "The resulting workflow supports iterative model-assisted labeling without losing dataset provenance."
        ],
        "layout": "text",
        "images": []
      }
    ],
    "featured": false,
    "documents": [
      {
        "label": "Shrimp Dataset Studio source package",
        "type": "ZIP",
        "href": "assets/documents/Shrimp_Dataset_Studio_GitHub_Ready_v3.zip",
        "download": true
      }
    ]
  },
  {
    "slug": "animal-card-detection",
    "code": "EDGE-07",
    "icon": "find.svg",
    "title": "Animal Card Detection for Education",
    "summary": "A local edge-AI learning system that connects animal cards, ESP32-CAM inference, and a FastAPI application for quizzes and progress tracking.",
    "status": "Edge AI Project",
    "role": "Embedded and Web Developer",
    "duration": "2026",
    "tags": [
      "Computer Vision",
      "Embedded Systems",
      "Edge AI",
      "Education"
    ],
    "tech": [
      "ESP32-CAM",
      "Edge Impulse",
      "FastAPI",
      "SQLite"
    ],
    "highlights": [
      "Edge Impulse FOMO 96×96 model running on ESP32-CAM",
      "Validation F1 score 94.9%",
      "On-device inference with majority voting across frames",
      "Local learning website, quizzes, scoring, and teacher dashboard",
      "Demo mode and local device discovery without cloud dependency"
    ],
    "storyTitle": "On-device animal recognition connected to a local learning application",
    "storyIntro": "The case study follows the learner interaction from physical card capture to on-device recognition, local API communication, and educational feedback in the web application.",
    "brief": {
      "objective": "Turn physical animal cards into an interactive learning activity that works on a local network and remains usable without a cloud service.",
      "system": "An AI Thinker ESP32-CAM runs an Edge Impulse FOMO 96×96 model for bear, fox, leopard, and wolf. A FastAPI application with SQLite provides the animal collection, quizzes, scoring, and teacher dashboard.",
      "method": "Inference runs on the camera device and majority voting across frames reduces unstable detections. The application supports local discovery, hotspot fallback, and a demo mode when the hardware is unavailable.",
      "output": "The model achieved a validation F1 score of 94.9%. The completed system links physical recognition with local educational content and progress tracking, with the source available in the Anidect repository."
    },
    "visualGroups": [
      {
        "kicker": "System / acquisition design",
        "title": "Run recognition on the device and keep the application local",
        "description": "An AI Thinker ESP32-CAM runs a quantized Edge Impulse FOMO 96×96 model for bear, fox, leopard, and wolf. The device exposes capture and detection endpoints over Wi-Fi, while a FastAPI application provides the learning center, animal collection, quizzes, scoring, and teacher dashboard.",
        "points": [
          "Validation F1 score: 94.9%.",
          "Majority voting across multiple frames reduces unstable detections.",
          "SQLite stores application data; captured images are not stored by default."
        ],
        "layout": "single",
        "images": [
          {
            "src": "assets/images/portfolio/anidect-deployment-summary.webp",
            "label": "Deployment summary",
            "caption": "Model performance, ESP32-CAM hardware, local API, application features, and repository workflow",
            "variant": "landscape"
          }
        ]
      },
      {
        "kicker": "Method / model",
        "title": "Animal cards provide the input; the ESP32-CAM provides the recognition",
        "description": "The learning kit combines printed animal cards with the camera module used for on-device inference. Keeping the physical material and recognition hardware in one frame makes the intended classroom interaction explicit.",
        "layout": "feature",
        "images": [
          {
            "src": "assets/images/portfolio/anidect-card-kit.webp",
            "label": "Learning kit",
            "caption": "Animal cards and ESP32-CAM used in the local recognition activity",
            "variant": "portrait"
          }
        ]
      },
      {
        "kicker": "Result / intended output",
        "title": "Support local discovery, hotspot fallback, and hardware-free demonstration",
        "description": "The application supports mDNS and UDP device discovery, Wi-Fi hotspot fallback, and a demo mode for running the website without the camera hardware. These paths keep the learning interface usable across classroom network conditions.",
        "layout": "text",
        "images": []
      }
    ],
    "featured": true,
    "documents": [
      {
        "label": "GitHub repository",
        "type": "GitHub",
        "href": "https://github.com/Rahmaghrobi/Anidect",
        "download": false
      }
    ]
  },
{
    "slug": "infoglobal-drone-altitude-pcb",
    "code": "HW-08",
    "icon": "altimeter-pcb.svg",
    "title": "Pitot-Static Instrumentation PCB for Altimeter and Airspeed",
    "summary": "An ATmega328-based altitude instrument that combines static-pressure and temperature sensing, a custom PCB, serial telemetry, and pitot-static bench verification.",
    "status": "Internship Project",
    "role": "Electronics Development Intern",
    "duration": "Jan–Mar 2023",
    "tags": [
      "Embedded Systems",
      "PCB Design",
      "Instrumentation",
      "Avionics"
    ],
    "tech": [
      "ATmega328",
      "MPX5100AP",
      "DS18B20",
      "CP2104",
      "KiCad",
      "Arduino IDE",
      "Pitot Static Tester"
    ],
    "highlights": [
      "Static-pressure and ambient-temperature acquisition for altitude calculation",
      "Custom ATmega328 PCB with regulated power, USB–UART, sensor connectors, and rotary-encoder input",
      "PCB layout, 3D board review, assembly, firmware simulation, and hardware testing",
      "Real-time altitude and sensor telemetry through the Arduino IDE Serial Monitor",
      "Bench comparison against a Pitot Static Tester at multiple altitude setpoints"
    ],
    "storyTitle": "From pressure sensing to a tested custom avionics PCB",
    "storyIntro": "This internship project documents the complete engineering path: define the altitude measurement chain, translate it into a schematic and PCB, assemble the board, then verify the sensor output against a pitot-static reference. Rahmat’s contribution focused on simulation, firmware verification, and testing after assembly.",
    "brief": {
      "objective": "Develop a self-contained drone altitude measurement prototype that can estimate height from atmospheric pressure and ambient temperature without depending on a network connection.",
      "system": "The acquisition chain uses an MPX5100AP pressure sensor, a DS18B20 temperature sensor, a rotary encoder, and an ATmega328. A CP2104 provides USB–UART communication, regulated supply sections support the sensors, and the calculated altitude is sent to a PC through the Serial Monitor.",
      "method": "Pressure readings are converted from kPa to inHg and temperature from Celsius to Kelvin before applying the barometric altitude equation. The electronics were developed as a custom KiCad schematic and PCB, reviewed in 3D, assembled, programmed in Arduino IDE, and tested with a Pitot Static Tester.",
      "output": "The internship produced a working assembled PCB and a traceable test workflow. The board reports pressure, temperature, airspeed-related values, and calculated altitude in real time, while the report records comparisons between sensor measurements and the pitot-static reference."
    },
    "visualGroups": [
      {
        "kicker": "System or acquisition design",
        "title": "Define one signal path from pressure and temperature to altitude",
        "description": "The block diagram keeps the acquisition path explicit: the MPX5100AP enters through the ATmega328 ADC, the DS18B20 supplies temperature through 1-Wire, and the embedded calculation sends altitude to the Serial Monitor. The rotary encoder provides an additional local input within the instrument design.",
        "points": [
          "Static pressure and ambient temperature are the inputs to the barometric calculation.",
          "USB–serial output keeps each intermediate value visible during development and testing."
        ],
        "layout": "feature",
        "images": [
          {
            "src": "assets/images/portfolio/infoglobal-system-block.webp",
            "label": "Acquisition path",
            "caption": "Pressure, temperature, local input, embedded calculation, and serial telemetry",
            "variant": "diagram"
          }
        ]
      },
      {
        "kicker": "Method or implementation",
        "title": "Translate the instrument architecture into a manufacturable PCB",
        "description": "The schematic consolidates regulated power, ATmega328 processing, signal conditioning, CP2104 USB–UART, indicators, switches, and external sensor connectors. The routed PCB then converts that architecture into a compact board with clear connector access and four mounting points.",
        "points": [
          "Power, processing, communication, and sensor interfaces are separated into readable schematic sections.",
          "The PCB layout is shown as design evidence, not as a decorative image detached from the circuit explanation."
        ],
        "layout": "pair",
        "images": [
          {
            "src": "assets/images/portfolio/infoglobal-schematic.webp",
            "label": "Circuit schematic",
            "caption": "ATmega328 minimum system, regulated power, CP2104 communication, and external connectors",
            "variant": "landscape"
          },
          {
            "src": "assets/images/portfolio/infoglobal-pcb-layout.webp",
            "label": "PCB routing",
            "caption": "Two-layer board layout prepared for the altitude and airspeed instrumentation hardware",
            "variant": "square"
          }
        ]
      },
      {
        "kicker": "Evidence and implementation",
        "title": "Review the board in 3D before verifying the assembled hardware",
        "description": "The 3D view checks component placement, connector orientation, mounting holes, and access to the USB and sensor headers. The assembled board confirms the transition from PCB design to powered hardware with the pressure sensor and external wiring connected.",
        "layout": "hardware",
        "images": [
          {
            "src": "assets/images/portfolio/infoglobal-pcb-3d.webp",
            "label": "3D PCB review",
            "caption": "Component placement and connector accessibility before assembly",
            "variant": "square"
          },
          {
            "src": "assets/images/portfolio/infoglobal-pcb-assembled.webp",
            "label": "Assembled prototype",
            "caption": "Powered custom board connected to the pressure-sensing line and development PC",
            "variant": "portrait"
          }
        ]
      },
      {
        "kicker": "Result or intended output",
        "title": "Compare calculated altitude with a pitot-static reference",
        "description": "The assembled board was connected to a Pitot Static Tester and exercised across multiple altitude setpoints. Serial output exposes the raw sensor values, converted pressure, temperature, and calculated altitude so deviations can be reviewed during the bench test.",
        "points": [
          "The tester provides the controlled pressure reference used for comparison.",
          "The Serial Monitor provides a reproducible record of the embedded calculation and sensor response."
        ],
        "layout": "split",
        "images": [
          {
            "src": "assets/images/portfolio/infoglobal-pitot-test.webp",
            "label": "Bench validation",
            "caption": "Custom PCB connected to the pitot-static test equipment during altitude verification",
            "variant": "photo"
          },
          {
            "src": "assets/images/portfolio/infoglobal-serial-output.webp",
            "label": "Telemetry output",
            "caption": "Pressure, temperature, airspeed-related values, and calculated altitude in the Serial Monitor",
            "variant": "panorama"
          }
        ]
      }
    ],
    "featured": false,
    "documents": [
      {
        "label": "Internship report",
        "type": "PDF",
        "href": "assets/documents/Infoglobal_Altitude_Measurement_Internship_Report.pdf",
        "download": true
      },
      {
        "label": "Project presentation",
        "type": "PPTX",
        "href": "assets/documents/Infoglobal_Altitude_Measurement_Presentation.pptx",
        "download": true
      },
      {
        "label": "KiCad source archive",
        "type": "RAR",
        "href": "assets/documents/Infoglobal_Altitude_Airspeed_KiCad_Source.rar",
        "download": true
      }
    ]
  }
];
