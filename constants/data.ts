import type { StaticImport } from "next/dist/shared/lib/get-img-props";
import type { Product, Category } from "@/types";
import rockwellHardnessTester from "@/assets/products/rockwell-hardness-tester.png";
import brinellHardnessTester from "@/assets/products/brinell-hardness-tester.png";
import vickersMicroHardnessTester from "@/assets/products/vickers-micro-hardness-tester.png";
import electromechanicalUtm from "@/assets/products/electromechanical-utm.png";
import servoHydraulicUtm from "@/assets/products/servo-hydraulic-utm.png";
import sandStrengthMachine from "@/assets/products/sand-strength-machine.png";
import digitalHeightGauge from "@/assets/products/digital-height-gauge.png";
import ultrasonicFlawDetector from "@/assets/products/ultrasonic-flaw-detector.png";
import charpyImpactTester from "@/assets/products/charpy-impact-tester.png";
import compressionTestingMachine from "@/assets/products/compression-testing-machine.png";
import metallurgicalMicroscope from "@/assets/products/metallurgical-microscope.png";
import abrasiveCutter from "@/assets/products/abrasive-cutter.png";
import profileProjector from "@/assets/products/profile-projector.png";

export const categories: Category[] = [
  {
    slug: "hardness-testing",
    name: "Hardness Testing",
    description: "Rockwell, Brinell, Vickers and Micro-Vickers hardness testers for metals, alloys, and precision components.",
    icon: "Gauge",
    productCount: 9,
    image: "/images/categories/hardness-testing.png"
  },
  {
    slug: "universal-testing-machines",
    name: "Universal Testing Machines",
    description: "AC servo ball screw and servo-hydraulic UTMs for tensile, compression, shear, and flexure testing.",
    icon: "ArrowUpDown",
    productCount: 6,
    image: "/images/categories/universal-testing-machines.png"
  },
  {
    slug: "impact-testing",
    name: "Impact Testing",
    description: "Charpy and Izod pendulum impact testers, ASTM compliant systems, and motorized notch broaching machines.",
    icon: "Hammer",
    productCount: 7,
    image: "/images/categories/impact-testing.png"
  },
  {
    slug: "microscopes",
    name: "Microscopes",
    description: "Research-grade metallurgical, stereo zoom, and digital microscopes, plus whole-slide scanners.",
    icon: "Microscope",
    productCount: 8,
    image: "/images/categories/microscopes.png"
  },
  {
    slug: "civil-lab",
    name: "Civil Lab",
    description: "High-capacity compression testing machines, cupping ductility testers, and Jominy end-quench apparatus.",
    icon: "Building2",
    productCount: 3,
    image: "/images/categories/civil-lab.png"
  },
  {
    slug: "sand-testing",
    name: "Sand Testing",
    description: "Foundry sand testing instruments for compressive, shear, and tensile mould quality assurance.",
    icon: "FlaskConical",
    productCount: 1,
    image: "/images/categories/sand-testing.png"
  },
  {
    slug: "metrology",
    name: "Metrology",
    description: "Precision dimensional measuring instruments including digital height gauges and coordinate metrology.",
    icon: "Ruler",
    productCount: 1,
    image: "/images/categories/metrology.png"
  },
  {
    slug: "ndt-equipment",
    name: "NDT Equipment",
    description: "Non-destructive testing systems including ultrasonic flaw detectors and thickness gauges.",
    icon: "ScanSearch",
    productCount: 1,
    image: "/images/categories/ndt-equipment.png"
  },
  {
    slug: "sample-preparation",
    name: "Sample Preparation",
    description: "Metallographic specimen cutting, mounting, grinding, and polishing machines.",
    icon: "Scissors",
    productCount: 1,
    image: "/images/categories/cutting-tools.png"
  },
  {
    slug: "profile-projector",
    name: "Profile Projector",
    description: "Optical profile projectors for 2D dimensional inspection and contour analysis.",
    icon: "Projector",
    productCount: 1,
    image: "/images/categories/projectors.png"
  },
];

