window.PORTFOLIO_PROJECTS = [
  {
    "slug": "optical-microalgae-estimation",
    "title": "Optical-Based Microalgae Estimation System",
    "summary": "A low-cost multimodal optical system that combines RGB, spectral, and image data for species classification and concentration estimation.",
    "status": "Master's Thesis",
    "role": "Graduate Researcher",
    "duration": "2025–2026",
    "tags": [
      "Machine Learning",
      "Optical Sensing",
      "Multimodal Data Fusion",
      "MQTT"
    ],
    "tech": [
      "Python",
      "Scikit-Learn",
      "SVC",
      "MLP",
      "MQTT"
    ],
    "highlights": [
      "22 optical features from RGB, spectral, and image data",
      "96.4% species classification accuracy",
      "R² score of 0.899 for concentration regression",
      "Real-time MQTT acquisition and prediction workflow"
    ],
    "sections": [
      {
        "title": "Project Overview",
        "text": "This master's thesis develops a low-cost optical sensing system for estimating microalgae content. The system fuses RGB, spectral, and image data to produce 22 optical features for analytical modeling."
      },
      {
        "title": "Model Architecture",
        "text": "A two-head estimator combines an SVC-based classifier and an MLP-based regressor. The classifier identifies the microalgae species, while the regressor estimates concentration. The reported performance reaches 96.4% classification accuracy and an R² score of 0.899."
      },
      {
        "title": "System Integration",
        "text": "The hardware sends acquisition data through MQTT for real-time processing and prediction. The workflow stores results in a database and generates Excel reports."
      }
    ],
    "images": [
      {
        "src": "assets/images/charts/master-prediction-overview.png",
        "caption": "Integrated classification and regression prediction overview"
      },
      {
        "src": "assets/images/charts/master-performance-summary.png",
        "caption": "Combined regression and classification performance summary"
      }
    ],
    "featured": true
  },
  {
    "slug": "hemocytometer-biovolume-estimator",
    "title": "Hemocytometer Image Processing and Biovolume Estimator",
    "summary": "An OpenCV workflow for validating manual cell and filament counts and estimating biological volume from object geometry.",
    "status": "Research Project",
    "role": "Developer",
    "duration": "2026",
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
      "Processes hemocytometer images",
      "Supports validation of manual cell and filament counts",
      "Extracts morphological and geometric dimensions",
      "Calculates biological volume using geometric formulas"
    ],
    "sections": [
      {
        "title": "Project Overview",
        "text": "This project develops an OpenCV-based workflow for processing hemocytometer images. It supports validation of manual cell and filament counts and extracts digital morphological features from detected objects."
      },
      {
        "title": "Biovolume Estimation",
        "text": "The workflow measures object geometry and applies geometric formulas to estimate biological volume. The approach connects image-derived measurements with quantitative biological analysis."
      }
    ],
    "images": [],
    "featured": false
  },
  {
    "slug": "predictive-algae-concentration",
    "title": "Predictive Modeling of Algae Concentration",
    "summary": "An AS7341 spectral sensing system that applies regression and Random Forest models to estimate algae concentration.",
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
      "AS7341",
      "Multiple Linear Regression",
      "Random Forest"
    ],
    "highlights": [
      "AS7341 color spectrum sensing",
      "Multiple Linear Regression modeling",
      "Random Forest prediction",
      "Spectral calibration and classification analysis"
    ],
    "sections": [
      {
        "title": "Project Overview",
        "text": "This bachelor final project designs and implements an algae concentration estimation system using an AS7341 color spectrum sensor."
      },
      {
        "title": "Predictive Modeling",
        "text": "Spectral measurements serve as model inputs. Multiple Linear Regression and Random Forest models estimate algae concentration from the sensor data."
      }
    ],
    "images": [
      {
        "src": "assets/images/charts/bachelor-classification.png",
        "caption": "Classification performance for polychromatic and monochromatic configurations"
      },
      {
        "src": "assets/images/charts/bachelor-regression-calibration.png",
        "caption": "Regression calibration results"
      }
    ],
    "featured": true
  },
  {
    "slug": "iot-water-quality-monitoring",
    "title": "IoT-Based Water Quality Monitoring for Shrimp Aquaculture",
    "summary": "A field-deployed IoT monitoring system for pH, temperature, and salinity in shrimp aquaculture.",
    "status": "Community Service Project",
    "role": "System Integration Contributor",
    "duration": "2024–2025",
    "tags": [
      "IoT",
      "Embedded Systems",
      "Environmental Sensing",
      "Aquaculture"
    ],
    "tech": [
      "IoT Sensors",
      "pH Sensor",
      "Temperature Sensor",
      "Salinity Sensor"
    ],
    "highlights": [
      "Monitors pH, temperature, and salinity",
      "Integrated hardware and monitoring components",
      "Completed field deployment",
      "Contributed to a published community service paper"
    ],
    "sections": [
      {
        "title": "Project Overview",
        "text": "This community service project implements an IoT-based water quality monitoring system for shrimp aquaculture. The system measures pH, temperature, and salinity."
      },
      {
        "title": "Field Implementation",
        "text": "The work covers system integration and field deployment in Keputih, Surabaya and the Marine and Fisheries Polytechnic of Sidoarjo."
      },
      {
        "title": "Publication",
        "text": "The project contributed to a paper published in Jurnal Pengabdian Masyarakat (JPM).",
        "link": {
          "label": "View publication",
          "href": "https://ejournal.akakom.ac.id/index.php/JPM/article/view/2341"
        }
      }
    ],
    "images": [],
    "featured": false
  },
  {
    "slug": "rgb-wavelength-reconstruction",
    "title": "RGB-to-Wavelength Image Transformation",
    "summary": "A U-Net-based model that transforms RGB imagery into wavelength data for spectral analysis in environmental monitoring.",
    "status": "AI Research Project",
    "role": "Machine Learning Developer",
    "duration": "2025",
    "tags": [
      "Machine Learning",
      "Computer Vision",
      "U-Net",
      "Spectral Imaging"
    ],
    "tech": [
      "Python",
      "U-Net",
      "Image Processing"
    ],
    "highlights": [
      "Transforms RGB images into wavelength data",
      "Uses a U-Net-based architecture",
      "Supports spectral analysis",
      "Designed for environmental monitoring applications"
    ],
    "sections": [
      {
        "title": "Project Overview",
        "text": "This project develops a U-Net-based model that converts RGB images into wavelength data. The output supports spectral analysis for environmental monitoring applications."
      }
    ],
    "images": [
      {
        "src": "assets/images/charts/rgb-wavelength-dashboard.png",
        "caption": "RGB-to-spectral reconstruction dashboard"
      }
    ],
    "featured": true
  },
  {
    "slug": "shrimp-yolo-detection",
    "title": "Shrimp Labeling for YOLO-Based Detection",
    "summary": "A labeled shrimp image dataset supporting YOLO-based real-time detection and size prediction in aquaculture.",
    "status": "Dataset and Detection Project",
    "role": "Data Labeling Contributor",
    "duration": "2025–2026",
    "tags": [
      "Computer Vision",
      "Machine Learning",
      "YOLO",
      "Aquaculture"
    ],
    "tech": [
      "Label Studio",
      "YOLO",
      "Custom Labeling Program"
    ],
    "highlights": [
      "Labels shrimp as small, medium, or large",
      "Uses Label Studio and a custom labeling program",
      "Supports YOLO-based real-time detection",
      "Supports shrimp size prediction"
    ],
    "sections": [
      {
        "title": "Project Overview",
        "text": "This project prepares shrimp image annotations for YOLO-based detection. Images are labeled into small, medium, and large categories using Label Studio and a custom labeling program."
      },
      {
        "title": "Intended Use",
        "text": "The labeled dataset supports real-time shrimp detection and size prediction for aquaculture applications."
      }
    ],
    "images": [],
    "featured": false
  },
  {
    "slug": "animal-card-detection",
    "title": "Animal Card Detection for Education",
    "summary": "An ESP32-CAM and Edge Impulse classification system for interactive animal card learning activities.",
    "status": "Educational Technology Project",
    "role": "Embedded AI Developer",
    "duration": "2025",
    "tags": [
      "Embedded Systems",
      "Computer Vision",
      "Edge AI",
      "Education"
    ],
    "tech": [
      "ESP32-CAM",
      "Edge Impulse",
      "Image Classification"
    ],
    "highlights": [
      "Uses ESP32-CAM for image acquisition",
      "Uses Edge Impulse for classification",
      "Classifies animal cards by small, medium, and large categories",
      "Supports interactive learning experiences"
    ],
    "sections": [
      {
        "title": "Project Overview",
        "text": "This project develops an animal card classification system using ESP32-CAM and Edge Impulse. The system classifies cards into small, medium, and large categories and supports interactive educational activities."
      }
    ],
    "images": [],
    "featured": false
  }
];
