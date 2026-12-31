export const landingProcess = [
  "Map the process before choosing a tool",
  "Build and test with real or sample data",
  "Add a human approval step where it matters",
  "Hand over with error alerts, documentation, and a Loom walkthrough",
];

export type SeoLandingContent = {
  path: string;
  h1: string;
  keywords: string[];
  jobTitle: string;
  intro: string;
  proofLine: string;
  servicesHeading: string;
  servicesIntro: string;
  services: { icon: string; title: string; detail: string }[];
  workHeading: string;
  workSlugs: string[];
  aboutHeading: string;
  about: string[];
  stack: { label: string; items: string[] }[];
  faq: { q: string; a: string }[];
  ctaHeading: string;
  ctaBody: string;
  knowsAbout: string[];
  areasHeading?: string;
  areas?: string[];
  templateProof?: { id: string; title: string; href: string; slug: string }[];
};

export const aiAutomationBali: SeoLandingContent = {
  path: "/ai-automation-bali",
  h1: "AI Automation Bali",
  keywords: ["AI Automation Bali", "AI Automation Consultant Bali", "Jasa Automasi AI Bali"],
  jobTitle: "AI Automation Consultant",
  intro:
    "I'm Wayan Phantom Megaditha, an AI Automation Consultant in Bali. I help founders and small teams hand repetitive work to reliable workflows built with n8n, Make, Zapier, and AI.",
  proofLine: "n8n Verified Creator. 8 official templates in the n8n template library. Based in Bali (UTC+8).",
  servicesHeading: "AI automation services for founders",
  servicesIntro: "Project builds and ongoing care, quoted after a short scoping call.",
  services: [
    {
      icon: "audit",
      title: "Automation Audit",
      detail: "A 60 to 90 minute call that ends with a process map, three quick wins, and an hours-saved estimate.",
    },
    {
      icon: "lead-crm",
      title: "Lead-to-CRM Autopilot",
      detail: "New leads from forms or webhooks get an AI score, land in your CRM, and trigger a Slack alert with a follow-up task.",
    },
    {
      icon: "briefing",
      title: "Founder Daily Briefing",
      detail: "A morning Slack or email summary pulled from your CRM, project, and contract data.",
    },
    {
      icon: "content",
      title: "Content Engine",
      detail: "Research, writing, and publishing on a schedule, connected to your CMS or social channels with human approval.",
    },
    {
      icon: "rag",
      title: "AI Assistant on Your Docs",
      detail: "A RAG chatbot for the web or Slack that answers from your own business documents.",
    },
    {
      icon: "care",
      title: "Automation Care",
      detail: "A retainer for monitoring, error fixes, credential updates, and a small monthly change budget.",
    },
  ],
  workHeading: "Public automation examples",
  workSlugs: ["ai-lead-scoring-and-routing", "meeting-action-items-to-monday", "lead-capture-to-airtable-and-slack"],
  aboutHeading: "An AI Automation Consultant based in Bali",
  about: [
    "I start with your process. Your team may copy leads from forms into a CRM, turn meeting notes into tasks by hand, or rebuild the same report every Monday. Those are the jobs I automate.",
    "Before working independently, I handled automation and delivery at Megatha Tech in Bali, designing n8n workflows for lead scoring, meeting-to-task pipelines, and daily executive briefings.",
    "If you are searching for Jasa Automasi AI Bali, this is that service. I work with teams in Bali and across Indonesia, and remotely with clients worldwide, in English or Indonesian.",
  ],
  stack: [
    { label: "Automation", items: ["n8n", "Make", "Zapier"] },
    { label: "AI", items: ["Gemini", "Claude", "MCP"] },
    { label: "Apps", items: ["GoHighLevel", "Monday.com", "Slack", "Airtable", "Google Workspace"] },
  ],
  faq: [
    {
      q: "What does an AI Automation Consultant in Bali do?",
      a: "I find the repetitive tasks in your week, map how they run today, and build workflows that handle them. Common examples are lead intake and scoring, meeting follow-up, and recurring reports.",
    },
    {
      q: "Do you offer Jasa Automasi AI Bali in Indonesian?",
      a: "Yes. I work in English and Indonesian, and I am based in Bali (UTC+8).",
    },
    {
      q: "Which tools do you use for AI automation?",
      a: "n8n, Make, and Zapier, connected to the tools you already use, such as GoHighLevel, Monday.com, Slack, Airtable, Google Workspace, and custom APIs. AI steps usually run on Gemini or Claude.",
    },
    {
      q: "Can you work with teams outside Bali?",
      a: "Yes. Bali fully overlaps with Singapore and Perth, and I work async with teams in the US, UK, and EU.",
    },
    {
      q: "What happens after the automation goes live?",
      a: "Every build comes with error alerts, documentation, and a Loom walkthrough. If you want ongoing help, the Automation Care retainer covers monitoring, fixes, credential updates, and small monthly changes.",
    },
    {
      q: "How much does a project cost?",
      a: "There is no public price list. I quote after a short scoping call, once the process and the scope are clear.",
    },
  ],
  ctaHeading: "Have a task your team repeats every week?",
  ctaBody: "Book a short scoping call and tell me what it is.",
  knowsAbout: ["AI automation", "Workflow automation", "n8n", "Make", "Zapier", "Gemini", "Claude", "MCP"],
};