export const products: Product[] = [
  // =========================================================================
  // 1. HARDNESS TESTING
  // =========================================================================
  {
    id: "ht-trsn",
    name: "Export Rockwell Hardness Tester (TRSN Series)",
    model: "TRSN Series",
    brand: "FIE",
    series: "TRSN Series",
    category: "Hardness Testing",
    categorySlug: "hardness-testing",
    slug: "export-rockwell-hardness-tester-trsn-series",
    image: rockwellHardnessTester,
    isFeatured: true,
    shortDescription: "Export-grade manually operated Rockwell hardness testing machine with automatic load selection dial. Available in standard Rockwell (TRSN), combined Rockwell-Brinell (TRSN-B), and superficial (TRSN-T) configurations.",
    description: "The TRSN Series consists of precision export-grade Rockwell hardness testing machines manufactured under strict quality standards. Designed for measuring hardness of metals and alloys of all kinds — flat, round, or irregular shapes. Features an automatic load selection knob and large dial gauge for accurate, repeatable readings. The anti-friction linear bearing in the hardened stepped bush ensures perfect vertical movement, enabling reliable testing of small pins and ball specimens down to 3 mm diameter.",
    features: [
      "Automatic load selection via large dial knob",
      "Large dial gauge for clear, direct hardness readout",
      "Manual operation — simple, rugged, and maintenance-free",
      "Anti-friction linear bearing in hardened & ground stepped bush",
      "Vertical precision for testing small pins down to 3 mm diameter",
      "Corrosion-resistant nickel-plated internal components",
      "Superior aesthetic taper-front casting design",
      "Conforms to IS 1586, BS 10109-2, ASTM E-18, and ISO 6508-2"
    ],
    specifications: {
      "Major Loads": "60, 100, 150 kgf (187.5 & 250 kgf on TRSN-B)",
      "Minor Load": "10 kgf (3 kgf on TRSN-T)",
      "Max Test Height": "222 mm",
      "Throat Depth": "130 mm",
      "Net Weight": "65–70 kg approx.",
      "Base Dimensions": "600 × 200 mm",
      "Standard Compliance": "IS 1586, ASTM E-18, BS 10109-2"
    },
    applications: [
      "QA and production hardness testing",
      "Heat treatment verification and metallurgy labs",
      "Casting, forging, and stamping inspection",
      "Automotive and precision engineering components",
      "Educational and technical training institutes"
    ],
    standardsSupported: ["IS 1586", "ASTM E-18", "BS 10109-2", "ISO 6508-2"],
    variants: [
      {
        id: "trsn-standard",
        modelName: "TRSN",
        type: "Standard Rockwell Tester",
        majorLoads: "60, 100, 150 kgf",
        minorLoads: "10 kgf",
        resolution: "1.0 Rockwell",
        specifications: { "Max Height": "222 mm", "Throat Depth": "130 mm", "Weight": "65 kg" }
      },
      {
        id: "trsn-b",
        modelName: "TRSN-B",
        type: "Combined Rockwell Cum Brinell",
        majorLoads: "60, 100, 150, 187.5, 250 kgf",
        minorLoads: "10 kgf",
        resolution: "1.0 Rockwell",
        specifications: { "Max Height": "222 mm", "Throat Depth": "130 mm", "Weight": "70 kg" }
      },
      {
        id: "trsn-t",
        modelName: "TRSN-T",
        type: "Rockwell Superficial Tester",
        majorLoads: "15, 30, 45, 60, 100, 150 kgf",
        minorLoads: "3 kgf and 10 kgf",
        resolution: "1.0 Rockwell",
        specifications: { "Max Height": "222 mm", "Throat Depth": "130 mm", "Weight": "70 kg" }
      }
    ],
    seo: {
      title: "Export Rockwell Hardness Tester (TRSN Series) | Horizon India Technologies",
      description: "FIE TRSN Series export Rockwell hardness tester with automatic weight selection dial and precision linear bearings. Complies with ASTM E-18."
    }
  },
  {
    id: "ht-trsn-d",
    name: "Digital Motorized Rockwell Hardness Tester (TRSN-D Series)",
    model: "TRSN-D Series",
    brand: "FIE",
    series: "TRSN-D Series",
    category: "Hardness Testing",
    categorySlug: "hardness-testing",
    slug: "digital-motorized-rockwell-hardness-tester-trsn-d-series",
    image: rockwellHardnessTester,
    isFeatured: true,
    shortDescription: "Digital motorized Rockwell hardness tester with LCD display, automatic loading cycle, 75-reading memory, and automatic scale conversion.",
    description: "The TRSN-D Series combines superior mechanics with digital electronic measurement. Featuring automatic motorized loading/unloading to eliminate operator errors, an LCD graphical display showing statistical values (mean, min, max, std dev), and internal memory storage for 75 readings. Hardness values can be automatically converted to Brinell, Vickers, Knoop, and Tensile Strength. Perfect for high-precision quality control and metallurgical laboratories.",
    features: [
      "LCD Graphical Display (128 × 64 pixels) with large font readout",
      "Minor load graphically displayed on LCD with automatic braking",
      "Automatic motorized loading, dwell, and unloading cycle",
      "75 results stored in non-volatile memory with statistical analysis",
      "Automatic scale conversion to Brinell (HB), Vickers (HV), and Tensile (KSI)",
      "Serial port for dot matrix printer and PC software integration",
      "User selectable dwell time: Major load 1–99s, Minor load 1–30s"
    ],
    specifications: {
      "Major Loads": "60, 100, 150 kgf (up to 250 kgf on BD/CD)",
      "Minor Load": "10 kgf (3 kgf for Superficial TD/CD)",
      "Resolution": "0.1 Rockwell",
      "Max Test Height": "220 mm",
      "Throat Depth": "130 mm",
      "Memory Capacity": "75 readings with statistics",
      "Display": "128 × 64 Graphical LCD",
      "Power": "220V AC, 50 Hz"
    },
    applications: [
      "High-throughput manufacturing quality control",
      "Automotive transmission and engine components",
      "Tool and die hardness verification",
      "Heat treatment verification and certification",
      "Aerospace component inspection"
    ],
    standardsSupported: ["IS 1586", "ASTM E-18", "BS 10109-2", "ISO 6508-2"],
    variants: [
      {
        id: "trsn-d",
        modelName: "TRSN-D",
        type: "Digital Motorized Rockwell",
        majorLoads: "60, 100, 150 kgf",
        minorLoads: "10 kgf",
        resolution: "0.1 Rockwell"
      },
      {
        id: "trsn-td",
        modelName: "TRSN-TD",
        type: "Digital Motorized Rockwell Superficial",
        majorLoads: "15, 30, 45, 60, 100, 150 kgf",
        minorLoads: "3 kgf and 10 kgf",
        resolution: "0.1 Rockwell"
      },
      {
        id: "trsn-bd",
        modelName: "TRSN-BD",
        type: "Digital Motorized Rockwell Brinell",
        majorLoads: "60, 100, 150, 187.5, 250 kgf",
        minorLoads: "10 kgf",
        resolution: "0.1 Rockwell"
      },
      {
        id: "trsn-cd",
        modelName: "TRSN-CD",
        type: "Digital Motorized Universal (Superficial + Brinell)",
        majorLoads: "15, 30, 45, 60, 100, 150, 187.5, 250 kgf",
        minorLoads: "3 kgf and 10 kgf",
        resolution: "0.1 Rockwell"
      }
    ],
    seo: {
      title: "Digital Motorized Rockwell Hardness Tester (TRSN-D) | Horizon India Technologies",
      description: "Digital motorized Rockwell hardness tester with 75-result memory, automatic loading cycle, and scale conversion."
    }
  },
  {
    id: "ht-rasne-ts",
    name: "Digital Touch Screen Rockwell Hardness Testing Machine (RASNE-TS Series)",
    model: "RASNE-TS Series",
    brand: "FIE",
    series: "RASNE-TS Series",
    category: "Hardness Testing",
    categorySlug: "hardness-testing",
    slug: "digital-touch-screen-rockwell-hardness-testing-machine-rasne-ts-series",
    image: rockwellHardnessTester,
    isFeatured: true,
    shortDescription: "Advanced digital touch screen Rockwell hardness testing machine with automatic motorized loading, high accuracy measurement, and 4.3 inch TFT color touch display.",
    description: "The RASNE-TS series represents the cutting edge of industrial Rockwell hardness testing. Equipped with a motorized loading and unloading system, it eliminates manual errors and ensures consistent results across shifts. The crisp 4.3-inch TFT touch screen display provides a clear, user-friendly interface with automatic hardness conversion, tolerance evaluation (Go/No-Go), and built-in statistical processing.",
    features: [
      "4.3-inch TFT high-resolution color touch screen interface",
      "Automatic motorized load, dwell, and unload cycle",
      "0.1 Rockwell high-precision digital resolution",
      "High / Low limit indication with visual pass/fail sorting",
      "Automatic hardness scale conversion (HB, HV, HK, HLD)",
      "External dial force selection with automatic motor drive",
      "Integrated thermal printer port and USB data output",
      "Complies with ASTM E-18, IS 1586-2, and ISO 6508-2"
    ],
    specifications: {
      "Major Loads": "60, 100, 150 kgf (up to 250 kgf on RASNEB-TS)",
      "Minor Load": "10 kgf (3 kgf on RASNET-TS)",
      "Resolution": "0.1 Rockwell / 0.1 Superficial",
      "Display": "4.3 inch TFT Color Touch Screen",
      "Dwell Time": "1–99 seconds programmable",
      "Max Test Height": "230 mm",
      "Throat Depth": "133 mm",
      "Power Supply": "220V AC, 50 Hz"
    },
    applications: [
      "Automotive Tier-1 and Tier-2 quality control",
      "Heat treatment workshops and hardening facilities",
      "Tooling, dies, and precision bearing rings",
      "Defense, aerospace, and critical component testing"
    ],
    standardsSupported: ["ASTM E-18", "IS 1586-2", "BS 10109-2", "ISO 6508-2"],
    variants: [
      {
        id: "rasne-ts",
        modelName: "RASNE-TS",
        type: "Touch Screen Rockwell Hardness Tester",
        majorLoads: "60, 100, 150 kgf",
        minorLoads: "10 kgf",
        resolution: "0.1 Rockwell"
      },
      {
        id: "rasnet-ts",
        modelName: "RASNET-TS",
        type: "Touch Screen Rockwell & Superficial Tester",
        majorLoads: "15, 30, 45, 60, 100, 150 kgf",
        minorLoads: "3 kgf and 10 kgf",
        resolution: "0.1 Rockwell"
      },
      {
        id: "rasneb-ts",
        modelName: "RASNEB-TS",
        type: "Touch Screen Rockwell Cum Brinell Tester",
        majorLoads: "60, 100, 150, 187.5, 250 kgf",
        minorLoads: "10 kgf",
        resolution: "0.1 Rockwell"
      }
    ],
    seo: {
      title: "Touch Screen Rockwell Hardness Tester RASNE-TS | Horizon India Technologies",
      description: "Touchscreen Rockwell hardness tester with 4.3-inch TFT display, automatic motorized loading, and pass/fail limits."
    }
  },
  {
    id: "ht-dt3000",
    name: "Deep Throat Brinell Hardness Testing Machine (DT-3000 Series)",
    model: "DT-3000 Series",
    brand: "FMI",
    series: "Deep Throat Brinell",
    category: "Hardness Testing",
    categorySlug: "hardness-testing",
    slug: "deep-throat-brinell-hardness-testing-machine",
    image: brinellHardnessTester,
    isFeatured: true,
    shortDescription: "Heavy-duty Deep Throat Brinell hardness testing machine with hydraulic loading for production testing of large castings, forgings, and components.",
    description: "The DT-3000 Series Deep Throat Brinell Hardness Testing Machine is specifically engineered for heavy-duty castings, forgings, and oversized metal components. Supporting 750, 1000, and 3000 kgf test loads with an extended 300 mm throat depth and 600 mm max test height. Available in fixed-table (DT-3000), hydraulic sliding-table (DT-3000-ST), and manual sliding-table (DT-3000-STM) configurations.",
    features: [
      "Heavy-duty hydraulic power pack with precision loading control",
      "750, 1000, and 3000 kgf standard Brinell test loads",
      "Deep throat capacity (300 mm) for large, bulky components",
      "Adjustable test height from 10 mm to 600 mm",
      "Choice of fixed, hydraulic sliding, or manual sliding tables",
      "High accuracy tungsten carbide ball indenters (5 mm & 10 mm)",
      "Conforms to IS 2281/2005, ISO 6506-2, and ASTM E-10"
    ],
    specifications: {
      "Test Loads": "750, 1000, 3000 kgf",
      "Ball Indenters": "5 mm and 10 mm Tungsten Carbide Ball",
      "Load Accuracy": "±1% of applied load",
      "Max Test Height": "600 mm",
      "Min Test Height": "10 mm",
      "Depth of Throat": "300 mm",
      "Power Supply": "415V, 3-Phase, 50 Hz"
    },
    applications: [
      "Foundries and steel casting plants",
      "Heavy forging and structural steel fabrication",
      "Railway axles, wheels, and track components",
      "Large diesel engine blocks and machine castings"
    ],
    standardsSupported: ["IS 2281", "ISO 6506-2", "ASTM E-10", "BS 240"],
    variants: [
      {
        id: "dt-3000",
        modelName: "DT-3000",
        type: "Fixed-Table Brinell Tester",
        majorLoads: "750 / 1000 / 3000 kgf",
        specifications: { "Table": "Fixed heavy-duty table", "Throat Depth": "300 mm", "Max Height": "600 mm" }
      },
      {
        id: "dt-3000-st",
        modelName: "DT-3000-ST",
        type: "Hydraulic Sliding-Table Brinell Tester",
        majorLoads: "750 / 1000 / 3000 kgf",
        specifications: { "Table": "Hydraulically operated sliding table", "Throat Depth": "300 mm", "Max Height": "600 mm" }
      },
      {
        id: "dt-3000-stm",
        modelName: "DT-3000-STM",
        type: "Manual Sliding-Table Brinell Tester",
        majorLoads: "750 / 1000 / 3000 kgf",
        specifications: { "Table": "Manually operated X-Y sliding table", "Throat Depth": "300 mm", "Max Height": "600 mm" }
      }
    ],
    seo: {
      title: "Deep Throat Brinell Hardness Tester DT-3000 | Horizon India Technologies",
      description: "FMI DT-3000 heavy duty Brinell hardness tester with 300 mm throat depth, 750–3000 kgf hydraulic loads, and sliding table."
    }
  },
  {
    id: "ht-tv",
    name: "Vickers Hardness Tester (TV Series)",
    model: "TV-50 / TV-250",
    brand: "FMI",
    series: "TV Series",
    category: "Hardness Testing",
    categorySlug: "hardness-testing",
    slug: "vickers-hardness-tester",
    image: vickersMicroHardnessTester,
    isFeatured: false,
    shortDescription: "Benchtop Vickers hardness tester with motorized load cycling and precision optical indentation reading for metals and alloys.",
    description: "The TV Series benchtop Vickers hardness tester provides accurate testing for metals and alloys across a wide spectrum of thicknesses and hardness levels. Motorized load application and unloading provide a strictly controlled test cycle, while the built-in optical measurement microscope with 0.0005 mm least count ensures highly precise indentation diagonal readings. The TV-250 model combines Vickers loads with Brinell loads up to 250 kgf.",
    features: [
      "Motorized automatic load application and unloading cycle",
      "Precision optical measuring microscope with micrometer least count 0.0005 mm",
      "Selectable test forces from 5 to 50 kgf (TV-50) and up to 250 kgf (TV-250)",
      "Smooth hydraulic/motorized dampening to eliminate vibration",
      "TV-250 combines Vickers and Brinell hardness scales",
      "Conforms to IS 1754-2002 and IS 2281-2005"
    ],
    specifications: {
      "TV-50 Loads": "5, 10, 20, 30, 50 kgf",
      "TV-250 Vickers Loads": "5, 10, 20, 30, 50 kgf",
      "TV-250 Brinell Loads": "62.5, 187.5, 250 kgf",
      "Max Test Height": "200 mm",
      "Throat Depth": "150 mm",
      "Optical Least Count": "0.0005 mm",
      "Power Supply": "220V AC, 50 Hz, single phase"
    },
    applications: [
      "Hardened steel and surface carburized layers",
      "Weld joint heat affected zones (HAZ)",
      "Precision machined parts and wire samples",
      "Sheet metal and non-ferrous alloys"
    ],
    standardsSupported: ["IS 1754", "ASTM E-92", "ISO 6507"],
    variants: [
      {
        id: "tv-50",
        modelName: "TV-50",
        type: "Standard Vickers Hardness Tester",
        majorLoads: "5, 10, 20, 30, 50 kgf",
        resolution: "0.0005 mm optical"
      },
      {
        id: "tv-250",
        modelName: "TV-250",
        type: "Vickers Cum Brinell Hardness Tester",
        majorLoads: "5 to 50 kgf (HV); 62.5, 187.5, 250 kgf (HB)",
        resolution: "0.0005 mm optical"
      }
    ]
  },
  {
    id: "ht-tv-pc",
    name: "Computerised Vickers Hardness Tester (TV-PC Series)",
    model: "TV-50-PC / TV-250-PC",
    brand: "FMI",
    series: "TV-PC Series",
    category: "Hardness Testing",
    categorySlug: "hardness-testing",
    slug: "computerised-vickers-hardness-tester",
    image: vickersMicroHardnessTester,
    isFeatured: true,
    shortDescription: "Computerized Vickers hardness testing system with digital camera, auto indentation measurement software, and comprehensive report generation.",
    description: "The Computerised Vickers Hardness Tester integrates high-resolution CCD camera imaging with dedicated Windows-based indentation analysis software. It eliminates human measurement subjectivity by automatically detecting indentation diagonals and calculating Vickers hardness (HV) instantly. Features automatic case depth graphing, statistical reporting, and test data archiving.",
    features: [
      "High-resolution digital camera for automatic indentation capture",
      "Image processing software for auto or semi-auto diagonal measurement",
      "Instant hardness calculation and ASTM/IS conversion tables",
      "Effective case depth (ECD) calculation with graphical curves",
      "Comprehensive PDF and Excel test certificate generation",
      "Available in standalone PC or Industrial PC (IPC) touchscreen configurations"
    ],
    specifications: {
      "TV-50-PC Loads": "5, 10, 20, 30, 50 kgf",
      "TV-250-PC Loads": "5 to 50 kgf (HV) & 62.5 to 250 kgf (HB)",
      "Camera": "High resolution digital USB camera",
      "Max Test Height": "200 mm",
      "Throat Depth": "150 mm",
      "Software": "Windows-based Vickers measurement suite"
    },
    applications: [
      "Case hardening depth verification in gears and camshafts",
      "Metallurgical failure analysis labs",
      "Aviation and defense component qualification",
      "Automotive transmission parts testing"
    ],
    standardsSupported: ["IS 1754", "ASTM E-92", "ISO 6507"],
    variants: [
      { id: "tv-50-pc", modelName: "TV-50-PC", type: "Computerised Vickers (PC Connected)", majorLoads: "5, 10, 20, 30, 50 kgf" },
      { id: "tv-50-ipc", modelName: "TV-50-IPC", type: "Computerised Vickers (All-in-One IPC)", majorLoads: "5, 10, 20, 30, 50 kgf" },
      { id: "tv-250-pc", modelName: "TV-250-PC", type: "Computerised Vickers Cum Brinell", majorLoads: "5–50 kgf (HV), up to 250 kgf (HB)" },
      { id: "tv-250-ipc", modelName: "TV-250-IPC", type: "Computerised Vickers Cum Brinell IPC", majorLoads: "5–50 kgf (HV), up to 250 kgf (HB)" }
    ]
  },
  {
    id: "ht-ht1000",
    name: "Micro Vickers Hardness Tester (HT-1000 Series)",
    model: "HT-1000 Series",
    brand: "TRUEMET",
    series: "HT Series",
    category: "Hardness Testing",
    categorySlug: "hardness-testing",
    slug: "micro-vickers-hardness-tester",
    image: vickersMicroHardnessTester,
    isFeatured: true,
    shortDescription: "Precision micro Vickers hardness tester for thin sections, foils, coatings, and case depths: 10–1000 gf test loads, 1–4500 HV range.",
    description: "The TRUEMET HT-1000 Micro Vickers Hardness Tester provides high-precision micro-indentation hardness measurement from 10 gf to 1000 gf (HV0.01 to HV1). Featuring motorized turret indexing, 100X observation and 400X measurement optics, dual light channels for eyepiece and digital camera, and optional motorized XY stage with VIDAS image analysis software.",
    features: [
      "Test force range 10–1000 gf across 8 selectable steps (HV0.01–HV1)",
      "High magnification optical system: 100X observation and 400X measurement",
      "Dual optical channels for simultaneous eyepiece viewing and camera analysis",
      "Motorized turret with automatic loading, dwell (5–60s), and unloading cycle",
      "Instant hardness conversion to HRA, HRB, HRC, HBW, and HK scales",
      "High accuracy digital micrometer eyepiece with 0.01 µm reading",
      "Available with VIDAS automated software and motorized XY stage"
    ],
    specifications: {
      "Test Forces": "10, 25, 50, 100, 200, 300, 500, 1000 gf",
      "Hardness Range": "1–4500 HV",
      "Magnification": "100X (Observation), 400X (Measurement)",
      "Dwell Time": "5–60 seconds programmable",
      "Max Specimen Height": "85 mm",
      "Max Specimen Depth": "110 mm",
      "XY Stage Size": "100 × 100 mm (Travel 25 × 25 mm)",
      "Compliance": "ASTM E384, ASTM E92, ISO 6507, IS 1501"
    },
    applications: [
      "Electroplated coatings, thin films, and PVD/CVD layers",
      "Precision watches, micro-gears, and electronic IC lead frames",
      "Surface nitriding and carburizing depth profiling",
      "Ceramics, glass, and brittle composite materials"
    ],
    standardsSupported: ["ASTM E384", "ASTM E92", "ISO 6507", "IS 1501"],
    variants: [
      { id: "ht-1000-std", modelName: "HT-1000", type: "Standard Digital Micro Vickers", majorLoads: "10–1000 gf" },
      { id: "ht-1000adt-v4", modelName: "HT-1000ADT-V4", type: "Computerised Auto-Turret Micro Vickers", majorLoads: "10–1000 gf" }
    ]
  },
  {
    id: "ht-trs",
    name: "Analogue Rockwell Hardness Tester (TRS Series)",
    model: "TRS Series",
    brand: "FIE",
    series: "TRS Series",
    category: "Hardness Testing",
    categorySlug: "hardness-testing",
    slug: "analogue-rockwell-hardness-tester-trs-series",
    image: rockwellHardnessTester,
    isFeatured: false,
    shortDescription: "Time-tested analogue Rockwell hardness testing machines with automatic weight selection and zero-setting dial gauge for workshop floor durability.",
    description: "The TRS Series comprises time-tested analogue Rockwell hardness testing machines designed for industrial durability. Featuring automatic weight selection and a precision zero-setting dial gauge, it provides straightforward, accurate Rockwell hardness readings without sensitive electronics. Heavy-duty cast iron body ensures decades of trouble-free operation in foundry and machine shop environments.",
    features: [
      "Automatic weight selection dial knob",
      "Precision zero-setting dial gauge for direct reading",
      "Robust heavy-duty cast iron frame",
      "Anti-friction linear bearing for smooth, accurate screw elevation",
      "Available in Rockwell (TRS), Rockwell-Brinell (TRB), and Superficial (TSM)"
    ],
    specifications: {
      "Major Loads": "60, 100, 150 kgf (up to 250 kgf on TRB-250)",
      "Minor Load": "10 kgf (3 kgf on TSM)",
      "Max Test Height": "230 mm",
      "Throat Depth": "133 mm",
      "Operation": "Manual Lever"
    },
    applications: ["Production line quality control", "Heat treatment workshops", "Machine shops", "Vocational training colleges"],
    standardsSupported: ["IS 1586", "ASTM E-18", "ISO 6508-2"],
    variants: [
      { id: "trs", modelName: "TRS", type: "Standard Analogue Rockwell", majorLoads: "60, 100, 150 kgf" },
      { id: "trs-150", modelName: "TRS-150", type: "High-Capacity Analogue Rockwell", majorLoads: "60, 100, 150 kgf" },
      { id: "trb", modelName: "TRB", type: "Analogue Rockwell Cum Brinell", majorLoads: "60–187.5 kgf" },
      { id: "trb-250", modelName: "TRB-250", type: "Analogue Rockwell Brinell (250 kgf)", majorLoads: "60–250 kgf" },
      { id: "tsm", modelName: "TSM", type: "Analogue Rockwell Superficial", majorLoads: "15–150 kgf" }
    ]
  },
  {
    id: "ht-trp1",
    name: "Portable Rockwell Hardness Tester (TRP-1)",
    model: "TRP-1",
    brand: "FIE",
    series: "TRP Series",
    category: "Hardness Testing",
    categorySlug: "hardness-testing",
    slug: "portable-rockwell-hardness-tester-trp-1",
    image: rockwellHardnessTester,
    isFeatured: false,
    shortDescription: "Portable clamp-on Rockwell hardness tester designed for in-situ testing of crankshafts, pipes, bearing rings, and large components in any orientation.",
    description: "The TRP-1 is a compact portable Rockwell hardness tester that brings lab-accurate measurement directly to the workshop floor or field. Unlike bench machines, it tests components that cannot be easily brought to the lab — crankshafts, large bearing rings, heavy forgings, structural pipe, and installed components. It operates in any orientation (horizontal, vertical, or inverted) with full Rockwell accuracy.",
    features: [
      "Operates in 360° orientations (horizontal, vertical, inverted)",
      "Clamps directly onto workpiece — no bench required",
      "Specialized clamping for automotive crankshaft pins and bearing rings",
      "17.5 kg lightweight portable body for easy site deployment",
      "Direct Rockwell hardness reading without electronic calibration"
    ],
    specifications: {
      "Major Loads": "60, 100, 150 kgf",
      "Minor Load": "10 kgf",
      "Throat Height": "110 mm",
      "Throat Depth": "55 mm",
      "Net Weight": "17.5 kg",
      "Standard": "ASTM E-18, IS 1586"
    },
    applications: ["Crankshaft pin and journal testing", "Large pipes and pressure vessels", "Bearing rings in assembly", "Field inspection"],
    standardsSupported: ["ASTM E-18", "IS 1586"]
  },

  // =========================================================================
  // 2. UNIVERSAL TESTING MACHINES (UTM)
  // =========================================================================
  {
    id: "utm-f-series",
    name: "AC Servo Ball Screw Universal Testing Machine (F Series)",
    model: "F-5 to F-100",
    brand: "FMI",
    series: "F Series",
    category: "Universal Testing Machines",
    categorySlug: "universal-testing-machines",
    slug: "ac-servo-ball-screw-universal-testing-machine",
    image: electromechanicalUtm,
    isFeatured: true,
    shortDescription: "Precision electromechanical universal testing machine with AC servo ball screw drive for tension, compression, flexure, and peel testing from 5 kN to 100 kN.",
    description: "The FMI F-Series electromechanical universal testing machines offer precision material testing with dual zero-backlash preloaded ball screws and AC servo motor drive. Capable of evaluating tensile, compressive, bending, and shear properties for metals, plastics, polymers, textiles, and composites. Complete with Windows test software for real-time stress-strain curve generation, modulus calculation, and automated PDF test reports.",
    features: [
      "AC servo motor drive with dual precision preloaded ball screws",
      "Wide load capacity range: 5 kN, 10 kN, 20 kN, 50 kN, and 100 kN",
      "Stepless variable crosshead speed: 0.1 mm/min to 500 mm/min",
      "High load measurement accuracy: ±1% from 2% to 100% capacity",
      "Displacement resolution of 0.01 mm with digital optical encoder",
      "Real-time stress-strain, load-elongation, and load-time curves",
      "Automated test report generation with PDF and Excel export",
      "Overload, over-travel, and emergency stop protection"
    ],
    specifications: {
      "Load Capacity": "5 kN, 10 kN, 20 kN, 50 kN, 100 kN",
      "Drive System": "AC Servo Motor with Dual Preloaded Ball Screws",
      "Speed Range": "0.1–500 mm/min",
      "Load Accuracy": "±1% of indicated load (2%–100% range)",
      "Displacement Resolution": "0.01 mm",
      "Column Clearance": "400–450 mm",
      "Crosshead Travel": "1000 mm (excluding grips)",
      "Power Supply": "220V AC, single phase / 415V 3-phase"
    },
    applications: [
      "Metals: tensile strength, yield stress (0.2% proof), elongation",
      "Plastics and polymers: flexural modulus, tensile break",
      "Rubber and elastomers: tear resistance, elongation at break",
      "Textiles, yarns, adhesives, and peel strength testing",
      "Composites, wires, fasteners, and packaging materials"
    ],
    standardsSupported: ["IS 1828", "ASTM E-4", "ISO 7500-1", "BS EN ISO 6892-1"],
    variants: [
      { id: "f-5", modelName: "F-5", type: "5 kN Electromechanical UTM", majorLoads: "5 kN", resolution: "0.25 N", specifications: { "Speed": "0.1–500 mm/min", "Travel": "1000 mm" } },
      { id: "f-10", modelName: "F-10", type: "10 kN Electromechanical UTM", majorLoads: "10 kN", resolution: "0.5 N", specifications: { "Speed": "0.1–500 mm/min", "Travel": "1000 mm" } },
      { id: "f-20", modelName: "F-20", type: "20 kN Electromechanical UTM", majorLoads: "20 kN", resolution: "1.0 N", specifications: { "Speed": "0.1–500 mm/min", "Travel": "1000 mm" } },
      { id: "f-50", modelName: "F-50", type: "50 kN Electromechanical UTM", majorLoads: "50 kN", resolution: "2.5 N", specifications: { "Speed": "0.1–500 mm/min", "Travel": "1000 mm" } },
      { id: "f-100", modelName: "F-100", type: "100 kN Electromechanical UTM", majorLoads: "100 kN", resolution: "5.0 N", specifications: { "Speed": "0.1–500 mm/min", "Travel": "1000 mm" } }
    ],
    seo: {
      title: "AC Servo Ball Screw UTM (F-Series) | Horizon India Technologies",
      description: "Precision electromechanical UTM with AC servo drive, 5–100 kN capacity, dual ball screws, and real-time stress-strain software."
    }
  },
  {
    id: "utm-special",
    name: "Special-Purpose Servo Universal Testing Machine (Multi-Loadcell)",
    model: "Special-Purpose Multi-Loadcell",
    brand: "FMI",
    series: "AC Servo Controlled",
    category: "Universal Testing Machines",
    categorySlug: "universal-testing-machines",
    slug: "special-purpose-servo-universal-testing-machine",
    image: electromechanicalUtm,
    isFeatured: false,
    shortDescription: "Configurable servo UTM configured with multiple interchangeable load cells and custom fixtures for multi-range testing workflows.",
    description: "A configurable electromechanical universal testing machine designed for research laboratories and industrial testing workflows that require testing across vastly different load ranges without recalibrating separate machines. Accommodates interchangeable high-sensitivity and high-capacity load cells alongside dedicated pneumatic, wedge, or hydraulic grips.",
    features: [
      "Multiple load-cell interchangeability on a single loading frame",
      "High resolution testing from fractional Newtons up to high kN ranges",
      "AC servo-driven ball-screw system for smooth, backlash-free travel",
      "Application-specific specimen grips (pneumatic, tensile wedge, peel, flexure)",
      "Digital multi-channel data acquisition and real-time graphing"
    ],
    specifications: {
      "Drive": "AC Servo Ball Screw System",
      "Loadcell Options": "Multiple interchangeable load cells (e.g. 500 N, 5 kN, 50 kN)",
      "Speed Range": "0.01–500 mm/min",
      "Accuracy": "±0.5% of reading down to 1/100th load cell rating",
      "Interface": "USB / PC Software"
    },
    applications: ["Multi-material research labs", "Biomedical implants and medical devices", "Advanced composite laminates", "Automotive wire harnesses and fasteners"]
  },
  {
    id: "utm-hydraulic",
    name: "Servo-Hydraulic Universal Testing Machine (UTM-600H)",
    model: "UTM-600H",
    brand: "FMI",
    series: "Hydraulic UTM",
    category: "Universal Testing Machines",
    categorySlug: "universal-testing-machines",
    slug: "servo-hydraulic-utm",
    image: servoHydraulicUtm,
    isFeatured: true,
    shortDescription: "High-capacity servo-hydraulic universal testing machine (600 kN to 2000 kN) for heavy structural steel, rebar, fasteners, and concrete testing.",
    description: "Built for heavy industrial strength testing, the UTM-600H servo-hydraulic universal testing machine provides powerful, controlled tensile and compression testing for structural steel rebars, heavy fasteners, chains, cables, and welds. Equipped with hydraulic wedge grips and closed-loop servo valve control.",
    features: [
      "Heavy-duty 4-column, 2-screw high-stiffness loading frame",
      "Closed-loop servo-hydraulic loading valve control",
      "Hydraulic power wedge grips for high tensile rebar clamping",
      "Digital electronic load cell and optical linear displacement encoder",
      "Comprehensive stress-strain reporting conforming to IS 1786 rebar norms"
    ],
    specifications: {
      "Capacity": "600 kN (expandable up to 2000 kN)",
      "Tensile Clearance": "50–700 mm",
      "Compression Clearance": "0–600 mm",
      "Piston Stroke": "250 mm",
      "Clearance Between Columns": "650 mm",
      "Power Supply": "415V, 3-Phase, 50 Hz"
    },
    applications: ["Thermo-Mechanically Treated (TMT) steel rebars", "Structural steel plates and angles", "Fasteners, anchor bolts, and wire ropes", "Heavy weld tensile verification"],
    standardsSupported: ["IS 1608", "IS 1786", "ASTM A370", "ISO 6892-1"]
  },
  {
    id: "utm-extensometer",
    name: "Electronic Extensometer (EXT-50)",
    model: "EXT-50",
    brand: "FMI",
    series: "Extensometers",
    category: "Universal Testing Machines",
    categorySlug: "universal-testing-machines",
    slug: "electronic-extensometer",
    image: electromechanicalUtm,
    isFeatured: false,
    shortDescription: "High-precision strain gauge extensometer for accurate proof stress (0.2% yield) and Young's modulus calculation on UTMs.",
    description: "The EXT-50 electronic extensometer attaches directly to tensile specimens to provide sub-micron elongation measurement. Essential for determining 0.2% non-proportional proof stress, yield strength, and Young's modulus on metallic and composite materials in compliance with ISO 9513 Class 0.5 standards.",
    features: [
      "Selectable gauge lengths: 25 mm and 50 mm",
      "High linearity foil strain gauge bridge sensor",
      "Quick-clamping knife edges for round and flat specimens",
      "Class 0.5 accuracy under ISO 9513 and ASTM E83"
    ],
    specifications: {
      "Gauge Length": "25 mm, 50 mm",
      "Max Extension Range": "5 mm / 10 mm",
      "Accuracy Class": "ISO 9513 Class 0.5",
      "Specimen Capacity": "Round 1–25 mm dia, Flat 0–25 mm thick"
    },
    applications: ["0.2% Proof stress determination", "Young's modulus measurement", "True stress-strain curve capture"]
  },
  {
    id: "utm-spring",
    name: "Digital Spring Testing Machine (STM-500D)",
    model: "STM-500D",
    brand: "FMI",
    series: "STM Series",
    category: "Universal Testing Machines",
    categorySlug: "universal-testing-machines",
    slug: "digital-spring-testing-machine",
    image: electromechanicalUtm,
    isFeatured: false,
    shortDescription: "Precision digital testing machine for tension and compression helical springs with synchronized load and height readout.",
    description: "Designed for automotive and precision spring manufacturing, the STM-500D accurately evaluates spring rate, free length, solid height, and load at specified deflected heights under tension and compression.",
    features: ["Simultaneous digital display of load and length displacement", "Auto-tare and peak force hold", "Rigid platen alignment for compression testing"],
    specifications: { "Capacity": "500 N to 10 kN", "Length Resolution": "0.01 mm", "Force Resolution": "0.1 N", "Max Spring Length": "300 mm" },
    applications: ["Automotive suspension & valve springs", "Precision medical springs", "Industrial coil and disc springs"]
  },
  {
    id: "utm-torsion",
    name: "Digital Torsion Testing Machine (TTM-100D)",
    model: "TTM-100D",
    brand: "FMI",
    series: "TTM Series",
    category: "Universal Testing Machines",
    categorySlug: "universal-testing-machines",
    slug: "digital-torsion-testing-machine",
    image: electromechanicalUtm,
    isFeatured: false,
    shortDescription: "Motorized digital torsion testing machine for evaluating torsional stiffness, yield torque, and angle of twist on shafts, fasteners, and wires.",
    description: "The TTM-100D tests components subjected to torsional stress. Featuring bi-directional motorized loading, rotary optical encoder for twist angle measurement, and digital torque transducer.",
    features: ["Bi-directional clockwise and counter-clockwise torque loading", "Digital torque and angle of twist display", "Heavy-duty chucks for bar, shaft, and wire gripping"],
    specifications: { "Max Torque": "100 Nm to 2000 Nm", "Speed Range": "0.1–20 RPM", "Specimen Length": "300 mm", "Angle Resolution": "0.1°" },
    applications: ["Automotive drive shafts", "High tensile fasteners and bolts", "Torsion bars and wire twist testing"]
  },

  // =========================================================================
  // 3. IMPACT TESTING
  // =========================================================================
  {
    id: "it-astm-d",
    name: "Digital ASTM Charpy Impact Testing Machine (FIT-300/400-ASTM-D)",
    model: "FIT-300/400-ASTM-D",
    brand: "FMI",
    series: "Digital ASTM Charpy",
    category: "Impact Testing",
    categorySlug: "impact-testing",
    slug: "digital-astm-charpy-impact-testing-machine",
    image: charpyImpactTester,
    isFeatured: true,
    shortDescription: "Digital Charpy impact testing machine with 300 J or 400 J capacity for measuring absorbed impact energy in metal specimens strictly conforming to ASTM E23.",
    description: "The FIT-300/400-ASTM-D digital Charpy impact tester is engineered for rigorous metallurgical material toughness evaluation. Equipped with a digital optical encoder to capture and display absorbed impact energy with 0.1 J resolution. Built with a solid single-piece cast iron pendulum frame, electromagnetic or mechanical pendulum release, and wrap-around protective wire mesh safety enclosure.",
    features: [
      "Strict compliance with ASTM E23 procedures and geometry",
      "Dual capacity options: 300 Joules and 400 Joules",
      "High-precision digital optical encoder for absorbed energy display",
      "Interchangeable 8 mm striker (ASTM) and optional 2 mm striker (ISO)",
      "Wrap-around protective safety guard with interlock door",
      "Specimen centering tongs and quick-positioning anvils",
      "Digital readout with energy absorption, angle of rise, and memory"
    ],
    specifications: {
      "Capacity": "300 J / 400 J",
      "Striker Radius": "8 mm (ASTM standard; optional 2 mm ISO)",
      "Striking Velocity": "5.24 m/s approx.",
      "Display Resolution": "0.1 Joules",
      "Angle of Drop": "140° approx.",
      "Standards Supported": "ASTM E23, ISO 148",
      "Safety": "All-around wire mesh cage with safety interlock"
    },
    applications: [
      "Steel mills and foundries",
      "Sub-zero toughness and ductile-to-brittle transition testing",
      "Oil & gas pipeline steel certification",
      "Pressure vessel plates and aerospace forging qualification"
    ],
    standardsSupported: ["ASTM E23", "ISO 148", "IS 1757"],
    variants: [
      { id: "fit-300-astm-d", modelName: "FIT-300-ASTM-D", type: "Digital Charpy ASTM 300 J", majorLoads: "300 J", resolution: "0.1 J" },
      { id: "fit-400-astm-d", modelName: "FIT-400-ASTM-D", type: "Digital Charpy ASTM 400 J", majorLoads: "400 J", resolution: "0.1 J" }
    ],
    seo: {
      title: "Digital ASTM Charpy Impact Tester (FIT-300/400-ASTM-D) | Horizon India Technologies",
      description: "Digital Charpy impact tester compliant with ASTM E23. 300 J / 400 J capacity with high-resolution digital readout and safety cage."
    }
  },
  {
    id: "it-astm-analog",
    name: "Charpy ASTM Impact Testing Machine (FIT-300/400-ASTM)",
    model: "FIT-300/400-ASTM",
    brand: "FMI",
    series: "Charpy ASTM",
    category: "Impact Testing",
    categorySlug: "impact-testing",
    slug: "charpy-astm-impact-testing-machine",
    image: charpyImpactTester,
    isFeatured: false,
    shortDescription: "Analogue pendulum Charpy impact tester with 300 J or 400 J capacity for ASTM E23 metal toughness evaluation.",
    description: "Rugged analogue pendulum impact testing machine built for tough industrial metallurgical environments. Features a large circular scale with a friction follower pointer for direct energy measurement in Joules.",
    features: [
      "Conforms to ASTM E23 with standard 8 mm striker",
      "Dual capacity availability: 300 J or 400 J",
      "Clear analogue dial with maximum energy hold pointer",
      "Mechanical release with dual safety interlocks"
    ],
    specifications: {
      "Capacity": "300 J / 400 J",
      "Striker": "R8 mm ASTM striker",
      "Specimen Size": "10 × 10 × 55 mm",
      "Standard": "ASTM E23"
    },
    applications: ["Industrial metal testing", "Production quality control", "Steel foundries"],
    standardsSupported: ["ASTM E23", "IS 1757"]
  },
  {
    id: "it-fit300en",
    name: "Combined Charpy & Izod Impact Testing Machine (FIT-300EN)",
    model: "FIT-300EN",
    brand: "FMI",
    series: "FIT Series",
    category: "Impact Testing",
    categorySlug: "impact-testing",
    slug: "impact-testing-machine-fit-300en",
    image: charpyImpactTester,
    isFeatured: true,
    shortDescription: "Versatile combined Charpy and Izod impact testing machine with 300 J Charpy capacity and 170 J Izod capacity for routine QC and academic labs.",
    description: "The FIT-300EN is a dual-purpose pendulum impact testing machine designed to perform both Charpy and Izod impact tests on metallic specimens. Available in analogue dial or digital encoder configurations, it includes interchangeable strikers, anvils, and support blocks.",
    features: [
      "Performs both Charpy (300 J) and Izod (170 J) tests on one frame",
      "Interchangeable Charpy striker and Izod striker with mounting wrenches",
      "Heavy cast iron base with vibration-absorbing geometry",
      "Safety brake for rapid pendulum stopping after fracture",
      "Conforms to IS 3766, IS 1598, IS 1757, and IS 1499"
    ],
    specifications: {
      "Charpy Capacity": "300 Joules (Scale division 2 J)",
      "Izod Capacity": "170 Joules (Scale division 1 J)",
      "Striking Velocity": "5.34 m/s (Charpy) / 3.85 m/s (Izod)",
      "Specimen Size": "10 × 10 × 55 mm (Charpy) / 10 × 10 × 75 mm (Izod)",
      "Total Weight": "450 kg approx."
    },
    applications: ["Engineering colleges and technical universities", "Foundry and fabrication shops", "Commercial testing laboratories"],
    standardsSupported: ["IS 1598", "IS 1757", "IS 3766", "BS 131"],
    variants: [
      { id: "fit-300en-analog", modelName: "FIT-300EN Analogue", type: "Analogue Combined Tester", majorLoads: "300 J Charpy / 170 J Izod" },
      { id: "fit-300en-digital", modelName: "FIT-300EN Digital", type: "Digital Combined Tester", majorLoads: "300 J Charpy / 170 J Izod", resolution: "0.1 J" }
    ]
  },
  {
    id: "it-dsitm",
    name: "Double Stand Digital Impact Testing Machine (DSITM / FIT-300EN)",
    model: "DSITM / FIT-300EN",
    brand: "FMI",
    series: "Digital Impact Testing",
    category: "Impact Testing",
    categorySlug: "impact-testing",
    slug: "double-stand-digital-impact-testing-machine",
    image: charpyImpactTester,
    isFeatured: false,
    shortDescription: "Heavy double-column stand digital impact tester with digital energy display, motorized or manual pendulum release, and enhanced structural rigidity.",
    description: "The Double Stand Digital Impact Testing Machine (DSITM) features a dual-column rigid frame construction that minimizes frame compliance and energy loss during high-velocity fracture. Electronic angle sensing provides instant absorbed energy calculation.",
    features: [
      "Rigid double-stand frame construction for high stability",
      "Digital electronic panel displaying absorbed energy and impact angle",
      "Charpy and Izod testing capabilities",
      "Full enclosure safety guard with interlock switch"
    ],
    specifications: {
      "Capacity": "300 J / 400 J Charpy, 170 J Izod",
      "Display": "Microcontroller-based Digital Display",
      "Resolution": "0.1 Joules",
      "Frame": "Double Stand Structural Casting"
    },
    applications: ["High-accuracy research laboratories", "Heavy forging quality assurance", "Automotive structural safety testing"]
  },
  {
    id: "it-fmb12",
    name: "Motorised Broaching Machine (FMB-12)",
    model: "FMB-12",
    brand: "FMI",
    series: "Notch Broaching",
    category: "Impact Testing",
    categorySlug: "impact-testing",
    slug: "motorised-broaching-machine-fmb-12",
    image: charpyImpactTester,
    isFeatured: true,
    shortDescription: "Motorized notch broaching machine for cutting precise V and U notches in Charpy and Izod impact test specimens in compliance with ASTM E23.",
    description: "Sample preparation is crucial for valid impact testing. The FMB-12 Motorised Broaching Machine cuts exact 2 mm V-notches (and optional U-notches) in standard 10 × 10 mm impact specimens in under 15 seconds. Driven by a 0.5 HP electric motor with a precision multi-tooth HSS broach tool, it guarantees notch profile, root radius, and depth conformity according to ASTM E23 and ISO 148.",
    features: [
      "Motor-driven smooth broaching stroke — eliminates manual pulling effort",
      "Produces standard 2 mm V-notches conforming strictly to ASTM E23",
      "Optional U-notch broaches (2 mm and 5 mm depth) available",
      "Micro-adjustable specimen clamping fixture with position stop",
      "Cuts standard 10 × 10 mm specimens in less than 15 seconds",
      "High-speed steel (HSS) multi-tooth broach for long cutting life",
      "Compact floor-standing steel cabinet with built-in tool tray"
    ],
    specifications: {
      "Motor Power": "0.5 HP, 1440 RPM",
      "Electrical Supply": "440 V, 3-Phase, 50 Hz AC",
      "Broach Type Supplied": "2 mm V-Notch HSS Broach",
      "Optional Broaches": "2 mm U-Notch, 5 mm U-Notch",
      "Specimen Size": "10 × 10 × 55 mm",
      "Cycle Time": "10–15 seconds per specimen",
      "Dimensions": "500 × 400 × 1200 mm",
      "Weight": "100 kg approx."
    },
    applications: [
      "Charpy and Izod specimen preparation in metallurgical labs",
      "Steel rolling mills and forging testing shops",
      "Third-party material testing centers",
      "Defense and aerospace specimen fabrication"
    ],
    standardsSupported: ["ASTM E23", "BS EN ISO 148", "DIN 50115", "IS 1598", "IS 1757"],
    variants: [
      { id: "fmb-12-motorised", modelName: "FMB-12", type: "Motorised Broaching Machine", majorLoads: "Motor-driven stroke", specifications: { "Power": "0.5 HP", "Cycle": "15s" } },
      { id: "manual-broach", modelName: "Manual Broaching", type: "Handwheel Broaching Machine", majorLoads: "Manual handwheel drive", specifications: { "Operation": "Manual Handwheel", "Capacity": "10x10 mm" } }
    ],
    seo: {
      title: "Motorised Broaching Machine FMB-12 | Horizon India Technologies",
      description: "FMI FMB-12 motorized notch broaching machine for cutting standard 2mm V and U notches in Charpy impact specimens to ASTM E23."
    }
  },
  {
    id: "it-manual-broach",
    name: "Manual Broaching Machine",
    model: "Manual Broaching Machine",
    brand: "FMI",
    series: "Broaching",
    category: "Impact Testing",
    categorySlug: "impact-testing",
    slug: "manual-broaching-machine",
    image: charpyImpactTester,
    isFeatured: false,
    shortDescription: "Handwheel-operated notch broaching machine for cutting V and U notches on 10 × 10 mm impact specimens without electric power.",
    description: "Compact manual notch broaching machine operated via a smooth handwheel mechanism. Perfect for remote sites, workshops, or training laboratories preparing impact specimens.",
    features: ["Handwheel rack-and-pinion drive", "Accepts standard HSS V and U notch broaches", "Micrometric specimen clamp"],
    specifications: { "Operation": "Manual Handwheel", "Specimen Size": "10 × 10 × 55 mm", "Weight": "60 kg approx." },
    applications: ["Vocational training centers", "Small metal testing laboratories"]
  },

  // =========================================================================
  // 4. MICROSCOPES
  // =========================================================================
  {
    id: "mic-cilika-benchtop",
    name: "CILIKA Benchtop Digital Microscope",
    model: "CILIKA BTE / BTP / BTP Dual Head",
    brand: "Medprime",
    series: "CILIKA",
    category: "Microscopes",
    categorySlug: "microscopes",
    slug: "cilika-benchtop-digital-microscope",
    image: metallurgicalMicroscope,
    isFeatured: true,
    shortDescription: "Clinical-grade benchtop digital microscope with infinity optics, Köhler LED illumination, and Apple iPad digital display for pathology and diagnostics.",
    description: "The CILIKA Benchtop Digital Microscope combines high-end clinical-grade optics with modern tablet-based visualization. Featuring infinity-corrected optics, Köhler LED illumination, and an integrated 12 MP camera displayed directly on a dedicated Apple iPad (10.9-inch / 11-inch). Eliminates neck and eye strain from hours of eyepiece viewing. The BTP series includes software for image capture, micrometry, cell counting, and cloud telepathology.",
    features: [
      "Clinical-grade infinity-corrected optical system",
      "Integrated 12 MP high-resolution digital camera",
      "Dedicated Apple iPad display for ergonomic upright viewing",
      "TrueView technology providing the complete 100% circular field of view",
      "Köhler illumination system with 3W variable LED",
      "Rackless mechanical stage with ultra-smooth coaxial focus",
      "Live telepathology streaming, cloud sharing, and annotation software",
      "Dual Head configuration available for simultaneous multi-user consultation"
    ],
    specifications: {
      "Eyepiece": "10X / FN 20 (Binocular head also available)",
      "Nosepiece": "Quadruple (BTE) / Quintuple (BTP)",
      "Objectives": "Infinity Plan Achromatic 4X, 10X, 40X, 100X Oil",
      "Illumination": "3W Köhler LED with continuous intensity control",
      "Stage": "Rackless mechanical stage (180 × 150 mm)",
      "Camera": "12 MP Digital sensor with ultra-low latency",
      "Display": "Apple iPad 10.9-inch / 11-inch Retina Display"
    },
    applications: [
      "Clinical pathology, histology, and cytology labs",
      "Medical colleges and postgraduate teaching",
      "Hematology and peripheral blood smear analysis",
      "Remote telepathology consultation and second opinions"
    ],
    variants: [
      { id: "cilika-bte", modelName: "CILIKA BTE", type: "Basic Digital Benchtop", specifications: { "Nosepiece": "Quadruple", "Objectives": "Plan 4X-100X" } },
      { id: "cilika-btp", modelName: "CILIKA BTP", type: "Professional Pathology Benchtop", specifications: { "Nosepiece": "Quintuple", "Software": "Full Pathology Suite" } },
      { id: "cilika-btp-dual", modelName: "CILIKA BTP Dual Head", type: "Dual-Head Teaching & Telepathology", specifications: { "Heads": "Dual Digital Heads", "Application": "Consultation" } }
    ],
    seo: {
      title: "CILIKA Benchtop Digital Microscope | Medprime | Horizon India",
      description: "Medprime CILIKA Benchtop digital pathology microscope with infinity optics, 12 MP sensor, and iPad display. Available in BTE and BTP Dual Head."
    }
  },
  {
    id: "mic-cilika-inverted",
    name: "CILIKA Inverted Digital Microscope",
    model: "CILIKA Digi invi / BT invi",
    brand: "Medprime",
    series: "CILIKA",
    category: "Microscopes",
    categorySlug: "microscopes",
    slug: "cilika-inverted-digital-microscope",
    image: metallurgicalMicroscope,
    isFeatured: false,
    shortDescription: "Digital inverted microscope with TrueView imaging and long working distance optics for cell culture, petri dishes, and biological research.",
    description: "The CILIKA Inverted Series provides research-grade inverted optics designed for observation of live cell cultures, tissue culture flasks, and petri dishes inside laminar flow hoods or biological labs. Incorporating TrueView optics, Köhler LED illumination, and digital tablet capture.",
    features: [
      "TrueView imaging captures the complete circular field of view",
      "Infinity-corrected long working distance (LWD) optical system",
      "LWD condenser (N.A. 0.3) for culture bottles and multi-well plates",
      "Accepts petri dishes (Ø54 mm) and culture vessels",
      "Ergonomic tablet display with live video streaming and cloud backup"
    ],
    specifications: {
      "Optics": "Infinity Optical System",
      "Objectives": "Long Working Distance Plan Achromatic 4X, 10X, 20X, 40X",
      "Condenser": "LWD Condenser, N.A. 0.3, W.D. 72 mm",
      "Stage": "Mechanical stage with universal culture vessel holders",
      "Illumination": "Köhler LED 3W"
    },
    applications: ["Cell culture and live-cell imaging", "In-vitro fertilization (IVF) and biology", "Tissue engineering and virology"],
    variants: [
      { id: "digi-invi", modelName: "CILIKA Digi Invi", type: "Digital Inverted Microscope", specifications: { "Platform": "Compact Hood Design" } },
      { id: "bt-invi", modelName: "CILIKA BT Invi", type: "Benchtop Inverted Microscope", specifications: { "Platform": "Full Research Frame" } }
    ]
  },
  {
    id: "mic-cilika-stereo",
    name: "CILIKA Stereo Zoom Digital Microscope",
    model: "CILIKA Zoom Digital / Zoom Digital P",
    brand: "Medprime",
    series: "CILIKA",
    category: "Microscopes",
    categorySlug: "microscopes",
    slug: "cilika-stereo-zoom-digital-microscope",
    image: metallurgicalMicroscope,
    isFeatured: false,
    shortDescription: "High-resolution 3D digital stereo zoom microscope with 12 MP camera and iPad display for electronics, micro-assembly, and biology.",
    description: "The CILIKA Stereo Zoom delivers crisp 3D visualization with a continuous zoom ratio of up to 1:8. Equipped with top and bottom 3W LED illumination, 12 MP camera, and iPad display with live measurement and annotation tools.",
    features: [
      "Continuous optical stereo zoom with 3D depth perception",
      "Integrated 12 MP camera with iPad Retina display",
      "Upper reflected and lower transmitted 3W LED lighting",
      "Preloaded micrometry software for on-screen dimensional measurement"
    ],
    specifications: {
      "Zoom Range": "0.68X to 4.7X (Zoom Digital) / 0.8X to 6.4X (Zoom Digital P)",
      "Total Magnification": "6.8X–47X (expandable to 180X with auxiliary lenses)",
      "Working Distance": "100 mm",
      "Illumination": "Dual 3W LED (incident and transmitted)"
    },
    applications: ["PCB and electronics micro-inspection", "Precision component quality assurance", "Biological dissection and entomology"],
    variants: [
      { id: "zoom-digital", modelName: "CILIKA Zoom Digital", type: "Standard Stereo Zoom", majorLoads: "6.8X–47X" },
      { id: "zoom-digital-p", modelName: "CILIKA Zoom Digital P", type: "Professional Stereo Zoom", majorLoads: "8X–64X" }
    ]
  },
  {
    id: "mic-cilika-transform",
    name: "CILIKA Transform Upgradable Microscope",
    model: "CILIKA TF100 / TF200 / TF400",
    brand: "Medprime",
    series: "CILIKA",
    category: "Microscopes",
    categorySlug: "microscopes",
    slug: "cilika-transform-upgradable-microscope",
    image: metallurgicalMicroscope,
    isFeatured: false,
    shortDescription: "Modular binocular microscope that upgrades seamlessly to digital pathology with a smartphone or tablet module without replacing the stand.",
    description: "The CILIKA Transform is a modular microscope platform designed for medical universities and diagnostic laboratories. It starts as a robust optical binocular microscope and can be upgraded at any time to digital viewing via smartphone or tablet digital attachments.",
    features: [
      "Modular design — upgrade from binocular optical to digital in seconds",
      "Infinity-corrected optics with 3W Köhler LED illumination",
      "TrueView imaging on digital configurations",
      "Ultra-durable mechanical frame engineered for high student traffic"
    ],
    specifications: {
      "Optics": "Infinity Optical System",
      "Eyepieces": "10X / FN 20 (TF100) / 10X / FN 22 (TF200)",
      "Nosepiece": "Quadruple (TF100) / Quintuple (TF200)",
      "Illumination": "Köhler 3W LED with intensity control"
    },
    applications: ["Medical colleges", "Postgraduate training labs", "Hospital pathology"]
  },
  {
    id: "mic-micalys",
    name: "MICALYS Whole Slide Scanner (MICALYS S1 / M1 / M3)",
    model: "MICALYS S1 / M1 / M3",
    brand: "Medprime",
    series: "MICALYS",
    category: "Microscopes",
    categorySlug: "microscopes",
    slug: "micalys-whole-slide-scanner",
    image: metallurgicalMicroscope,
    isFeatured: true,
    shortDescription: "Automated whole-slide digital pathology scanner with 100X oil immersion, 11-layer Z-stacking, AI-assisted screening, and telepathology.",
    description: "MICALYS revolutionizes digital pathology with automated whole slide imaging up to 100X oil immersion. Equipped with 11-layer Z-stacking for thick cytology specimens, real-time autofocus, 1 TB onboard storage, and secure telepathology cloud sharing. Available in single-slide (S1, M1) and multi-slide (M3) configurations.",
    features: [
      "True 100X oil immersion whole slide scanning",
      "11-layer Z-stacking for cytology and bone marrow aspirates",
      "High scan speed: 15 × 15 mm area in ~60s (20X) or ~160s (40X)",
      "AI assistance module for peripheral blood smears, malaria, and filaria",
      "Low-latency remote robotic stage control (250 ms)",
      "Integrated 1D and 2D barcode scanner for automatic sample tracking"
    ],
    specifications: {
      "Resolution": "0.50 µm/px (20X), 0.25 µm/px (40X), 0.11 µm/px (100X)",
      "Z-Stacking": "11 layers programmable",
      "Slide Capacity": "1 Slide (S1/M1) / 3 Slides (M3)",
      "Storage": "1 TB local SSD (expandable to 4 TB)",
      "Dimensions": "230 × 216 × 269 mm, Weight: 7 kg"
    },
    applications: [
      "Histopathology and immunohistochemistry (IHC)",
      "Cytology, hematology, and bone marrow smears",
      "Telepathology networks and second opinion hubs",
      "Digital biobanks and AI pathology research"
    ],
    variants: [
      { id: "micalys-s1", modelName: "MICALYS S1", type: "Single Slide Diagnostic Scanner", specifications: { "Capacity": "1 Slide", "Resolution": "Up to 100X Oil" } },
      { id: "micalys-m1", modelName: "MICALYS M1", type: "Single Slide Research Scanner", specifications: { "Capacity": "1 Slide", "AI": "Full Suite" } },
      { id: "micalys-m3", modelName: "MICALYS M3", type: "Triple Slide Continuous Scanner", specifications: { "Capacity": "3 Slides", "Throughput": "Batch Scanning" } }
    ],
    seo: {
      title: "MICALYS Whole Slide Scanner | Medprime | Horizon India",
      description: "Automated digital slide scanner with 100X oil immersion, Z-stacking, and AI diagnostics. Models S1, M1, M3."
    }
  },
  {
    id: "mic-truemet-upright",
    name: "TRUEMET Metallurgical Microscope Upright (RIM-300U / RIM-500U)",
    model: "RIM-300U / RIM-500U",
    brand: "TRUEMET",
    series: "RIM Series",
    category: "Microscopes",
    categorySlug: "microscopes",
    slug: "truemet-metallurgical-microscope-upright",
    image: metallurgicalMicroscope,
    isFeatured: true,
    shortDescription: "Research-grade upright metallurgical microscope with reflected and transmitted light, infinity plan optics, and fast-lowering stage.",
    description: "The TRUEMET RIM-300U / RIM-500U upright metallurgical microscopes provide high-resolution microstructure analysis of opaque metals and transparent specimens. Featuring long-working-distance infinity plan objectives, wide-field WF10X/22 mm eyepieces, a fast-lowering mechanical stage that accommodates specimens up to 50 mm taller, and dual reflected/transmitted halogen or LED illumination.",
    features: [
      "Oversize WF10X/22 mm wide-field eyepieces",
      "Dual-transform Siedentopf trinocular head (100:0 / 80:20 light split)",
      "Fast-lowering stage mechanism adding 50 mm of vertical working space",
      "Long working distance (LWD) infinity plan achromatic objectives (5X–50X)",
      "Both reflected (episcopic) and transmitted (diascopic) illumination",
      "Built-in polarizing slider and color filter set (blue, green, yellow)"
    ],
    specifications: {
      "Viewing Head": "Siedentopf Trinocular 30° inclined, 360° rotatable",
      "Eyepieces": "WF10X/22 mm high-eyepoint",
      "Objectives": "LWD Infinity Plan 5X/0.12, 10X/0.25, 20X/0.40, 50X/0.70",
      "Stage": "Three-layer mechanical stage 200 × 150 mm (travel 77 × 52 mm)",
      "Illumination": "Reflected 12V/50W halogen; Transmitted 6V/20W halogen",
      "Condenser": "Abbe condenser N.A. 1.25 with iris diaphragm"
    },
    applications: [
      "Grain size measurement and phase structure analysis (ASTM E112)",
      "Non-metallic inclusion rating in steels (ASTM E45)",
      "Weld penetration and heat-affected zone evaluation",
      "Electronic silicon wafers, ceramics, and coatings"
    ],
    standardsSupported: ["ASTM E112", "ASTM E45", "ISO 4967", "IS 4748"],
    variants: [
      { id: "rim-300u", modelName: "RIM-300U", type: "Upright Reflected Light Microscope", specifications: { "Light": "Reflected 50W Halogen" } },
      { id: "rim-500u", modelName: "RIM-500U", type: "Upright Reflected & Transmitted Microscope", specifications: { "Light": "Dual Reflected + Transmitted" } }
    ]
  },
  {
    id: "mic-truemet-inverted",
    name: "TRUEMET Inverted Metallurgical Microscope (RIM-14 / RIM-10 / RIM-8)",
    model: "RIM-14 / RIM-10 / RIM-8",
    brand: "TRUEMET",
    series: "RIM Series",
    category: "Microscopes",
    categorySlug: "microscopes",
    slug: "truemet-inverted-metallurgical-microscope",
    image: metallurgicalMicroscope,
    isFeatured: false,
    shortDescription: "Inverted trinocular metallurgical microscope for flat-face examination of heavy, polished metal mounts, castings, and forgings.",
    description: "The TRUEMET Inverted Metallurgical Microscope series is the workhorse of industrial metallography labs. Because specimens are placed upside-down on the stage, only one flat polished surface is required regardless of overall sample height or weight. Features brightfield, darkfield, polarization, and optional differential interference contrast (DIC).",
    features: [
      "Inverted stage geometry — accommodates large, heavy specimen mounts",
      "Infinity-corrected optical system with plan achromatic objectives",
      "Trinocular port for high-resolution digital camera and grain sizing software",
      "Coaxial coarse and fine focusing with adjustable stage stop",
      "Available with polarization and DIC prism attachments"
    ],
    specifications: {
      "Viewing Head": "Trinocular 45° inclined",
      "Objectives": "Plan Achromatic 5X, 10X, 20X, 50X, 100X Dry",
      "Stage": "Mechanical stage 180 × 150 mm with drop-in specimen plates",
      "Illumination": "6V/30W halogen or high-output LED with field diaphragm"
    },
    applications: ["Metallurgical sample inspection", "Foundry iron nodularity analysis", "Automotive heat-treat QA"]
  },
  {
    id: "mic-truemet-stereo",
    name: "TRUEMET Stereo Zoom Microscope (TZM Series)",
    model: "TZM-7045T / TZM6565T / TZM7050T",
    brand: "TRUEMET",
    series: "TZM Series",
    category: "Microscopes",
    categorySlug: "microscopes",
    slug: "truemet-stereo-zoom-microscope",
    image: metallurgicalMicroscope,
    isFeatured: false,
    shortDescription: "High-performance stereo zoom microscope with 6.5X–65X zoom (extendable to 300X) and trinocular camera port for electronics and micro-inspection.",
    description: "The TRUEMET TZM Series provides crisp stereoscopic 3D observation with extraordinary depth of field. Available on track stands, boom arms, or articulating stands with ring LED illumination.",
    features: [
      "High zoom ratio from 6.5X to 65X (extendable to 300X with lenses)",
      "45° inclined trinocular head rotatable 360°",
      "High eyepoint WF10X/22 mm eyepieces suitable for glasses wearers",
      "Long 100 mm working distance for soldering and micro-manipulation"
    ],
    specifications: {
      "Zoom Ratio": "1:6.5 to 1:8 depending on model",
      "Magnification": "6.5X–65X standard (up to 300X with options)",
      "Working Distance": "100–115 mm standard",
      "Stand": "Pillar or Track stand with LED ring light"
    },
    applications: ["Surface crack and fracture analysis", "SMT electronics PCB inspection", "Tool and die edge checking"]
  },

  // =========================================================================
  // 5. MATERIAL TESTING & CIVIL LAB
  // =========================================================================
  {
    id: "cl-fhct2000",
    name: "Digital Compression Testing Machine (FHCT-2000)",
    model: "FHCT-2000",
    brand: "FMI",
    series: "Digital Compression",
    category: "Civil Lab",
    categorySlug: "civil-lab",
    slug: "digital-compression-testing-machine-fhct-2000",
    image: compressionTestingMachine,
    isFeatured: true,
    shortDescription: "Heavy-duty 2000 kN digital compression testing machine with automatic pace rate control for concrete cubes, cylinders, and building blocks.",
    description: "The FHCT-2000 Digital Compression Testing Machine is engineered to determine the compressive strength of concrete cubes, concrete cylinders, fly-ash bricks, masonry blocks, and refractory materials. Features a micro-controller digital indicator displaying instantaneous load and peak load with 0.1 kN resolution. Optional pace-rate bargraph ensures strict compliance with standard loading rates required by IS 516 and BS EN 12390-4.",
    features: [
      "High testing capacity: 2000 kN (200 tonnes force)",
      "Microcontroller-based digital load indicator with peak-load hold",
      "0.1 kN high load resolution with ±1% measurement accuracy",
      "Pace-rate indicator bar to maintain constant loading rate",
      "Precision-machined hard chrome-plated hydraulic ram and platens",
      "Upper spherical seated platen for self-aligning specimen contact",
      "Heavy steel safety guard cage protecting the operator",
      "Optional serial RS-232 / USB output for computer data logging"
    ],
    specifications: {
      "Maximum Capacity": "2000 kN",
      "Load Range": "40 kN to 2000 kN",
      "Accuracy": "±1% of indicated load",
      "Resolution": "0.1 kN",
      "Platen Size": "220 × 220 mm square (or Ø220 mm round)",
      "Piston Stroke": "50 mm",
      "Vertical Clearance": "320 mm",
      "Horizontal Clearance": "310 mm",
      "Power Supply": "415V, 3-Phase, 50 Hz, 1 HP pump motor"
    },
    applications: [
      "Ready-mix concrete (RMC) quality control labs",
      "Highway, bridge, and civil infrastructure projects",
      "Concrete cube (150 mm) and cylinder (150 × 300 mm) testing",
      "Bricks, hollow concrete blocks, and paver stones"
    ],
    standardsSupported: ["IS 516", "IS 14858", "BS EN 12390-4", "ASTM C39"],
    variants: [
      { id: "fhct-2000-std", modelName: "FHCT-2000", type: "Digital Compression Tester 2000 kN", majorLoads: "2000 kN", resolution: "0.1 kN" },
      { id: "fhct-3000", modelName: "FHCT-3000", type: "Digital Compression Tester 3000 kN", majorLoads: "3000 kN", resolution: "0.1 kN" }
    ],
    seo: {
      title: "Digital Compression Testing Machine FHCT-2000 | Horizon India",
      description: "2000 kN digital compression testing machine for concrete cubes and cylinders. Complies with IS 516 and BS EN 12390-4."
    }
  },
  {
    id: "cl-set20",
    name: "Erichsen Cupping Testing Machine (SET-20)",
    model: "SET-20",
    brand: "Fine Manufacturing Industries",
    series: "Cupping Tester",
    category: "Civil Lab",
    categorySlug: "civil-lab",
    slug: "erichsen-cupping-testing-machine-set-20",
    image: compressionTestingMachine,
    isFeatured: false,
    shortDescription: "Manual hydraulic cupping testing machine for evaluating sheet metal ductility, deep-drawing formability, and coating adhesion to IS 10175.",
    description: "The SET-20 Erichsen Cupping Testing Machine evaluates the ductility and stretch-formability of sheet metals and metal strips. By forcing a 20 mm spherical ball punch into clamped sheet material until the first crack appears, the machine determines the Erichsen Index (IE value) in millimeters. Also widely used to assess the elasticity and adhesion of paints, varnishes, and electroplated coatings under metal deformation.",
    features: [
      "Accurately evaluates sheet metal deep-drawing ductility",
      "Micrometric penetration measurement device with 0.05 mm least count",
      "Smooth manual handwheel drive (1.25 mm per turn)",
      "Standard 20 mm hardened chrome steel spherical punch",
      "Rigid clamping system accommodating sheet thickness up to 2 mm",
      "Conforms to IS 10175-1982 and ISO 20482"
    ],
    specifications: {
      "Model": "SET-20",
      "Sample Width": "70–90 mm",
      "Sample Thickness": "1.0–2.0 mm",
      "Spherical Punch Dia": "20 mm",
      "Least Count": "0.05 mm",
      "Handwheel Advance": "1.25 mm/turn",
      "Machine Weight": "50 kg approx.",
      "Standard Compliance": "IS 10175-1982 / ISO 20482"
    },
    applications: [
      "Automotive body panel press shops",
      "Sheet metal stamping and deep-drawing quality control",
      "Paint and powder-coating elasticity testing",
      "Aluminium, copper, and stainless steel strip inspection"
    ],
    standardsSupported: ["IS 10175", "ISO 20482", "DIN 50101"]
  },
  {
    id: "cl-feq25",
    name: "Jominy End Quench Test Apparatus (FEQ-25)",
    model: "FEQ-25",
    brand: "Fine Manufacturing Industries",
    series: "End Quench Tester",
    category: "Civil Lab",
    categorySlug: "civil-lab",
    slug: "jominy-end-quench-test-apparatus-feq-25",
    image: brinellHardnessTester,
    isFeatured: false,
    shortDescription: "Standardized Jominy end-quench testing apparatus for determining the hardenability of alloy steels according to IS 3848 and ASTM A255.",
    description: "The FEQ-25 End Quench Tester evaluates the hardenability of steel alloys using the standardized Jominy method. A standardized cylindrical steel specimen (25 mm dia × 100 mm long) is heated in a furnace and quickly placed on the fixture where a standardized water jet quenches only the bottom end. Hardness traverses along the quenched bar determine the steel's cooling-rate hardenability curve.",
    features: [
      "Standardized 12.5 mm water jet orifice with free water height control",
      "Quick specimen transfer fixture ensuring transfer in under 5 seconds",
      "Stainless steel water tank, pump, and splash guard housing",
      "Automatic solenoid-controlled water timer valve",
      "Complies strictly with IS 3848 and ASTM A255"
    ],
    specifications: {
      "Specimen Size": "25 mm diameter × 100 mm length",
      "Orifice Diameter": "12.5 mm",
      "Free Water Height": "65 mm above orifice",
      "Water Tank": "Heavy-gauge stainless steel with submersible pump",
      "Power Supply": "220V AC, single phase, 50 Hz",
      "Standard": "IS 3848 / ASTM A255"
    },
    applications: [
      "Alloy steel plants and special steel foundries",
      "Heat treatment process development and validation",
      "Metallurgical testing and research laboratories"
    ],
    standardsSupported: ["IS 3848", "ASTM A255", "ISO 642"]
  },

  // =========================================================================
  // 6. OTHER SPECIALIZED LAB CATEGORIES
  // =========================================================================
  {
    id: "st-01",
    name: "Universal Sand Strength Machine",
    model: "SSM-200",
    brand: "FMI",
    category: "Sand Testing",
    categorySlug: "sand-testing",
    slug: "universal-sand-strength-machine",
    image: sandStrengthMachine,
    isFeatured: false,
    shortDescription: "Multi-purpose foundry sand strength testing machine for green and dry compression, shear, and tensile mould evaluation.",
    description: "The SSM-200 tests green compression strength, dry compression strength, green shear, and tensile properties of foundry moulding sand. Essential for preventing casting defects like scabbing and mould erosion.",
    features: ["Measures green and dry compression strength", "Shear and tensile test attachments", "Direct digital and mechanical readout", "Precision specimen ejection"],
    specifications: { "Capacity": "200 kgf", "Specimen Size": "50 mm dia × 50 mm", "Accuracy": "±1%", "Power": "220V / 50Hz" },
    applications: ["Cast iron and steel foundries", "Sand preparation quality control"],
    standardsSupported: ["IS 1918"]
  },
  {
    id: "met-01",
    name: "Digital Height Gauge",
    model: "DHG-600",
    brand: "Horizon",
    category: "Metrology",
    categorySlug: "metrology",
    slug: "digital-height-gauge",
    image: digitalHeightGauge,
    isFeatured: false,
    shortDescription: "High-precision 1D digital height gauge with motorized carriage and carbide scriber for tool room and QC inspection.",
    description: "The DHG-600 provides 0.001 mm resolution height measurement, stepped depth measurement, and center-to-center distance calculation on granite surface plates.",
    features: ["Motorized measuring head with air-bearing cushion base", "Electronic probe with dynamic contact sensing", "SPC data output to PC or printer"],
    specifications: { "Measuring Range": "0–600 mm", "Resolution": "0.001 mm", "Accuracy": "±(2 + L/300) µm" },
    applications: ["Tool rooms", "Machining quality assurance", "Surface plate inspection"]
  },
  {
    id: "ndt-01",
    name: "Digital Ultrasonic Flaw Detector",
    model: "UFD-350",
    brand: "Horizon",
    category: "NDT Equipment",
    categorySlug: "ndt-equipment",
    slug: "ultrasonic-flaw-detector",
    image: ultrasonicFlawDetector,
    isFeatured: false,
    shortDescription: "Rugged portable digital ultrasonic flaw detector with high-visibility sunlight readable display and DAC/AVG sizing.",
    description: "The UFD-350 provides fast, accurate non-destructive inspection of welds, forged billets, castings, and pipeline walls. Features IP66 rugged casing and AWS D1.1 weld inspection software.",
    features: ["DAC, TCG, and DGS/AVG curve evaluation", "High resolution color display readable in full sunlight", "10-hour battery life and USB report export"],
    specifications: { "Frequency Range": "0.5–20 MHz", "Sound Velocity": "1000–15000 m/s", "Pulse Repetition": "20–1000 Hz", "Ingress Protection": "IP66" },
    applications: ["Structural weld inspection", "Boiler and pressure vessel testing", "Pipeline NDT"]
  },
  {
    id: "sp-01",
    name: "Metallographic Abrasive Cutter",
    model: "AC-100",
    brand: "Horizon",
    category: "Sample Preparation",
    categorySlug: "sample-preparation",
    slug: "abrasive-cutter",
    image: abrasiveCutter,
    isFeatured: false,
    shortDescription: "Heavy-duty wet abrasive cutting machine for sectioning metallographic samples without thermal structural damage.",
    description: "High-efficiency sectioning machine with continuous recirculating coolant flow to ensure burn-free cutting of high-hardness steels, non-ferrous alloys, and case-hardened components.",
    features: ["High flow recirculating coolant pump with tank", "Corrosion resistant T-slot table with quick cam-lock vises", "Safety interlock switch on protective hood"],
    specifications: { "Cutting Capacity": "100 mm solid bar", "Cut-off Wheel": "300 mm dia", "Motor Power": "3 HP, 2800 RPM", "Power Supply": "415V 3-Phase" },
    applications: ["Metallographic sample sectioning", "Quality control laboratories"]
  },
  {
    id: "pp-01",
    name: "Digital Profile Projector",
    model: "PP-300D",
    brand: "Horizon",
    category: "Profile Projector",
    categorySlug: "profile-projector",
    slug: "digital-profile-projector",
    image: profileProjector,
    isFeatured: false,
    shortDescription: "Floor-standing optical profile projector with digital readout (DRO) and surface illumination for precision 2D inspection.",
    description: "The PP-300D profile projector provides non-contact optical inspection of micro-turned parts, screw threads, gears, stamped components, and electronic leads. With 300 mm rotatable ground glass screen and geometric data processing.",
    features: ["300 mm rotatable protractor screen with vernier reading", "2-axis digital readout (DRO) with optical glass scales", "Halogen contour and dual fiber-optic surface illumination"],
    specifications: { "Screen Diameter": "300 mm", "Magnifications": "10X, 20X, 50X", "Stage Travel": "200 × 100 mm", "DRO Resolution": "0.001 mm" },
    applications: ["Screw thread inspection", "Watch components and gear teeth profiles", "Plastic injection moulding parts"]
  }
];

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(p => p.categorySlug === categorySlug);
}

export function getProduct(categorySlug: string, productSlug: string): Product | undefined {
  return products.find(p => p.categorySlug === categorySlug && p.slug === productSlug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}
