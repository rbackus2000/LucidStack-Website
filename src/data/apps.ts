
export interface AppData {
  id: number;
  name: string;
  tagline: string;
  description: string;
  logo: string;
  websiteUrl: string;
  ctaLabel: string;
  /** Shown as a badge while a product is not open to customers yet. */
  status?: string;
  features: string[];
}

export const apps: AppData[] = [
  {
    id: 1,
    name: "Vallaris",
    tagline: "AI monitoring and prediction for every site",
    description:
      "A security operations platform that brings video, doors and patrols into one system. AI checks camera detections before they reach an operator, and a person makes every final call.",
    logo: "/app-logos/vallaris.svg",
    websiteUrl: "https://vallaris.ai",
    ctaLabel: "Visit Vallaris",
    status: "Waitlist open",
    features: [
      "AI screening of camera detections, so only what needs a person gets through",
      "Door activity checked against what the camera actually saw",
      "Virtual patrols on the cameras you already own",
      "Incident exports that investigators and insurers can check for themselves"
    ]
  },
  {
    id: 2,
    name: "Renderyx",
    tagline: "AI virtual staging and room design",
    description:
      "Upload a photo of any room, garage, backyard or home exterior and get a photorealistic redesign in seconds. Built for real estate agents, designers, contractors and homeowners.",
    logo: "/app-logos/renderyx.png",
    websiteUrl: "https://www.renderyx.com",
    ctaLabel: "Visit Renderyx",
    features: [
      "Five design styles: Modern, Traditional, Minimalist, Farmhouse and Industrial",
      "Empty Room mode removes furniture and clutter from a photo",
      "Shoppable designs with product links on each piece",
      "Share by link or download for client presentations"
    ]
  },
  {
    id: 3,
    name: "Backus Design Co.",
    tagline: "Architectural concrete studio",
    description:
      "An online catalog and store for a Texas studio that hand-casts sinks, furniture, tile and wall art in glass-fiber reinforced concrete.",
    logo: "/app-logos/backus-design-co.svg",
    websiteUrl: "https://www.backusdesignco.com",
    ctaLabel: "Visit Backus Design Co.",
    features: [
      "Sinks, furniture, tile, slat wall art and hard goods",
      "Standard and wood-grain concrete colors with a choice of sealer finish",
      "Custom commissions and a trade program",
      "Made in small batches, then signed and numbered"
    ]
  },
  {
    id: 4,
    name: "Suds & Surge",
    tagline: "Soft washing and pressure washing, run on our own software",
    description:
      "An exterior cleaning service for the North Dallas suburbs, powered by a field-service platform we built to take each job from first quote to final payment.",
    logo: "/app-logos/suds-and-surge.png",
    websiteUrl: "https://www.sudsandsurge.com",
    ctaLabel: "Visit Suds & Surge",
    status: "Launching soon",
    features: [
      "Instant online quotes with satellite property measurement",
      "AI receptionist that answers questions and captures leads",
      "Scheduling, dispatch and a mobile app for crews",
      "Customer portal for quotes, appointments and payments"
    ]
  }
];
