export type PillarId = "civil" | "supply" | "advisory";

export type ServiceIconName =
  | "road"
  | "building"
  | "erosion"
  | "medical"
  | "contracts"
  | "consultancy"
  | "empowerment";

export interface ServiceItem {
  slug: string;
  title: string;
  pillarId: PillarId;
  pillarLabel: string;
  inquiryValue: string;
  iconName: ServiceIconName;
  /** Replace image path below with real Stoneworks House project photography when available */
  image: string;
  imageAlt: string;
  imageSlotLabel: string;
  shortDescription: string;
  fullOverview: string;
  deliverables: string[];
  whoWeServe: string[];
  processSteps: { title: string; detail: string }[];
}

export interface ServicePillar {
  id: PillarId;
  label: string;
  shortLabel: string;
  description: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "civil",
    label: "Civil Engineering & Infrastructure",
    shortLabel: "Civil & Infrastructure",
    description:
      "Durable roads, institutional & commercial buildings, and engineered erosion protection built for Nigerian terrain.",
  },
  {
    id: "supply",
    label: "Supply & General Contracting",
    shortLabel: "Supply & Contracting",
    description:
      "Dependable sourcing and installation of medical equipment alongside multi-sector general contracting.",
  },
  {
    id: "advisory",
    label: "Advisory & Social Impact",
    shortLabel: "Consultancy & Empowerment",
    description:
      "Strategic project consultancy and inclusive community empowerment programs creating lasting opportunities.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "construction-of-roads",
    title: "Construction of Roads",
    pillarId: "civil",
    pillarLabel: "Civil Engineering & Infrastructure",
    inquiryValue: "construction-of-roads",
    iconName: "road",
    image: "/images/services/road-construction.jpg",
    imageAlt: "Modern asphalt road construction and concrete drainage works in Nigeria",
    imageSlotLabel: "Road Infrastructure Media Slot",
    shortDescription:
      "Urban and rural road networks, earthworks, grading, drainage systems, asphalt/concrete paving, and rehabilitation works.",
    fullOverview:
      "We deliver resilient access roads, urban arterials, and rural feeder networks engineered for Nigeria's climate and traffic loads. From clearing, sub-base stabilization, and precision grading to concrete side drains, culverts, and asphalt or rigid concrete surfacing, every stretch is built for longevity.",
    deliverables: [
      "Site clearing, earthworks, and sub-base compaction",
      "Storm-water side drains, culverts, and kerbs",
      "Hot-mix asphalt and reinforced concrete paving",
      "Road rehabilitation, patching, and surface dressing",
    ],
    whoWeServe: ["Government & MDAs", "Estate Developers", "Local Communities"],
    processSteps: [
      {
        title: "Route Survey & Geotechnical Assessment",
        detail: "Topographic mapping, soil bearing tests, and drainage alignment review.",
      },
      {
        title: "Earthworks & Drainage Structures",
        detail: "Subgrade preparation, compacted base layers, culverts, and concrete drains.",
      },
      {
        title: "Surfacing & Handover",
        detail: "Asphalt or concrete laying, road markings, quality inspection, and handover.",
      },
    ],
  },
  {
    slug: "construction-of-buildings",
    title: "Construction of Buildings",
    pillarId: "civil",
    pillarLabel: "Civil Engineering & Infrastructure",
    inquiryValue: "construction-of-buildings",
    iconName: "building",
    image: "/images/services/building-construction.jpg",
    imageAlt: "Commercial and institutional building construction site with Nigerian engineers",
    imageSlotLabel: "Building Construction Media Slot",
    shortDescription:
      "Residential, commercial, institutional, and public-sector building projects from foundation and structural works to finishing and renovation.",
    fullOverview:
      "Stoneworks House constructs functional, structurally sound buildings tailored to public institutions, commercial enterprises, and residential clients. We manage every stage—from excavation and reinforced concrete framing to MEP services, crisp interior finishes, and structural renovations.",
    deliverables: [
      "Substructure foundations and reinforced concrete superstructures",
      "Administrative offices, schools, clinics, and commercial blocks",
      "Residential developments and staff housing units",
      "Full building remodeling, waterproofing, and facility upgrades",
    ],
    whoWeServe: ["Public Institutions", "Corporate & Private Developers", "Homeowners"],
    processSteps: [
      {
        title: "Pre-Construction & BOQ Alignment",
        detail: "Architectural review, structural schedules, and material specification sign-off.",
      },
      {
        title: "Structural Shell & Services",
        detail: "Foundation, concrete frame, roofing, electrical, and plumbing rough-ins.",
      },
      {
        title: "Finishing & Commissioning",
        detail: "Plastering, glazing, protective coatings, safety checks, and key handover.",
      },
    ],
  },
  {
    slug: "erosion-control",
    title: "Erosion Control",
    pillarId: "civil",
    pillarLabel: "Civil Engineering & Infrastructure",
    inquiryValue: "erosion-control",
    iconName: "erosion",
    image: "/images/services/erosion-control.jpg",
    imageAlt: "Engineered concrete storm-water channel and stabilized slope for erosion control",
    imageSlotLabel: "Erosion Control Media Slot",
    shortDescription:
      "Flood and gully erosion mitigation, retaining walls, storm-water channeling, slope stabilization, and environmental land protection.",
    fullOverview:
      "Gully erosion and seasonal flooding threaten Nigerian communities, roadways, and property foundations. Our civil engineering team designs and constructs reinforced concrete channels, gabion retaining structures, check dams, and bio-stabilized embankments that safely redirect storm runoff and reclaim vulnerable land.",
    deliverables: [
      "Gully reclamation and embankment backfilling",
      "Reinforced concrete and gabion retaining walls",
      "Lined storm-water channels, chutes, and energy dissipators",
      "Slope protection, vegetative stabilization, and flood defense",
    ],
    whoWeServe: ["Federal & State MDAs", "Community Associations", "Industrial Sites"],
    processSteps: [
      {
        title: "Hydrological & Catchment Study",
        detail: "Peak runoff modeling and gully headcut assessment across the affected basin.",
      },
      {
        title: "Structural Stabilization",
        detail: "Excavation shaping, retaining walls, gabions, and reinforced drainage channels.",
      },
      {
        title: "Environmental Restoration",
        detail: "Slope turfing, silt traps, and post-rain structural verification.",
      },
    ],
  },
  {
    slug: "supply-of-medical-equipment",
    title: "Supply of Medical Equipment",
    pillarId: "supply",
    pillarLabel: "Supply & General Contracting",
    inquiryValue: "supply-of-medical-equipment",
    iconName: "medical",
    image: "/images/services/medical-equipment.jpg",
    imageAlt: "Modern hospital diagnostic and clinical laboratory equipment suite ready for installation",
    imageSlotLabel: "Medical Equipment Media Slot",
    shortDescription:
      "Sourcing, delivery, and installation support for reliable diagnostic, hospital, laboratory, and clinical equipment and consumables for public and private healthcare facilities.",
    fullOverview:
      "Healthcare providers depend on verified, calibrated medical technology delivered on schedule. Stoneworks House partners with hospitals, primary healthcare centers, clinics, and health ministries to source, deliver, and support installation of diagnostic imaging units, laboratory analyzers, patient monitors, theater furnishings, and clinical consumables.",
    deliverables: [
      "Diagnostic & imaging systems, patient monitors, and ECG units",
      "Clinical laboratory analyzers, centrifuges, and cold-chain storage",
      "Hospital beds, theatre tables, autoclaves, and ward equipment",
      "Quality-assured clinical consumables and installation support",
    ],
    whoWeServe: ["Public & Private Hospitals", "Health Ministries", "NGO Health Programs"],
    processSteps: [
      {
        title: "Clinical Specification & Sourcing",
        detail: "Matching technical healthcare requirements with certified manufacturers.",
      },
      {
        title: "Safe Logistics & Customs/Transit Handling",
        detail: "Shock-protected, temperature-aware delivery directly to your facility.",
      },
      {
        title: "Placement & Commissioning Support",
        detail: "Uncrating, basic setup coordination, warranty documentation, and user orientation.",
      },
    ],
  },
  {
    slug: "general-contracts",
    title: "General Contracts",
    pillarId: "supply",
    pillarLabel: "Supply & General Contracting",
    inquiryValue: "general-contracts",
    iconName: "contracts",
    image: "/images/services/general-contracting.jpg",
    imageAlt: "Procurement and logistics warehouse with neatly staged commercial supplies",
    imageSlotLabel: "General Contracting Media Slot",
    shortDescription:
      "End-to-end procurement, logistics, material supply, facility support, and multi-sector contract execution tailored to client specifications.",
    fullOverview:
      "As a registered corporate contractor since 2013, Stoneworks House executes diverse procurement, material supply, logistics, and facility support contracts with strict adherence to tender specifications, transparent pricing, and reliable delivery timelines across Nigeria.",
    deliverables: [
      "Institutional & corporate bulk procurement and supply",
      "Construction materials, office equipment, and utility supplies",
      "Facility maintenance, furnishings, and operational logistics",
      "Turnkey tender execution with documented compliance",
    ],
    whoWeServe: ["MDAs & Parastatals", "Corporate Organizations", "Private Enterprises"],
    processSteps: [
      {
        title: "Requirement & Tender Review",
        detail: "Verifying exact item specs, quantities, delivery points, and timelines.",
      },
      {
        title: "Verified Sourcing & Quality Check",
        detail: "Procuring compliant goods from vetted OEMs and wholesale distributors.",
      },
      {
        title: "Documented Delivery & Sign-Off",
        detail: "Timely dispatch, waybill verification, and structured invoice closure.",
      },
    ],
  },
  {
    slug: "consultancy",
    title: "Consultancy",
    pillarId: "advisory",
    pillarLabel: "Advisory & Social Impact",
    inquiryValue: "consultancy",
    iconName: "consultancy",
    image: "/images/services/consultancy.jpg",
    imageAlt: "Nigerian engineering and project management consultants reviewing feasibility plans",
    imageSlotLabel: "Consultancy Advisory Media Slot",
    shortDescription:
      "Project management advisory, feasibility planning, procurement strategy, infrastructure & operational consultancy for organizations and institutions.",
    fullOverview:
      "Sound decisions save capital and prevent costly delays. Our advisory practice supports public agencies, private investors, and development partners with feasibility assessments, project supervision frameworks, procurement planning, vendor evaluation, and operational execution roadmaps.",
    deliverables: [
      "Project feasibility studies and implementation roadmaps",
      "Infrastructure planning and contractor supervision advisory",
      "Procurement strategy, specification drafting, and cost optimization",
      "Operational readiness reviews for public and private initiatives",
    ],
    whoWeServe: ["Government Agencies", "Private Investors", "Development Partners"],
    processSteps: [
      {
        title: "Discovery & Stakeholder Alignment",
        detail: "Clarifying project objectives, budget constraints, and regulatory context.",
      },
      {
        title: "Technical & Operational Analysis",
        detail: "Risk mapping, schedule structuring, and vendor/material benchmarking.",
      },
      {
        title: "Actionable Advisory Report",
        detail: "Clear executive recommendations and ongoing implementation support.",
      },
    ],
  },
  {
    slug: "empowerment-programs",
    title: "Empowerment Programs",
    pillarId: "advisory",
    pillarLabel: "Advisory & Social Impact",
    inquiryValue: "empowerment-programs",
    iconName: "empowerment",
    image: "/images/services/empowerment-programs.jpg",
    imageAlt: "Community vocational and entrepreneurship training workshop in Nigeria",
    imageSlotLabel: "Empowerment Hub Media Slot",
    shortDescription:
      "Capacity-building initiatives, vocational & entrepreneurship training, community upliftment projects, and socio-economic empowerment partnerships open to everyday citizens and development partners.",
    fullOverview:
      "Growth is only meaningful when communities share in it. Stoneworks House designs, coordinates, and partners on practical empowerment programs—equipping Nigerian youth, women, artisans, and small cooperatives with marketable vocational skills, business mentorship, starter toolkits, and inclusive community upliftment.",
    deliverables: [
      "Hands-on vocational and trade skills acquisition cohorts",
      "Youth and women entrepreneurship & financial literacy workshops",
      "Starter equipment distribution and cooperative support schemes",
      "CSR & NGO-backed grassroots community upliftment execution",
    ],
    whoWeServe: ["Youth & Women", "Community Cooperatives", "NGOs & CSR Partners"],
    processSteps: [
      {
        title: "Community Needs & Cohort Design",
        detail: "Identifying practical local skills gaps and accessible participant criteria.",
      },
      {
        title: "Training Delivery & Mentorship",
        detail: "Facilitating structured workshops led by experienced practitioners.",
      },
      {
        title: "Toolkit Deployment & Follow-Up",
        detail: "Supporting graduates as they launch sustainable livelihoods or micro-enterprises.",
      },
    ],
  },
];

