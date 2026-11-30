export const site = {
  name: "Wayan Phantom Megaditha",
  shortName: "Wayan Phantom",
  role: "AI Automation Specialist",
  headline: "AI Automation Specialist for founders.",
  subhead:
    "I cut manual work with n8n, Make, Zapier and AI agents — lead intake, meeting follow-up, and reporting that runs on its own.",
  proofLine:
    "n8n Verified Creator. Three workflows in the official n8n template library. Based in Bali (GMT+8).",
  location: "Bali, Indonesia (GMT+8)",
  ctaPrimary: {
    label: "Book a call",
    href: "https://calendly.com/wayanphantomme",
  },
  ctaSecondary: {
    label: "See the work",
    href: "/work",
  },
};

export const proofPoints = [
  { label: "n8n Verified Creator", detail: "Official creator page" },
  { label: "3 official templates", detail: "n8n template library" },
  { label: "7 Zapier + Make certificates", detail: "Academy docs — Credly badge listed separately" },
  { label: "Bali GMT+8", detail: "Overlap SG / Perth · async US/EU" },
];

export const services = [
  {
    id: "audit",
    title: "Automation Audit",
    includes: [
      "60–90 minute call",
      "Process map",
      "3 quick wins + hours-saved estimate",
    ],
  },
  {
    id: "lead-crm",
    title: "Lead-to-CRM Autopilot",
    includes: [
      "Form, webhook or Lead Ads → AI score",
      "HubSpot or GoHighLevel routing",
      "Slack alert + follow-up task",
    ],
  },
  {
    id: "briefing",
    title: "Founder Daily Briefing",
    includes: [
      "Pull CRM, project and contract data",
      "Morning Slack or email summary",
      "Optional Sheets dashboard",
    ],
  },
  {
    id: "content",
    title: "Content Engine",
    includes: [
      "Research → write → publish on a schedule",
      "Connected to CMS or social",
      "Human approval where it matters",
    ],
  },
  {
    id: "rag",
    title: "AI Assistant on Your Docs",
    includes: [
      "RAG chatbot on business documents",
      "Web or Slack install",
      "Grounded answers from your data",
    ],
  },
  {
    id: "care",
    title: "Automation Care",
    includes: [
      "Monitoring and error fixes",
      "Credential updates",
      "Small monthly change budget",
    ],
  },
];

export const outOfScope = [
  "Meta Ads management or ad scaling strategy (Lead Ads → CRM is in scope)",
  "Microsoft Power Automate",
  "Shopify builds from scratch (unless part of a broader automation project)",
];

export const howIWork = [
  "Map the process first — not the tool",
  "Build and test with real or sample data",
  "Human approval step where it matters",
  "Handover with documentation and a Loom walkthrough",
];

export const workItems = [
  {
    id: "lead-scoring",
    title: "AI Lead Scoring and Routing",
    tools: "n8n · Gemini · GoHighLevel · Slack · Monday",
    problem: "New leads sit unsorted and deals slip.",
    href: "https://n8n.io/workflows/20866-score-and-route-gohighlevel-leads-with-gemini-slack-and-mondaycom/",
  },
  {
    id: "meeting-tasks",
    title: "Meeting Action Items to Monday",
    tools: "n8n · Fireflies · Gemini · Slack",
    problem: "Action items from meetings get forgotten.",
    href: "https://n8n.io/workflows/20797-create-mondaycom-tasks-from-fireflies-transcripts-with-gemini-and-slack/",
  },
  {
    id: "daily-briefing",
    title: "Daily Founder Briefing",
    tools: "n8n · Monday · GoHighLevel · PandaDoc · Gemini",
    problem: "Founders open five tools every morning for status.",
    href: "https://n8n.io/workflows/21040-send-daily-executive-briefings-from-mondaycom-gohighlevel-pandadoc-with-gemini/",
  },
  {
    id: "make-lead",
    title: "Lead Capture to Airtable and Slack",
    tools: "Make · Airtable · Slack",
    problem: "Form leads land in different places.",
    href: "https://eu1.make.com/public/shared-scenario/FOa36sBTqRf/lead-capture-webhook-to-airtable-slac",
  },
  {
    id: "make-store",
    title: "Incoming Webhook Lead Store",
    tools: "Make · Data Store",
    problem: "Website leads get lost between tools.",
    href: "https://eu1.make.com/public/shared-scenario/ovDX5mSJibs/webhook-to-data-store-lead-capture",
  },
];

