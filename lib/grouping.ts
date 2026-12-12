/**
 * How the catalogue is grouped on the site, following the menu of
 * matrixmachines.net: groups, then one page per machine type, with all of its variants and
 * attachments on that page. This file alone decides where a product appears; the order here is
 * the order on the site. Products are named as in content/catalogue.json.
 */
export interface Group {
  name: string;
  icon: string;
  description: string;
  pages: { name: string; products: string[] }[];
}

export const GROUPS: Group[] = [
  {
    name: "Testing Machines",
    icon: "Gauge",
    description: "Universal testing machines, Brinell, Vickers and micro Vickers hardness testers, impact testing machines and other material testing equipment.",
    pages: [
      {
        name: "Universal Testing Machines",
        products: ["AC Servo Ball Screw Universal Testing Machine", "Special-Purpose Servo Universal Testing Machine", "UTM Extensometers"],
      },
      {
        name: "Brinell Hardness Testers",
        products: [
          "Brinell Hardness Testing Machine",
          "Deep Throat Brinell Hardness Testing Machine",
          "Fully Automatic Computerized Brinell Hardness Testing Machine",
          "Computerized Brinell Hardness Testing Machine",
          "Optical Brinell Hardness Testing Machine",
          "Digital Optical Brinell Hardness Testing Machine",
          "Portable Brinell Hardness Tester",
          "BIMS Brinell Impression Measurement System",
          "Brinell Hardness Testing Accessories",
        ],
      },
      {
        name: "Vickers Hardness Testers",
        products: ["Vickers Hardness Tester", "Computerised Vickers Hardness Tester", "Special Purpose Vickers Hardness Tester"],
      },
      { name: "Micro Vickers Hardness Testers", products: ["Micro Vickers Hardness Tester"] },
      {
        name: "Impact Testing Machines",
        products: [
          "Analogue Impact Testing Machine",
          "Digital Impact Testing Machine",
          "Double Stand Digital Impact Testing Machine",
          "Charpy ASTM Impact Testing Machine",
          "Digital ASTM Charpy Impact Testing Machine",
          "Combined Impact Testing Machine",
          "Motorised Combined Impact Testing Machine",
          "Manual Broaching Machine",
          "Motorised Broaching Machine",
          "Additional Accessories for Impact Testing Machines",
        ],
      },
      { name: "Compression Testing Machines", products: ["Digital Compression Testing Machine"] },
      { name: "Torsion Testing", products: ["Digital Torsion Testing Machine"] },
      { name: "Fatigue Testing", products: ["Fatigue Testing Machine"] },
      { name: "Material Testing Equipment", products: ["Erichsen Cupping Testing Machine SET-20", "End Quench Tester FEQ-25"] },
      { name: "Coating & Paint Testing", products: ["Automatic Scratch Hardness Tester"] },
      { name: "Profile Projectors", products: ["Horizontal Profile Projector", "Vertical Profile Projector"] },
    ],
  },
  {
    name: "Metallurgical Products",
    icon: "Microscope",
    description: "Metallurgical, stereo zoom, digital video and monocular zoom microscopes, microscope accessories and magnifiers.",
    pages: [
      { name: "Metallurgical Microscopes", products: ["Inverted Metallurgical Microscope", "Metallurgical Microscope (upright)"] },
      {
        name: "Stereo Microscopes",
        products: ["Stereo Zoom Microscope", "Microscope Stands", "Microscope Eyepieces", "Auxiliary Objective Lenses"],
      },
      { name: "Digital Video Microscopes", products: ["Digital Video Microscope"] },
      { name: "Monocular Zoom Microscopes", products: ["Monocular Zoom Microscope"] },
      { name: "Illuminated Magnifiers", products: ["Magnascope Illuminated Bench Magnifier"] },
    ],
  },
  {
    name: "NDT Products",
    icon: "ScanLine",
    description: "Portable Leeb and UCI hardness testers for testing parts where they are.",
    pages: [
      {
        name: "Leeb Portable Hardness Testers",
        products: ["Portable Leeb Hardness Tester QH5 Series", "Portable Leeb + UCI Hardness Tester QH7 Series"],
      },
    ],
  },
  {
    name: "Digital Microscopes & Slide Scanners",
    icon: "MonitorSmartphone",
    description: "CILIKA digital microscopes and MICALYS whole slide scanners for digital pathology, education and telepathology.",
    pages: [
      {
        name: "Digital Microscopes",
        products: [
          "CILIKA Portable Digital Microscope",
          "CILIKA Benchtop Digital Microscope",
          "CILIKA Inverted Digital Microscope",
          "CILIKA Stereo Zoom Digital Microscope",
          "CILIKA Transform Upgradable Microscope",
        ],
      },
      { name: "Whole Slide Scanners", products: ["MICALYS Whole Slide Scanner"] },
    ],
  },
];
