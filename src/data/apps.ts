
export interface AppData {
  id: number;
  name: string;
  description: string;
  icon: string;
  appStoreUrl: string;
  googlePlayUrl: string;
  websiteUrl?: string;
  paymentUrl?: string;
  ctaLabel?: string;
  features: string[];
}

export const apps: AppData[] = [
  {
    id: 1,
    name: "BuildTrace",
    description: "AI-powered commit logging for developers who ship fast",
    icon: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    websiteUrl: "https://buildtrace.cloud",
    ctaLabel: "Visit Site",
    features: [
      "AI-generated summaries after every commit",
      "Never lose context between coding sessions",
      "Built-in chat rooms for developer collaboration",
      "Free to start, no credit card required"
    ]
  },
  {
    id: 2,
    name: "Agent Skill Packs",
    description: "Production-ready AI agent skills for Claude Code",
    icon: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    websiteUrl: "https://skills.lucidstack.ai",
    paymentUrl: "https://buy.stripe.com/test_9B65kEdcg6Jx0nM23A3Je05",
    ctaLabel: "Get Bundle — $29",
    features: [
      "5 drop-in SKILL.md files: Sales, Content, Code Review, Support, SEO",
      "Instant setup — copy to your workspace and go",
      "Free sample included — SEO Research Agent",
      "Bundle: $29 (launch price) or $19 each"
    ]
  },
  {
    id: 3,
    name: "The OpenClaw Masterclass",
    description: "The complete guide to building AI agent systems",
    icon: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    websiteUrl: "https://masterclass.lucidstack.ai",
    paymentUrl: "https://buy.stripe.com/test_28E14o5JO0l94E20Zw3Je06",
    ctaLabel: "Get It — $39",
    features: [
      "13 chapters, 14,600+ words of practical guidance",
      "Real production case studies and code examples",
      "Covers installation, security, automation, and deployment",
      "Includes Chapter 13: Real-World Workflows"
    ]
  },
  {
    id: 4,
    name: "Agent Persona Pack",
    description: "6 pre-built AI agent personalities with deep identity files",
    icon: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    websiteUrl: "https://personas.lucidstack.ai",
    paymentUrl: "https://buy.stripe.com/test_5kQ4gAc8c1pdday7nU3Je07",
    ctaLabel: "Get It — $29",
    features: [
      "Executive Assistant, Sales Rep, Social Media, Tech Writer, Research, CS",
      "Complete SOUL.md and IDENTITY.md per persona",
      "Backstories, communication styles, behavioral frameworks",
      "Works with OpenClaw, Claude Code, and any agent system"
    ]
  },
  {
    id: 5,
    name: "Claude Code Prompt Library",
    description: "50+ battle-tested prompts organized by category",
    icon: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    websiteUrl: "https://prompts.lucidstack.ai",
    paymentUrl: "https://buy.stripe.com/test_8x2aEYc8c4Bp4E27nU3Je08",
    ctaLabel: "Get It — $15",
    features: [
      "Code generation, debugging, architecture, security, DevOps, refactoring",
      "Each prompt includes use case, instructions, and pro tips",
      "Copy-paste ready with variable placeholders",
      "Quick-start guide with top 10 prompts for beginners"
    ]
  },
  {
    id: 6,
    name: "ChatGPT Workflow Packs",
    description: "Pre-built workflow systems for ChatGPT Projects",
    icon: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    websiteUrl: "https://workflows.lucidstack.ai",
    ctaLabel: "Visit Store",
    features: [
      "Not prompts — complete operating systems",
      "7 packs, 127 files, 90K+ words",
      "Drop into ChatGPT Projects and go",
      "Covers ops, content, sales, and more"
    ]
  },
  {
    id: 7,
    name: "Agent Studio",
    description: "Build AI agents in minutes",
    icon: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    websiteUrl: "https://studio.lucidstack.ai",
    ctaLabel: "Visit Site",
    features: [
      "Professional AI agent builder",
      "Multi-provider support",
      "Embeddable widgets",
      "SKILL.md export"
    ]
  }
];
