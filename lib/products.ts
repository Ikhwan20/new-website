export type ProductCategory = "acoustic" | "fabrication";

export type ProductApplication =
  | "Factory / Plant"
  | "Generator / HVAC"
  | "Commercial / Office";

export interface ProductSpecRow {
  parameter: string;
  specification: string;
}

export interface OctaveBandData {
  metricLabel: string;
  hz125: string;
  hz250: string;
  hz500: string;
  hz1000: string;
  hz2000: string;
  hz4000: string;
  summaryLabel: string;
  summaryValue: string;
}

export interface CalculatorConfig {
  title: string;
  widthLabel: string;
  heightLabel: string;
  unitCoverageSqm: number;
  unitSingular: string;
  unitPlural: string;
  approxUnitWeightKg: number;
  defaultWastagePct: number;
  helperNote: string;
}

export interface ProductItem {
  slug: string;
  sku: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  applications: ProductApplication[];
  shortSummary: string;
  keySpecs: {
    label: string;
    value: string;
  }[];
  highlights: string[];
  specifications: ProductSpecRow[];
  octaveData?: OctaveBandData;
  calculator?: CalculatorConfig;
  typicalApplications: string[];
  datasheetPath: string;
  datasheetSize: string;
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: "perforated-steel-acoustic-wall-panel",
    sku: "NEW-AP-50",
    name: "Perforated Steel Acoustic Wall Panel (50mm)",
    category: "acoustic",
    categoryLabel: "Acoustic Wall Panels",
    applications: ["Factory / Plant", "Generator / HVAC", "Commercial / Office"],
    shortSummary:
      "Modular galvanized perforated steel acoustic panel with high-density mineral wool infill for industrial reverberation and noise reduction.",
    keySpecs: [
      { label: "NRC Rating", value: "[0.90] (ASTM C423)" },
      { label: "Fire Rating", value: "[BS 476 Class 0]" },
      { label: "Thickness", value: "50 mm / 75 mm / 100 mm" },
    ],
    highlights: [
      "NRC [0.90] broadband sound absorption for factory walls and M&E rooms",
      "Heavy-duty 1.0 mm electro-galvanized steel perforated face",
      "Moisture-resistant glass tissue scrim behind perforation",
      "Epoxy powder-coated finish in standard RAL industrial colours",
    ],
    specifications: [
      { parameter: "Standard Module Size", specification: "[1200 mm x 600 mm] (Custom sizes available)" },
      { parameter: "Panel Thickness", specification: "50 mm (Standard) / 75 mm / 100 mm" },
      { parameter: "Outer Casing Material", specification: "[1.0 mm Electro-Galvanized Steel]" },
      { parameter: "Perforation Pattern", specification: "[3.0 mm dia. @ 6.0 mm staggered pitch, ~23% open area]" },
      { parameter: "Acoustic Infill Core", specification: "[Rockwool / Mineral Wool 80 kg/m3]" },
      { parameter: "Noise Reduction Coefficient (NRC)", specification: "[0.90] (Tested to ASTM C423 / ISO 354)" },
      { parameter: "Fire Performance", specification: "[BS 476 Part 6 & 7 Class 0 / Non-combustible core]" },
      { parameter: "Surface Finish", specification: "[Epoxy Polyester Powder Coat (RAL 7035 / Custom)]" },
      { parameter: "Mounting System", specification: "[Z-Clip Wall Bracket / Top-Hat Channel System]" },
    ],
    octaveData: {
      metricLabel: "Absorption (αs)",
      hz125: "0.35",
      hz250: "0.72",
      hz500: "0.95",
      hz1000: "0.98",
      hz2000: "0.92",
      hz4000: "0.88",
      summaryLabel: "NRC",
      summaryValue: "0.90",
    },
    calculator: {
      title: "Wall Panel Coverage Estimator (1200 × 600 mm module)",
      widthLabel: "Wall Width (m)",
      heightLabel: "Wall Height (m)",
      unitCoverageSqm: 0.72,
      unitSingular: "panel",
      unitPlural: "panels",
      approxUnitWeightKg: 11.5,
      defaultWastagePct: 5,
      helperNote: "Based on 0.72 m² per 1200 × 600 mm panel.",
    },
    typicalApplications: [
      "Production floors and stamping/machining bays",
      "Generator, compressor, and chiller plant rooms",
      "M&E riser rooms and pump stations",
      "Clean utility corridors and industrial control rooms",
    ],
    datasheetPath: "/datasheets/NEW-AP-50-datasheet.pdf",
    datasheetSize: "PDF · Sample Spec",
    images: [
      {
        src: "/images/products/acoustic-wall-panel.jpg",
        alt: "Perforated galvanized steel acoustic wall panels mounted in a modular grid",
        caption: "Modular Perforated Galvanized Steel Acoustic Wall Panels (Powder-Coated Finish)",
      },
      {
        src: "/images/products/acoustic-wall-panel.svg",
        alt: "Perforated Steel Acoustic Wall Panel front and section schematic",
        caption: "Engineering Drawing: Perforated Face & 50mm Cross-Section",
      },
      {
        src: "/images/products/acoustic-panel-mounting.svg",
        alt: "Z-clip wall mounting assembly schematic",
        caption: "Engineering Drawing: Wall Bracket & Z-Clip Mounting Detail",
      },
    ],
  },
  {
    slug: "industrial-acoustic-weather-louvre",
    sku: "NEW-AL-150",
    name: "Industrial Acoustic Weather Louvre (150mm / 300mm)",
    category: "acoustic",
    categoryLabel: "Acoustic Louvres",
    applications: ["Generator / HVAC", "Factory / Plant"],
    shortSummary:
      "Aerodynamic acoustic intake and exhaust louvre engineered to attenuate mechanical equipment noise while maintaining airflow and weather protection.",
    keySpecs: [
      { label: "Insertion Loss", value: "[14 dB @ 1 kHz]" },
      { label: "Depth Options", value: "150 mm / 300 mm" },
      { label: "Material", value: "Galvanized / Aluminium" },
    ],
    highlights: [
      "Rain-shedding blade profile with perforated underside",
      "Suitable for generator rooms, cooling towers, and AHU intakes",
      "Integrated galvanized bird/vermin mesh screen on rear face",
      "Modular flanged frame for rapid structural opening installation",
    ],
    specifications: [
      { parameter: "Module Depth", specification: "150 mm (Single Bank) / 300 mm (Double Bank)" },
      { parameter: "Frame & Blade Material", specification: "[1.2 mm – 1.5 mm Galvanized Steel / Marine Aluminium]" },
      { parameter: "Acoustic Infill", specification: "[48–60 kg/m3 Mineral Wool wrapped in glass cloth]" },
      { parameter: "Free Area Ratio", specification: "[Approx. 35% – 40%]" },
      { parameter: "Insertion Loss (150mm)", specification: "[11–14 dB @ 500 Hz – 1 kHz]" },
      { parameter: "Pressure Drop", specification: "[< 45 Pa @ 2.0 m/s face velocity]" },
      { parameter: "Rear Screen", specification: "[12 mm x 12 mm Galvanized Bird Mesh]" },
      { parameter: "Surface Finish", specification: "[Mill Finish / Powder Coated / Marine Epoxy]" },
    ],
    octaveData: {
      metricLabel: "Insertion Loss (dB)",
      hz125: "6",
      hz250: "8",
      hz500: "12",
      hz1000: "14",
      hz2000: "15",
      hz4000: "13",
      summaryLabel: "Weighted",
      summaryValue: "14 dB",
    },
    calculator: {
      title: "Louvre Opening Area Estimator (per m² bank)",
      widthLabel: "Opening Width (m)",
      heightLabel: "Opening Height (m)",
      unitCoverageSqm: 1.0,
      unitSingular: "m² louvre bank",
      unitPlural: "m² louvre bank",
      approxUnitWeightKg: 28,
      defaultWastagePct: 0,
      helperNote: "Custom modular bank sized to structural opening dimensions.",
    },
    typicalApplications: [
      "Standby diesel generator room air intake & discharge",
      "Chiller yard and cooling tower perimeter acoustic screening",
      "Industrial ventilation fan openings",
      "Substation and transformer ventilation bays",
    ],
    datasheetPath: "/datasheets/NEW-AL-150-datasheet.pdf",
    datasheetSize: "PDF · Sample Spec",
    images: [
      {
        src: "/images/products/acoustic-weather-louvre.jpg",
        alt: "Heavy-duty galvanized steel acoustic weather louvre installed in a concrete M&E opening",
        caption: "Installed Galvanized Steel Acoustic Weather Louvre with Rear Acoustic Backing",
      },
      {
        src: "/images/products/acoustic-louvre.svg",
        alt: "Industrial Acoustic Weather Louvre blade profile diagram",
        caption: "Engineering Drawing: 150mm Acoustic Blade Profile & Rear Bird Mesh",
      },
      {
        src: "/images/products/acoustic-louvre-install.svg",
        alt: "Acoustic louvre flanged wall opening installation detail",
        caption: "Engineering Drawing: Flanged Frame Structural Opening Detail",
      },
    ],
  },
  {
    slug: "suspended-acoustic-ceiling-baffle",
    sku: "NEW-CB-50",
    name: "Suspended Acoustic Ceiling Baffle",
    category: "acoustic",
    categoryLabel: "Ceiling Baffles",
    applications: ["Factory / Plant", "Commercial / Office"],
    shortSummary:
      "Vertical suspended double-sided acoustic absorber designed for high-bay factories, warehouses, and open-ceiling halls with limited wall space.",
    keySpecs: [
      { label: "NRC Rating", value: "[0.85] (Dual-Face)" },
      { label: "Fire Rating", value: "[Class 0 / Euroclass A1 Core]" },
      { label: "Standard Size", value: "1200 x 600 x 50 mm" },
    ],
    highlights: [
      "Absorbs sound energy on both vertical faces for maximum ceiling efficiency",
      "Clear of overhead crane rails, HVAC ducts, sprinklers, and lighting",
      "Supplied with galvanized steel hanging eyelets and suspension wire kits",
      "Available in perforated metal casing or heavy-duty fabric-wrapped core",
    ],
    specifications: [
      { parameter: "Standard Baffle Size", specification: "[1200 mm x 600 mm x 50 mm]" },
      { parameter: "Outer Construction", specification: "[Perforated GI Steel Frame or Acoustic Glass Cloth]" },
      { parameter: "Acoustic Core", specification: "[High-Density Mineral Wool 60–80 kg/m3]" },
      { parameter: "Noise Reduction Coefficient (NRC)", specification: "[0.85]" },
      { parameter: "Suspension Hardware", specification: "[2x M6 Eye Bolts + Galvanized Aircraft Cable]" },
      { parameter: "Unit Weight", specification: "[Approx. 6.5 kg – 9.0 kg per baffle]" },
      { parameter: "Fire Classification", specification: "[Non-Combustible Core / BS 476 Class 0]" },
    ],
    octaveData: {
      metricLabel: "Absorption (αs)",
      hz125: "0.30",
      hz250: "0.68",
      hz500: "0.88",
      hz1000: "0.92",
      hz2000: "0.89",
      hz4000: "0.84",
      summaryLabel: "NRC",
      summaryValue: "0.85",
    },
    calculator: {
      title: "Ceiling Baffle Quantity Estimator (1200 × 600 mm baffle)",
      widthLabel: "Hall / Zone Length (m)",
      heightLabel: "Hall / Zone Width (m)",
      unitCoverageSqm: 0.72,
      unitSingular: "baffle",
      unitPlural: "baffles",
      approxUnitWeightKg: 7.5,
      defaultWastagePct: 5,
      helperNote:
        "Estimates 1:1 acoustic surface area equivalent (0.72 m² face per baffle); final row spacing depends on reverberation target.",
    },
    typicalApplications: [
      "High-bay manufacturing plants and assembly warehouses",
      "CNC machining halls and bottling/packaging lines",
      "Multi-purpose sports halls and auditoriums",
      "Open-deck M&E service floors",
    ],
    datasheetPath: "/datasheets/NEW-CB-50-datasheet.pdf",
    datasheetSize: "PDF · Sample Spec",
    images: [
      {
        src: "/images/products/ceiling-baffle.jpg",
        alt: "Rows of suspended vertical acoustic ceiling baffles in a high-bay manufacturing hall",
        caption: "Suspended Dual-Face Acoustic Ceiling Baffles in High-Bay Production Hall",
      },
      {
        src: "/images/products/ceiling-baffle.svg",
        alt: "Suspended Acoustic Ceiling Baffle isometric schematic",
        caption: "Engineering Drawing: Suspended Dual-Face Baffle & Cable Hanger Assembly",
      },
    ],
  },
  {
    slug: "custom-acoustic-generator-enclosure",
    sku: "NEW-FAB-GEN",
    name: "Custom Acoustic Generator Enclosure & Steel Housing",
    category: "fabrication",
    categoryLabel: "Industrial Fabrication",
    applications: ["Generator / HVAC", "Factory / Plant"],
    shortSummary:
      "Turnkey fabricated acoustic steel enclosure engineered to house industrial generators, compressors, blowers, and noisy production machinery.",
    keySpecs: [
      { label: "Noise Drop", value: "[25 – 30 dB(A) @ 1 m]" },
      { label: "Casing", value: "2.0 mm Mild / GI Steel" },
      { label: "Scope", value: "Custom CAD & Site Fit-Out" },
    ],
    highlights: [
      "Custom-engineered in Butterworth to fit exact machine footprint and maintenance access",
      "Includes lockable acoustic access doors, observation windows, and exhaust silencers",
      "Integrated intake/discharge acoustic louvres sized for thermal cooling",
      "Skid-mounted or modular knock-down bolted panels for tight plant rooms",
    ],
    specifications: [
      { parameter: "Target Attenuation", specification: "[25 – 30 dB(A) @ 1 m free-field / DOE compliant]" },
      { parameter: "Structural Outer Shell", specification: "[2.0 mm Mild Steel / Electro-Galvanized Steel]" },
      { parameter: "Acoustic Lining", specification: "[50 mm – 100 mm Rockwool + Perforated Liner]" },
      { parameter: "Access & Maintenance", specification: "[Heavy-duty EPDM sealed acoustic doors + hinges]" },
      { parameter: "Ventilation Integration", specification: "[Sized intake & exhaust acoustic louvres / splitters]" },
      { parameter: "Surface Protection", specification: "[Epoxy primer + Polyurethane / Powder Coat finish]" },
      { parameter: "Delivery Format", specification: "[Pre-assembled Skid or Modular Knock-Down Kit]" },
    ],
    typicalApplications: [
      "Industrial diesel generator sets (100 kVA – 2000 kVA)",
      "Rotary screw air compressors and vacuum pump skids",
      "Hydraulic power packs and high-speed stamping presses",
      "Outdoor chiller and blower noise containment",
    ],
    datasheetPath: "/datasheets/NEW-FAB-GEN-datasheet.pdf",
    datasheetSize: "PDF · Sample Spec",
    images: [
      {
        src: "/images/products/generator-enclosure.jpg",
        alt: "Custom dark slate-navy steel acoustic generator enclosure with intake louvres and skid base",
        caption: "Custom Fabricated Steel Acoustic Generator Enclosure on Structural Skid Base",
      },
      {
        src: "/images/products/generator-enclosure.svg",
        alt: "Custom Acoustic Generator Enclosure cutaway schematic",
        caption: "Engineering Drawing: Modular Acoustic Enclosure with Access Doors & Louvres",
      },
    ],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const CATEGORY_CARDS = [
  {
    id: "acoustic-panels",
    title: "Acoustic Wall Panels",
    href: "/products?category=acoustic",
    metric: "NRC up to [0.90]",
    description:
      "Perforated metal and mineral-wool wall panels engineered for factory and plant reverberation control.",
  },
  {
    id: "acoustic-louvres",
    title: "Acoustic Weather Louvres",
    href: "/products?category=acoustic",
    metric: "Insertion Loss [14 dB]",
    description:
      "Weather-resistant intake and exhaust acoustic louvres for generator rooms, chillers, and AHU openings.",
  },
  {
    id: "ceiling-baffles",
    title: "Suspended Ceiling Baffles",
    href: "/products?category=acoustic",
    metric: "Dual-Face NRC [0.85]",
    description:
      "Vertical overhead acoustic baffles designed for high-bay manufacturing floors and warehouses.",
  },
  {
    id: "industrial-fabrication",
    title: "Custom Enclosures & Fabrication",
    href: "/products?category=fabrication",
    metric: "Up to [30 dB(A)] Drop",
    description:
      "Custom steel machine enclosures, acoustic doors, duct silencers, and precision sheet metal work.",
  },
] as const;