export const aiDeveloperBali: SeoLandingContent = {
  path: "/ai-developer-bali",
  h1: "AI Developer Bali",
  keywords: ["AI Developer Bali", "Fullstack AI Developer Bali"],
  jobTitle: "AI Developer",
  intro:
    "I'm Wayan Phantom Megaditha, an AI Developer in Bali. I build AI assistants, agents, and the web apps and workflows around them, using Gemini, Claude, MCP, Next.js, and n8n.",
  proofLine: "n8n Verified Creator. Claude MCP credentials. Based in Bali (UTC+8).",
  servicesHeading: "What I build as an AI developer",
  servicesIntro: "Scoped project builds, with ongoing care available after launch.",
  services: [
    {
      icon: "rag",
      title: "AI assistants on your data",
      detail: "RAG chatbots on your business documents, installed on the web or in Slack, with answers grounded in your own data.",
    },
    {
      icon: "lead-crm",
      title: "AI agents and MCP",
      detail: "Assistants that can use tools through MCP, such as Claude connected to an n8n instance through n8n's MCP server.",
    },
    {
      icon: "briefing",
      title: "Dashboards and internal tools",
      detail: "Small dashboards and web apps that sit on top of your workflows and data, built with Next.js and deployed on Vercel.",
    },
    {
      icon: "content",
      title: "Data and API integrations",
      detail: "Custom API connections and Neon Postgres storage for the records your AI features read and write.",
    },
    {
      icon: "audit",
      title: "AI inside your workflows",
      detail: "Gemini or Claude steps that score leads, read documents, and summarize updates, with human approval where it matters.",
    },
    {
      icon: "care",
      title: "Automation Care",
      detail: "A retainer for monitoring, error fixes, credential updates, and a small monthly change budget.",
    },
  ],
  workHeading: "AI in working systems",
  workSlugs: ["daily-founder-briefing", "ai-lead-scoring-and-routing", "meeting-action-items-to-monday"],
  aboutHeading: "Fullstack AI Developer in Bali",
  about: [
    "I work across the whole path of an AI feature: the interface in Next.js, the data in Neon Postgres, the model calls to Gemini or Claude, and the n8n workflows that connect it to the rest of your business.",
    "At Megatha Tech in Bali, I worked in automation and delivery, integrating GoHighLevel, Monday.com, Gemini, and Slack for client operations. I now take on projects independently as an AI automation consultant and developer.",
    "I studied Digital Business at ITB STIKOM Bali, where my thesis looked at how generative AI affects digital marketing content quality.",
  ],
  stack: [
    { label: "AI", items: ["Gemini", "Claude", "MCP"] },
    { label: "Web", items: ["Next.js", "Vercel", "Neon Postgres"] },
    { label: "Automation", items: ["n8n", "Make", "Zapier"] },
  ],
  faq: [
    {
      q: "What can an AI Developer in Bali build for my business?",
      a: "AI assistants that answer from your documents, agents that use your tools, dashboards on top of your data, and AI steps inside existing workflows such as lead scoring or document checks.",
    },
    {
      q: "Do you handle both frontend and backend work?",
      a: "Yes. As a fullstack AI developer I build the web interface with Next.js, store data in Neon Postgres, deploy on Vercel, and connect the AI models and automations behind it.",
    },
    {
      q: "Which AI models do you use?",
      a: "Usually Gemini or Claude. I pick the model that fits the task and test it with your real or sample data.",
    },
    {
      q: "What is MCP and when is it useful?",
      a: "MCP is the Model Context Protocol. It lets an AI assistant use a tool instead of only answering in a chat window. For example, Claude can connect to n8n through n8n's MCP server.",
    },
    {
      q: "How do you keep AI output under control?",
      a: "I ground answers in your own data, keep business decisions in clear rules where possible, and add a human approval step where it matters.",
    },
    {
      q: "How do we get started?",
      a: "Book a short scoping call. I listen to the problem, map the process, and propose a clear package with a quote.",
    },
  ],
  ctaHeading: "Planning an AI feature for your business?",
  ctaBody: "Book a short scoping call and we can work out what to build first.",
  knowsAbout: ["AI development", "Fullstack development", "Gemini", "Claude", "MCP", "Next.js", "Vercel", "Neon Postgres", "n8n"],
};