export interface CapabilitySpotlight {
  id: string;
  category: string;
  title: string;
  summary: string;
  serviceSlug: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export const CAPABILITY_SPOTLIGHTS: CapabilitySpotlight[] = [
  {
    id: "roads",
    category: "Civil Infrastructure",
    title: "Road Construction & Drainage Networks",
    summary:
      "Full-cycle road construction capabilities from earthworks and sub-base compaction to lined concrete drainage and durable asphalt surfacing.",
    serviceSlug: "construction-of-roads",
    image: "/images/services/road-construction.jpg",
    imageAlt: "Road paving and concrete drainage works",
    highlights: ["Earthworks & Grading", "Culverts & Side Drains", "Asphalt & Concrete Paving"],
  },
  {
    id: "buildings",
    category: "Structural Works",
    title: "Institutional & Commercial Building Works",
    summary:
      "Turnkey structural delivery for administrative complexes, healthcare clinics, educational blocks, commercial plazas, and residential developments.",
    serviceSlug: "construction-of-buildings",
    image: "/images/services/building-construction.jpg",
    imageAlt: "Commercial and institutional building works",
    highlights: ["Reinforced Concrete Frame", "MEP & Finishing", "Renovation & Upgrades"],
  },
  {
    id: "erosion",
    category: "Environmental Protection",
    title: "Flood Defense & Gully Erosion Control",
    summary:
      "Engineered storm-water channeling, gabion retaining walls, and slope stabilization protecting Nigerian communities, roads, and public assets.",
    serviceSlug: "erosion-control",
    image: "/images/services/erosion-control.jpg",
    imageAlt: "Flood defense channel and slope stabilization",
    highlights: ["Gabion Retaining Walls", "Lined Storm Channels", "Gully Reclamation"],
  },
  {
    id: "medical",
    category: "Healthcare Supply",
    title: "Medical Equipment Sourcing & Delivery",
    summary:
      "Reliable procurement and commissioning support for diagnostic monitors, clinical lab systems, ward beds, and hospital consumables.",
    serviceSlug: "supply-of-medical-equipment",
    image: "/images/services/medical-equipment.jpg",
    imageAlt: "Hospital diagnostic and lab equipment delivery",
    highlights: ["Verified OEM Sourcing", "Lab & Diagnostic Units", "Installation Support"],
  },
  {
    id: "empowerment",
    category: "Social Impact",
    title: "Community & Youth Empowerment Initiatives",
    summary:
      "Structured vocational workshops, entrepreneurship support, and NGO/CSR partnership delivery focused on everyday Nigerian citizens.",
    serviceSlug: "empowerment-programs",
    image: "/images/services/empowerment-programs.jpg",
    imageAlt: "Community vocational and entrepreneurship training",
    highlights: ["Vocational Cohorts", "Women & Youth Enterprise", "NGO & CSR Execution"],
  },
  {
    id: "contracting",
    category: "General Contracting",
    title: "Procurement, Logistics & Advisory",
    summary:
      "End-to-end commercial supply, facility support, and structured project consultancy tailored to institutional and private specifications.",
    serviceSlug: "general-contracts",
    image: "/images/services/general-contracting.jpg",
    imageAlt: "Procurement and logistics warehouse with neatly staged commercial supplies",
    highlights: ["Bulk Procurement", "Logistics Coordination", "Project Advisory"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
