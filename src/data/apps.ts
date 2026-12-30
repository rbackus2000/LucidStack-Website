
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
  /** What the AI inside the system does. */
  ai: string;
  features: string[];
}

export const apps: AppData[] = [
  {
    id: 1,
    name: "Vallaris",
    tagline: "AI monitoring and prediction for every site",
    description:
      "Our own security platform for organizations that run their own cameras. It brings video, doors and patrols into one system, and a person makes every final call.",
    logo: "/app-logos/vallaris.svg",
    websiteUrl: "https://vallaris.ai",
    ctaLabel: "Visit Vallaris",
    status: "Waitlist open",
    ai: "Reviews every alarm, writes up what happened and proposes the next step.",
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
      "Our own design tool for real estate agents, designers, contractors and homeowners. Upload a photo of a room, garage, backyard or home exterior and get a redesign in seconds.",
    logo: "/app-logos/renderyx.png",
    websiteUrl: "https://www.renderyx.com",
    ctaLabel: "Visit Renderyx",
    ai: "Studies the photo and creates a photorealistic version of the same space.",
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
    tagline: "Our concrete studio, run on our own software",
    description:
      "Our own Texas studio, which hand-casts concrete sinks, furniture, tile and wall art. We built the operations system behind it, from product design to delivery.",
    logo: "/app-logos/backus-design-co.svg",
    websiteUrl: "https://www.backusdesignco.com",
    ctaLabel: "Visit Backus Design Co.",
    ai: "An assistant helps design new pieces, pictures concepts, and drafts market reports and campaigns.",
    features: [
      "One product record drives design, build steps and quality checks",
      "Material, batch and cost calculations for each piece",
      "Quotes with e-signature, invoices, orders and shipping",
      "Online store and trade program connected to the same system"
    ]
  },
  {
    id: 4,
    name: "Suds & Surge",
    tagline: "Our exterior cleaning business, run on our own software",
    description:
      "Our own soft washing and pressure washing company for the North Dallas suburbs. We built the field-service system that takes each job from first quote to final payment.",
    logo: "/app-logos/suds-and-surge.png",
    websiteUrl: "https://www.sudsandsurge.com",
    ctaLabel: "Visit Suds & Surge",
    status: "Launching soon",
    ai: "Answers customer texts, captures leads, suggests replies and drafts campaigns.",
    features: [
      "Instant online quotes with satellite property measurement",
      "Jobs, invoices and purchasing in one dashboard",
      "Scheduling, dispatch and a mobile app for crews",
      "Customer portal for quotes, appointments and payments"
    ]
  }
];
