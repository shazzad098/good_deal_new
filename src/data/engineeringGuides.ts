import type { InfoItem, Reference } from "../components/InformationSections";

export const references = {
  electrical: {
    label: "Schneider Electric’s Electrical Installation Guide",
    url: "https://www.se.com/ww/en/work/products/product-launch/electrical-installation-guide/",
  },
  fireDoors: {
    label: "UL Solutions guide to fire door assemblies",
    url: "https://www.ul.com/thecodeauthority/knowledge/ul-fire-rated-doors-guide",
  },
  solar: {
    label: "U.S. Department of Energy guide to PV design",
    url: "https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics",
  },
  netMetering: {
    label: "Bangladesh Power Division net metering portal",
    url: "https://nem.powerdivision.gov.bd/",
  },
  solarBackup: {
    label: "U.S. Department of Energy guide to solar and backup power",
    url: "https://www.energy.gov/cmei/systems/solar-and-resilience-basics",
  },
  commissioning: {
    label: "GSA Building Commissioning Guide",
    url: "https://www.wbdg.org/FFC/GSA/gsa_commissioning_guide_2020.pdf",
  },
};

interface EngineeringGuide {
  intro: string;
  title: string;
  items: InfoItem[];
  questions: InfoItem[];
  references: Reference[];
}

export const engineeringGuides: Record<"electrical" | "fire" | "solar" | "construction", EngineeringGuide> = {
  electrical: {
    intro: "Compare systems for routing power through a facility, distributing it to equipment, and protecting the installation from lightning and surges.",
    title: "What shapes a distribution design?",
    items: [
      { title: "Demand and future loads", text: "A load schedule helps distinguish everyday demand from peak or starting loads. Include planned machinery and spare capacity in the discussion before panel and distribution routes are fixed." },
      { title: "Space and access", text: "Equipment placement affects cable and busbar routes, ventilation, service access, and how a replacement can be installed. An accurate room layout helps uncover clashes early." },
      { title: "Protection and testing", text: "Agree which drawings, ratings and inspection records the design team will review. For replacements, record the permitted shutdown window and who is responsible for switching and acceptance." },
    ],
    questions: [
      { title: "When should we compare cable and busbar trunking?", text: "Compare both where a route serves large loads, several take-off points, or equipment that may move. Review routing space, expansion plans, installation constraints and the proposed system’s verified ratings together." },
      { title: "What helps when replacing an existing panel?", text: "Share the existing single-line diagram, panel nameplate photographs, load schedule, dimensions, and the shutdown window. Note any circuits that must remain available during the changeover." },
      { title: "What documents should be reviewed at handover?", text: "Confirm the agreed as-built drawings, circuit schedule, operating instructions, product data and relevant test records. These help the facilities team trace circuits and plan future work." },
    ],
    references: [references.electrical],
  },
  fire: {
    intro: "Explore detection, suppression, compartmentation, and the inspection and maintenance services that support them throughout a facility’s life.",
    title: "How fire protection systems work together",
    items: [
      { title: "Detect and alert", text: "Detection and alarm design begins with how the building is occupied, what hazards are present, and how occupants and staff should be alerted. Interfaces with other systems should be agreed early." },
      { title: "Limit fire spread", text: "Suppression systems and rated door assemblies protect in different ways. Confirm which areas or openings need protection and what supporting evidence the project’s fire consultant will review." },
      { title: "Plan for continued operation", text: "The handover should make it clear what was tested, where system components are located, and how the site team will record inspections, servicing and unresolved findings." },
    ],
    questions: [
      { title: "What should we share before requesting a proposal?", text: "Provide building use, floor plans, existing systems and any fire strategy or inspection report already available. The survey can then focus on the actual building and its planned changes." },
      { title: "What should a fire door submission include?", text: "Ask for the specified rating, compatible frame and hardware, the identification marking, and listing evidence for the proposed assembly. The UL guide below explains how those components relate." },
      { title: "Can the project focus on an existing system?", text: "Yes. The services listed here include inspection, commissioning and annual maintenance. Share existing drawings, equipment records and unresolved faults so the required scope can be reviewed." },
    ],
    references: [references.fireDoors, references.commissioning],
  },
  solar: {
    intro: "Compare rooftop and ground-mounted generation, energy storage, and systems used to measure or manage energy performance.",
    title: "What shapes a solar proposal?",
    items: [
      { title: "Match generation to demand", text: "Recent bills and daytime load information help distinguish the goal of offsetting consumption from supplying selected loads during an outage. Those objectives lead to different system choices." },
      { title: "Review the installation area", text: "Roof condition, usable area, shade, access and cable routing affect site suitability. For ground or floating projects, review land or water conditions alongside the grid connection." },
      { title: "Compare operating assumptions", text: "Review how production will be estimated, which monitoring is included, and what access and service arrangements will be needed once the system is operating." },
    ],
    questions: [
      { title: "Will rooftop solar keep the building powered during an outage?", text: "Typical grid-tied systems shut down when grid power is lost. Backup depends on a suitable inverter and storage configuration, together with a defined set of loads the system is designed to support." },
      { title: "Where can I check net metering eligibility in Bangladesh?", text: "Use the Power Division’s Net Energy Metering portal to find the guideline, application steps, and information for your distribution utility. Confirm the project’s connection requirements before committing to equipment." },
      { title: "What information helps compare energy estimates?", text: "Ask for the expected annual production, the assumptions for shade and system losses, and how much of the generation is expected to be used on site. Compare figures based on the same site and load assumptions." },
    ],
    references: [references.solar, references.netMetering, references.solarBackup],
  },
  construction: {
    intro: "Start with the intended use, site information and project constraints before comparing warehouse, shed or foundation options.",
    title: "From site brief to a coordinated build",
    items: [
      { title: "Confirm how the space will be used", text: "A warehouse layout depends on storage, handling and vehicle movements. A machine foundation starts with equipment data and operating loads. Document changes you expect after opening." },
      { title: "Coordinate with other trades", text: "Identify routes, clearances and openings for electrical distribution, ventilation, drainage and fire protection before drawings are released. Date and identify each drawing revision so the team compares the same information." },
      { title: "Define the handover record", text: "Agree which surveys, inspection reports, drawings and operating information the owner needs. Establish who will close outstanding items and how those decisions will be recorded." },
    ],
    questions: [
      { title: "What should be included in a warehouse brief?", text: "Share the plot and usable footprint, storage and handling approach, vehicle access, planned operating hours, and any future expansion. Drawings and photographs help explain existing boundaries and obstructions." },
      { title: "What data is needed for machinery foundations?", text: "Request equipment dimensions, operating and dynamic loads, anchor layout and other foundation requirements from the supplier. The engineer can then assess how the foundation fits the site and adjacent structure." },
      { title: "Can the works be planned around an operating facility?", text: "Identify restricted access, working hours, acceptable shutdown periods and areas that must remain open. These are essential inputs when setting construction phases and responsibilities." },
    ],
    references: [references.commissioning],
  },
};