export const n8nConsultant: SeoLandingContent = {
  path: "/n8n-consultant",
  h1: "n8n Consultant",
  keywords: ["n8n Consultant", "n8n Developer Bali", "n8n Verified Creator"],
  jobTitle: "n8n Consultant",
  intro:
    "I'm Wayan Phantom Megaditha, an n8n Consultant and n8n Verified Creator in Bali. I design, build, and maintain n8n workflows that take weekly manual work off your team.",
  proofLine: "8 official templates in the n8n template library. Based in Bali (UTC+8).",
  servicesHeading: "n8n consulting and development",
  servicesIntro: "From the first process map to a workflow your team can run on its own.",
  services: [
    {
      icon: "audit",
      title: "n8n workflow planning",
      detail: "An audit call that maps your process and picks the quick wins worth automating first.",
    },
    {
      icon: "lead-crm",
      title: "Custom n8n builds",
      detail: "Workflows for lead routing, meeting follow-up, reporting, and document handling, connected to your existing apps.",
    },
    {
      icon: "rag",
      title: "AI steps in n8n",
      detail: "Gemini or Claude nodes for scoring, extraction, and summaries, plus MCP connections for AI assistants.",
    },
    {
      icon: "briefing",
      title: "API and data connections",
      detail: "Webhooks, custom APIs, and Postgres when a workflow needs to keep records between runs.",
    },
    {
      icon: "content",
      title: "Human approval flows",
      detail: "Approval steps in Slack or similar tools so important decisions still go through a person.",
    },
    {
      icon: "care",
      title: "Automation Care",
      detail: "A retainer for monitoring, error fixes, credential updates, and a small monthly change budget.",
    },
  ],
  workHeading: "Official n8n templates",
  workSlugs: ["ai-lead-scoring-and-routing", "meeting-action-items-to-monday", "daily-founder-briefing"],
  aboutHeading: "n8n Developer in Bali and n8n Verified Creator",
  about: [
    "I am an n8n Verified Creator with 8 official templates in the n8n template library. They cover lead scoring, meeting follow-up, daily briefings, invoice checks, and trade-in quotes.",
    "At Megatha Tech in Bali, I designed n8n workflows for lead scoring, meeting-to-task pipelines, and daily executive briefings. I also speak on building AI workflows with n8n and MCP.",
    "n8n is where most of my public work lives. I also publish templates for Make and Zapier, so I can recommend the platform that fits your team.",
  ],
  stack: [
    { label: "Automation", items: ["n8n", "Make", "Zapier"] },
    { label: "AI", items: ["Gemini", "Claude", "MCP"] },
    { label: "Delivery", items: ["Error alerts", "Docs", "Loom"] },
  ],
  faq: [
    {
      q: "What does an n8n consultant do?",
      a: "I help you decide which processes to automate, design the workflow, build and test it in n8n, and hand it over with documentation your team can follow.",
    },
    {
      q: "Are you an n8n Verified Creator?",
      a: "Yes. My official creator profile is at n8n.io/creators/wayphantomme, and 8 of my templates are published in the n8n template library.",
    },
    {
      q: "Can you adapt one of your public templates for my team?",
      a: "Yes. Each template is a starting point. I swap in your CRM, task tool, or AI model and tune the rules to how your team works.",
    },
    {
      q: "Do you only work with clients in Bali?",
      a: "No. I am an n8n developer based in Bali (UTC+8) and work with clients across Indonesia and remotely worldwide.",
    },
    {
      q: "What if an n8n workflow breaks after launch?",
      a: "Every build includes error alerts. With the Automation Care retainer I monitor your workflows, fix errors, update credentials, and handle small monthly changes.",
    },
    {
      q: "How is an n8n project priced?",
      a: "I quote after a short scoping call. There is no public price list.",
    },
  ],
  ctaHeading: "Need help with an n8n workflow?",
  ctaBody: "Book a short scoping call and walk me through the process.",
  knowsAbout: ["n8n", "Workflow automation", "MCP", "Gemini", "Claude", "Make", "Zapier"],
};

