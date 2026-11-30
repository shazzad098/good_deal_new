export interface ServiceCardData {
  path: string;
  title: string;
  description: string;
  tags: string[];
  homeImage: string;
  directoryImage: string;
  bannerImage: string;
  icon: "electrical" | "fire" | "solar" | "construction";
}

export const services: ServiceCardData[] = [
  {
    path: "/electrical-power-distribution",
    title: "Electrical & Power Distribution",
    description:
      "Comprehensive LV solutions utilizing 100% genuine components. Direct importer of MCB, MCCB, ACB, and VCB. Includes high-tech ESE lightning arresters, Surge Protection Devices (SPD), and precision earthing systems.",
    tags: ["Busbar Trunking", "MDB / SDB", "PFI Plants", "MCC & ATS", "ESE Arresters", "Grounding"],
    homeImage: "/images/electrical.jpg",
    directoryImage: "/images/site/directory-electrical.webp",
    bannerImage: "/images/site/electrical-banner.webp",
    icon: "electrical",
  },
  {
    path: "/fire-life-safety-solutions",
    title: "Fire & Life Safety Solutions",
    description:
      "UL-listed fire steel doors, intelligent detection systems, automatic sprinklers, and NFPA-compliant hydrant systems. Authorized seller of PCJ Industries fire steel doors in Bangladesh.",
    tags: ["UL-Listed Doors", "Sprinklers", "NFPA Hydrants", "Detection"],
    homeImage: "/images/fire-safety.jpg",
    directoryImage: "/images/site/directory-fire.webp",
    bannerImage: "/images/site/fire-banner.webp",
    icon: "fire",
  },

  {
    path: "/sustainable-solar-solutions",
    title: "Sustainable Solar Solutions",
    description:
      "Full EPC (Engineering, Procurement & Construction) services for industrial-grade solar power plants. Specialized Operations & Maintenance including cleaning and routine maintenance to maximize ROI.",
    tags: ["Full EPC", "Industrial Grade", "O&M Services"],
    homeImage: "/images/site/home-solar-card.webp",
    directoryImage: "/images/site/directory-solar.webp",
    bannerImage: "/images/site/solar-banner.webp",
    icon: "solar",
  },
  {
    path: "/civil-industrial-construction",
    title: "Civil & Industrial Construction",
    description:
      "Expert execution of heavy-duty factory sheds, warehouses, and specialized machinery foundations. Comprehensive project management from soil analysis and architectural planning to structural reinforcement.",
    tags: ["Factory Sheds", "Warehouses", "Foundations", "Project Mgmt"],
    homeImage: "/images/site/home-construction-card.webp",
    directoryImage: "/images/site/directory-construction.webp",
    bannerImage: "/images/site/construction-banner.webp",
    icon: "construction",
  },
];
