export const site = {
  name: "Wayan Phantom Megaditha",
  shortName: "Wayan Phantom",
  role: "AI Automation Specialist",
  headline: "AI Automation Developer in Bali",
  subhead:
    "I cut manual work with n8n, Make, Zapier and AI agents: lead intake, meeting follow-up, and reporting that runs on its own. Based in Bali, working remotely worldwide.",
  proofLine: "n8n Verified Creator · 8 official templates",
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
  { label: "8 official templates", detail: "n8n template library" },
  {
    label: "33 certificates · 6 badges",
    detail: "Grouped by issuer on the certificates page",
  },
  { label: "Bali GMT+8", detail: "Overlap SG / Perth · async US/EU" },
];

export const services = [
  {
    id: "audit",
    title: "Automation Audit",
    summary: "Map the busywork eating your week and leave with three clear wins.",
    includes: [
      "60–90 minute call",
      "Process map",
      "3 quick wins + hours-saved estimate",
    ],
  },
  {
    id: "lead-crm",
    title: "Lead-to-CRM Autopilot",
    summary: "New leads scored and routed into your CRM, with a Slack ping for hot ones.",
    includes: [
      "Forms or ads into your CRM",
      "AI scores each lead",
      "Slack alert + follow-up task",
    ],
  },
  {
    id: "briefing",
    title: "Founder Daily Briefing",
    summary: "A morning summary of CRM, projects, and contracts, delivered to Slack or email.",
    includes: [
      "Pull CRM, project and contract data",
      "Morning Slack or email summary",
      "Optional spreadsheet dashboard",
    ],
  },
  {
    id: "content",
    title: "Content Engine",
    summary: "Research, draft, and publish on a schedule, with your approval where it matters.",
    includes: [
      "Research, write, and publish on schedule",
      "Connected to your CMS or socials",
      "Human approval where it matters",
    ],
  },
  {
    id: "rag",
    title: "AI Assistant on Your Docs",
    summary: "A chatbot that answers from your own documents, on the web or in Slack.",
    includes: [
      "Chatbot trained on your business docs",
      "Web or Slack install",
      "Answers grounded in your data",
    ],
  },
  {
    id: "care",
    title: "Automation Care",
    summary: "Keep live workflows healthy with monitoring, fixes, and a small change budget.",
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
  "Map the process first, not the tool",
  "Build and test with real or sample data",
  "Human approval step where it matters",
  "Handover with documentation and a Loom walkthrough",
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

/** Tool logos: self-hosted Simple Icons (CC0) plus the local Monday mark */
export const toolIcons = [
  { name: "n8n", src: "/tools/n8n.svg", color: "#EA4B71" },
  { name: "Make", src: "/tools/make.svg", color: "#6D00CC" },
  { name: "Zapier", src: "/tools/zapier.svg", color: "#FF4A00" },
  { name: "OpenAI", src: "/tools/openai.svg", color: "#412991" },
  { name: "Claude", src: "/tools/anthropic.svg", color: "#D97757" },
  { name: "Gemini", src: "/tools/googlegemini.svg", color: "#8E75B2" },
  { name: "Airtable", src: "/tools/airtable.svg", color: "#18BFFF" },
  { name: "Notion", src: "/tools/notion.svg", color: "#111111" },
  { name: "Slack", src: "/tools/slack.svg", color: "#4A154B" },
  { name: "HubSpot", src: "/tools/hubspot.svg", color: "#FF7A59" },
  { name: "Monday.com", src: "/tools/monday.svg", color: "#FF3D57", colored: true },
  { name: "Google Workspace", src: "/tools/google.svg", color: "#4285F4" },
];

export type { Credential } from "./credentials";
export { credentials, certifications, badges, credentialGroups } from "./credentials";

export const shortBio =
  "Wayan Phantom Megaditha is an AI automation specialist and n8n Verified Creator based in Bali (GMT+8). He helps founders and small teams replace repetitive weekly work (lead intake, meeting follow-up, and reporting) with workflows in n8n, Make and Zapier, connected to the tools they already use.";

export const longBio = `Your team copies leads from forms into a CRM. Someone turns meeting notes into tasks by hand. Every Monday, someone builds the same report again. That's the work I automate.

I'm Wayan, an AI automation consultant in Bali. I work with founders and small teams to find the repetitive tasks that eat their week, then build workflows that handle them, using n8n, Zapier, Make and AI, connected to the tools they already use.

A recent example: a lead scoring workflow that reads every new GoHighLevel lead, uses Gemini to rate it, and pings the sales team in Slack when a hot one comes in. That workflow is one of 8 official templates in the n8n template library. I'm also an n8n Verified Creator, with templates on Zapier and Make.

How I work is simple. I start with your process, not the tool. I test with your real data. And every build comes with error alerts, documentation and a Loom walkthrough, so your team can run it without me.`;

export const experience = [
  {
    role: "AI Automation Consultant & Developer",
    company: "Self-employed",
    period: "Oct 2026 – Present",
    place: "Bali · Remote",
    bullets: [
      "8 official templates in the n8n template library (lead scoring, meeting-to-task, daily briefing, and newer WhatsApp, invoice, and trade-in workflows)",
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

export const googleReviews = {
  rating: "5.0",
  summary: "from 6 reviews on Google",
  href: "https://maps.google.com/maps?cid=9018153495469940298",
  items: [
    {
      name: "Ryan C.",
      stars: 5,
      text: "The AI teaching sessions are highly practical and directly relevant to today's needs. Instead of just focusing on theory, the material dives into prompt engineering, workflow efficiency, and real-world case studies. It's a great fit for creators, freelancers, and teams looking to level up.",
    },
    {
      name: "Anggun P.",
      stars: 5,
      note: "Translated from Indonesian by Google",
      text: "Phantom's content on AI and automation is quite interesting and provided me with many new insights. Especially the discussion on how AI can be used to help manage social media platforms like Instagram, TikTok, and YouTube. So, it's not just theory, but also provides insights into how this technology can be used to simplify daily tasks. There's a lot to learn and experiment with. Overall, the content is useful and worth following, especially for those looking to leverage AI to develop social media.",
    },
  ],
};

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
    a: "I start with a scoping call: listen to the pain, map the process, and propose a clear package. After go-live I hand over docs and a Loom, and I offer Automation Care so things stay healthy. The build is technical; the conversation stays founder-friendly.",
  },
  {
    q: "Which tools do you use?",
    a: "n8n, Make and Zapier, connected to tools you already use, including GoHighLevel, Monday, Slack, Google Workspace, Airtable and custom APIs. AI steps usually run on Gemini or Claude.",
  },
  {
    q: "Do you have public examples?",
    a: "Yes. 8 official templates are in the n8n template library. Start here: https://n8n.io/creators/wayphantomme/",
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
  googleMaps: "https://maps.google.com/maps?cid=9018153495469940298",
  googleBusiness: "https://www.google.com/search?kgmid=/g/11_2qm6b91",
  email: "mailto:wayanphantomme@gmail.com",
};

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Speaking", href: "/blog?category=speaking" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];