export const officialN8nTemplates = [
  {
    id: "20797",
    title: "Create Monday.com tasks from Fireflies transcripts with Gemini and Slack",
    href: "https://n8n.io/workflows/20797-create-mondaycom-tasks-from-fireflies-transcripts-with-gemini-and-slack/",
    slug: "meeting-action-items-to-monday",
  },
  {
    id: "20866",
    title: "Score and route GoHighLevel leads with Gemini, Slack, and Monday.com",
    href: "https://n8n.io/workflows/20866-score-and-route-gohighlevel-leads-with-gemini-slack-and-mondaycom/",
    slug: "ai-lead-scoring-and-routing",
  },
  {
    id: "21040",
    title: "Send daily executive briefings from Monday.com, GoHighLevel, PandaDoc with Gemini",
    href: "https://n8n.io/workflows/21040-send-daily-executive-briefings-from-mondaycom-gohighlevel-pandadoc-with-gemini/",
    slug: "daily-founder-briefing",
  },
  {
    id: "24534",
    title: "Monitor sales chat SLAs and escalate unanswered threads with Gemini and Postgres",
    href: "https://n8n.io/workflows/24534-monitor-whatsapp-sales-slas-and-escalate-chats-with-gemini-and-postgres/",
    slug: "whatsapp-sales-sla-monitor",
  },
  {
    id: "24752",
    title: "Verify payment receipts with Gemini and Google Sheets",
    href: "https://n8n.io/workflows/24752-verify-whatsapp-payment-receipts-with-gemini-and-google-sheets/",
    slug: "whatsapp-payment-receipt-verification",
  },
  {
    id: "24772",
    title: "Audit freight carrier invoices against rate cards with Gemini and Google Sheets",
    href: "https://n8n.io/workflows/24772-audit-freight-carrier-invoices-against-rate-cards-with-gemini-and-google-sheets/",
    slug: "freight-invoice-rate-card-audit",
  },
  {
    id: "24773",
    title: "Flag junk lead ad submissions with Gemini and Google Sheets",
    href: "https://n8n.io/workflows/24773-flag-junk-meta-lead-ad-submissions-with-gemini-google-sheets-and-whatsapp/",
    slug: "meta-lead-ads-junk-screening",
  },
  {
    id: "24952",
    title: "Grade device trade-ins and approve buyback offers with Gemini, Postgres and Slack",
    href: "https://n8n.io/workflows/24952-grade-device-trade-ins-and-approve-buyback-offers-with-gemini-postgres-and-slack/",
    slug: "device-trade-in-grading",
  },
] as const;