export const stack = {
  automation: ["n8n", "Make", "Zapier"],
  ai: ["Gemini", "Claude", "OpenAI"],
  crmApps: [
    "GoHighLevel",
    "HubSpot",
    "Monday.com",
    "Slack",
    "Airtable",
    "Google Workspace",
  ],
  delivery: ["Loom", "Docs", "Error alerts"],
};

/** Tool logos — jsDelivr Simple Icons (cdn.simpleicons.org 404s some brands) */
export const toolIcons = [
  { name: "n8n", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/n8n.svg", color: "#EA4B71" },
  { name: "Make", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/make.svg", color: "#6D00CC" },
  { name: "Zapier", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/zapier.svg", color: "#FF4A00" },
  { name: "OpenAI", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/openai.svg", color: "#412991" },
  { name: "Claude", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/anthropic.svg", color: "#D97757" },
  { name: "Gemini", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/googlegemini.svg", color: "#8E75B2" },
  { name: "Airtable", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/airtable.svg", color: "#18BFFF" },
  { name: "Notion", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/notion.svg", color: "#111111" },
  { name: "Slack", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/slack.svg", color: "#4A154B" },
  { name: "HubSpot", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/hubspot.svg", color: "#FF7A59" },
  { name: "Monday.com", src: "/tools/monday.svg", color: "#FF3D57", colored: true },
  { name: "Google", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/google.svg", color: "#4285F4" },
  { name: "Gmail", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/gmail.svg", color: "#EA4335" },
  { name: "Sheets", src: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/googlesheets.svg", color: "#34A853" },
];

/** Named credentials for lists / JSON-LD (images live in assets.ts) */
export const certifications = [
  {
    id: "n8n",
    name: "n8n Level 1",
    issuer: "n8n",
    kind: "certificate" as const,
    href: "https://n8n.io/creators/wayphantomme/",
  },
  {
    id: "make-cert",
    name: "Make AI Agent Builder",
    issuer: "Make Academy",
    kind: "certificate" as const,
    href: "https://www.credly.com/badges/99780a15-09db-4891-a121-ee9ff9c06a92/linked_in_profile",
  },
  {
    id: "zapier-jumpstart",
    name: "Zapier Jumpstart",
    issuer: "Zapier",
    kind: "certificate" as const,
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
  },
  {
    id: "zapier-chat",
    name: "Chat — Turn AI conversations into action",
    issuer: "Zapier",
    kind: "certificate" as const,
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
  },
  {
    id: "zapier-delegate",
    name: "Delegate — Let AI take action for you",
    issuer: "Zapier",
    kind: "certificate" as const,
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
  },
  {
    id: "zapier-automate",
    name: "Automate — Put repetitive work on autopilot",
    issuer: "Zapier",
    kind: "certificate" as const,
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
  },
  {
    id: "zapier-engineer",
    name: "Engineer — Build AI systems",
    issuer: "Zapier",
    kind: "certificate" as const,
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
  },
  {
    id: "zapier-admin",
    name: "Admin Essentials — Govern AI as an admin",
    issuer: "Zapier",
    kind: "certificate" as const,
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
  },
  {
    id: "zapier-atl",
    name: "AI Transformation Leaders",
    issuer: "Zapier",
    kind: "certificate" as const,
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
  },
];

export const badges = [
  {
    id: "make-badge",
    name: "Make AI Agent Builder",
    issuer: "Make · Credly",
    kind: "badge" as const,
    href: "https://www.credly.com/badges/99780a15-09db-4891-a121-ee9ff9c06a92/linked_in_profile",
  },
];

export const shortBio =
  "Wayan Phantom Megaditha is an AI automation specialist and n8n Verified Creator based in Bali (GMT+8). He helps founders and small teams replace repetitive weekly work — lead intake, meeting follow-up, and reporting — with workflows in n8n, Make and Zapier, connected to the tools they already use.";

export const longBio = `Your team copies leads from forms into a CRM. Someone turns meeting notes into tasks by hand. Every Monday, someone builds the same report again. That's the work I automate.

I'm Wayan, an AI automation consultant in Bali. I work with founders and small teams to find the repetitive tasks that eat their week, then build workflows that handle them, using n8n, Zapier, Make and AI, connected to the tools they already use.

A recent example: a lead scoring workflow that reads every new GoHighLevel lead, uses Gemini to rate it, and pings the sales team in Slack when a hot one comes in. That workflow, plus two others, is published in the official n8n template library. I'm also an n8n Verified Creator, with templates on Zapier and Make.

How I work is simple. I start with your process, not the tool. I test with your real data. And every build comes with error alerts, documentation and a Loom walkthrough, so your team can run it without me.`;

export const experience = [
  {
    role: "AI Automation Consultant & Developer",
    company: "Self-employed",
    period: "Oct 2026 – Present",
    place: "Bali · Remote",
    bullets: [
      "3 workflows in the official n8n template library (lead scoring, meeting-to-task, daily briefing)",
      "Published Zapier and Make templates for Google Workspace and lead capture",
      "Builds handed over with documentation and Loom walkthroughs",
    ],
  },
  {
    role: "Automation & Delivery",
    company: "Megatha Tech",
    period: "Jul 2025 – Jun 2026",
    place: "Hybrid, Bali",
    bullets: [
      "Designed n8n workflows for lead scoring, meeting-to-task pipelines, and daily executive briefings",
      "Integrated GoHighLevel, Monday.com, Gemini, and Slack for client operations",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Digital Business",
    school: "ITB STIKOM Bali",
    period: "2022 – 2026",
    notes:
      "Thesis: The Effectiveness of Generative AI in Improving Digital Marketing Content Quality (CV Pangan Mitra Bali).",
  },
];

export const faq = [
  {
    q: "Where are you based, and can you work with US or UK teams?",
    a: "Yes. I'm in Bali, Indonesia (GMT+8). That fully overlaps with Singapore and Perth, and I work async with US, UK and EU teams, with documentation and a Loom walkthrough on every build.",
  },
  {
    q: "What do you actually build?",
    a: "Workflows that remove weekly manual work: lead capture and scoring into a CRM, meeting transcripts to tasks, daily founder briefings, form and file handling, and ongoing care for those systems. When a workflow needs a small dashboard or an AI agent on top of your data, I can build that too.",
  },
  {
    q: "Do you only build workflows, or do you help with sales and support too?",
    a: "I start with a scoping call — listen to the pain, map the process, and propose a clear package. After go-live I hand over docs and a Loom, and I offer Automation Care so things stay healthy. The build is technical; the conversation stays founder-friendly.",
  },
  {
    q: "Which tools do you use?",
    a: "n8n, Make and Zapier, connected to tools you already use — including GoHighLevel, Monday, Slack, Google Workspace, Airtable and custom APIs. AI steps usually run on Gemini or Claude.",
  },
  {
    q: "Do you have public examples?",
    a: "Yes. Three workflows are in the official n8n template library. Start here: https://n8n.io/creators/wayphantomme/",
  },
  {
    q: "What is not a fit?",
    a: "I don't take on Meta Ads management or ad scaling strategy. I can automate Lead Ads into your CRM. I'm not looking for Microsoft Power Automate or a Shopify build from scratch unless that's part of a broader automation project.",
  },
];

export const links = {
  calendly: "https://calendly.com/wayanphantomme",
  linkedin: "https://www.linkedin.com/in/wayphantomme/",
  upwork: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
  n8n: "https://n8n.io/creators/wayphantomme/",
  github: "https://github.com/wayphantomme",
  instagram: "https://instagram.com/wayphantomme",
  tiktok: "https://tiktok.com/@wayphantomme",
  youtube: "https://www.youtube.com/@wayphantomme",
  email: "mailto:wayanphantomme@gmail.com",
  whatsapp: "https://wa.me/6289688072039",
};

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/work" },
  { label: "Certificates", href: "/certificates" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