export const aiAutomationDeveloperBali: SeoLandingContent = {
  path: "/ai-automation-developer-bali",
  h1: "AI Automation Developer in Bali",
  keywords: [
    "AI automation developer Bali",
    "n8n developer Bali",
    "n8n expert Bali",
    "AI automation specialist Bali",
    "automation freelancer Bali",
  ],
  jobTitle: "AI Automation Developer",
  intro:
    "I'm Wayan Phantom Megaditha, an AI automation developer in Bali. I build the workflows that take weekly manual work off founders and small teams, using n8n, Make, Zapier, MCP, custom APIs, Gemini, and Claude. I also work remotely with teams worldwide.",
  proofLine:
    "n8n Verified Creator. 8 official templates in the n8n template library. Based in Bali (UTC+8).",
  servicesHeading: "What I build",
  servicesIntro:
    "Project work for founders, quoted after a short scoping call. Ongoing care is available after launch.",
  services: [
    {
      icon: "lead-crm",
      title: "Lead to CRM automation",
      detail:
        "New leads from forms or ads get an AI score, land in your CRM, and trigger a Slack alert with a follow-up task.",
    },
    {
      icon: "content",
      title: "Meeting transcripts to tasks",
      detail:
        "A finished meeting transcript becomes owned tasks, with a short summary for people who were not in the room.",
    },
    {
      icon: "briefing",
      title: "Founder daily briefings",
      detail:
        "A morning Slack or email summary pulled from your CRM, project, and contract data.",
    },
    {
      icon: "rag",
      title: "Document RAG assistants",
      detail:
        "A chatbot on the web or in Slack that answers from your own business documents.",
    },
    {
      icon: "care",
      title: "Ongoing Automation Care",
      detail:
        "Monitoring, error fixes, credential updates, and a small monthly change budget after go-live.",
    },
  ],
  workHeading: "Public n8n templates",
  workSlugs: officialN8nTemplates.map((item) => item.slug),
  aboutHeading: "Who I am",
  about: [
    "I am Wayan Phantom Megaditha, based in Bali. I work as an AI automation specialist and automation freelancer for founders who want the repetitive work in their week to run without someone copying data by hand.",
    "If you are looking for an n8n developer in Bali, or an n8n expert who can also work in Make and Zapier, I start with the process your team already runs. Then I build the workflow, test it with real or sample data, and hand it over with documentation and a Loom walkthrough.",
    "Before working independently, I handled automation and delivery at Megatha Tech in Bali, designing n8n workflows for lead scoring, meeting-to-task pipelines, and daily executive briefings.",
  ],
  stack: [
    { label: "Automation", items: ["n8n", "Make", "Zapier"] },
    { label: "AI and APIs", items: ["Gemini", "Claude", "MCP", "custom APIs"] },
  ],
  areasHeading: "Areas I serve",
  areas: ["Denpasar", "Badung", "Ubud", "Canggu", "Seminyak", "Remote worldwide"],
  templateProof: [...officialN8nTemplates],
  faq: [
    {
      q: "Who is the AI automation developer behind this site?",
      a: "Wayan Phantom Megaditha. I am based in Bali, I am an n8n Verified Creator, and I build automation for founders and small teams in Bali and remotely worldwide.",
    },
    {
      q: "Are you an n8n developer and n8n expert in Bali?",
      a: "Yes. Most of my public work is in n8n, including 8 official templates in the n8n template library. I also build in Make and Zapier when that is the better fit for the team.",
    },
    {
      q: "What does an automation freelancer in Bali usually build for a founder?",
      a: "Lead to CRM automation, meeting transcripts turned into tasks, founder daily briefings, document RAG assistants, and ongoing Automation Care after the workflow is live.",
    },
    {
      q: "Which tools do you use?",
      a: "n8n, Make, Zapier, MCP, custom APIs, Gemini, and Claude, connected to the apps the team already uses.",
    },
    {
      q: "Where do you work?",
      a: "I work with teams in Denpasar, Badung, Ubud, Canggu, and Seminyak, and remotely worldwide. Bali overlaps with Singapore and Perth, and I work async with teams in the US, UK, and EU.",
    },
    {
      q: "How do we get started?",
      a: "Book a short scoping call. I listen to the weekly task, map the process, and propose a clear package with a quote. There is no public price list.",
    },
  ],
  ctaHeading: "Have a weekly task you want off your plate?",
  ctaBody: "Book a short scoping call and tell me what the team still does by hand.",
  knowsAbout: [
    "AI automation",
    "n8n",
    "Make",
    "Zapier",
    "MCP",
    "custom APIs",
    "Gemini",
    "Claude",
    "CRM automation",
    "RAG",
  ],
};

export const seoLandings = [
  aiAutomationBali,
  aiDeveloperBali,
  n8nConsultant,
  aiAutomationDeveloperBali,
];
