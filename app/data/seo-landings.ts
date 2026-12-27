export const landingSameAs = [
  "https://www.linkedin.com/in/wayphantomme",
  "https://github.com/wayphantomme",
  "https://n8n.io/creators/wayphantomme",
  "https://medium.com/@wayphantomme",
  "https://dev.to/wayphantomme",
] as const;

export const landingAreaServed = [
  { "@type": "Place", name: "Bali, Indonesia" },
  { "@type": "Country", name: "Indonesia" },
  { "@type": "Place", name: "Remote" },
  { "@type": "AdministrativeArea", name: "Global" },
] as const;

export type SeoLandingContent = {
  slug: string;
  path: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: { heading: string; body: string }[];
  highlights: { title: string; detail: string }[];
  faq: { q: string; a: string }[];
  ctaHeading: string;
  ctaBody: string;
  serviceTypes: string[];
  knowsAbout: string[];
  jobTitle: string;
};

export const aiAutomationBali: SeoLandingContent = {
  slug: "ai-automation-bali",
  path: "/ai-automation-bali",
  eyebrow: "AI Automation Consultant · Bali",
  h1: "AI Automation Bali",
  jobTitle: "AI Automation Consultant",
  intro:
    "Wayan Phantom Megaditha is an AI Automation Consultant in Bali (GMT+8). He helps founders and small teams replace repetitive weekly work with workflows in n8n, Make, and Zapier, connected to the tools they already use.",
  sections: [
    {
      heading: "Jasa Automasi AI Bali for founders",
      body: "If your team still copies leads into a CRM, turns meeting notes into tasks by hand, or rebuilds the same report every Monday, that is the work to automate. Wayan maps the process first, then builds reliable automations with AI steps on Gemini or Claude when the job needs them.",
    },
    {
      heading: "What an AI Automation Consultant in Bali actually delivers",
      body: "Projects cover lead intake and scoring into HubSpot or GoHighLevel, meeting transcripts to tasks, founder daily briefings, content engines, and RAG assistants on your documents. Ongoing work uses the Automation Care retainer for monitoring, credential updates, and a small monthly change budget.",
    },
    {
      heading: "Based in Bali, available remote",
      body: "Wayan works from Bali with full overlap for Singapore and Perth, and async with US, UK, and EU teams. Every build ships with error alerts, documentation, and a Loom walkthrough so your team can run it without him.",
    },
  ],
  highlights: [
    {
      title: "Process first",
      detail: "Map the workflow before picking n8n, Make, or Zapier.",
    },
    {
      title: "AI where it helps",
      detail: "Gemini or Claude for scoring, summaries, and grounded answers.",
    },
    {
      title: "Handover included",
      detail: "Docs, Loom walkthrough, and optional Automation Care.",
    },
  ],
  faq: [
    {
      q: "What does AI Automation Bali mean for a founder team?",
      a: "It means hiring a Bali-based consultant who designs and builds automations that remove weekly manual work: lead capture and scoring, meeting follow-up, reporting, and doc assistants, using n8n, Make, Zapier, Gemini, and Claude.",
    },
    {
      q: "Is this the same as hiring an AI Automation Consultant in Bali?",
      a: "Yes. Wayan Phantom Megaditha works as an AI Automation Consultant and Developer from Bali (GMT+8), with project builds and an Automation Care retainer for monitoring and small changes.",
    },
    {
      q: "What is jasa automasi AI Bali in practice?",
      a: "A scoped build: process map, workflow implementation on the stack you already use, testing with real or sample data, then handover with documentation and a Loom. Quotes follow a short scoping call.",
    },
    {
      q: "Which tools are in scope?",
      a: "n8n, Make, and Zapier, connected to apps such as GoHighLevel, HubSpot, Monday.com, Slack, Airtable, and Google Workspace. AI steps usually run on Gemini or Claude. MCP shows up when assistants need to use tools, not only chat.",
    },
    {
      q: "How do we start?",
      a: "Book a short scoping call on Calendly. Wayan listens to the pain, maps the process, and proposes a clear package. You can also email wayanphantomme@gmail.com.",
    },
  ],
  ctaHeading: "Ready to cut the manual work?",
  ctaBody:
    "Book a short scoping call. Map the process, then build what actually saves your week.",
  serviceTypes: [
    "AI Automation Consulting",
    "Automation Audit",
    "Lead-to-CRM Autopilot",
    "Founder Daily Briefing",
    "Content Engine",
    "AI Assistant on Your Docs",
    "Automation Care",
  ],
  knowsAbout: [
    "AI automation",
    "AI Automation Bali",
    "n8n",
    "Make",
    "Zapier",
    "Gemini",
    "Claude",
    "MCP",
  ],
};

export const aiDeveloperBali: SeoLandingContent = {
  slug: "ai-developer-bali",
  path: "/ai-developer-bali",
  eyebrow: "AI Developer · Bali",
  h1: "AI Developer Bali",
  jobTitle: "AI Developer",
  intro:
    "Wayan Phantom Megaditha is an AI Developer and AI Automation Consultant based in Bali (GMT+8). He builds automation systems and AI-assisted product surfaces for founders, with delivery experience from Megatha Tech and public work as an n8n Verified Creator.",
  sections: [
    {
      heading: "Fullstack AI Developer Bali, grounded in real delivery",
      body: "The work sits at the intersection of workflows and software: n8n, Make, and Zapier for automation, Gemini and Claude for AI steps, and Postgres when a build needs durable data. For the web side of his own product work he ships with Next.js on Vercel.",
    },
    {
      heading: "Megatha Tech and independent builds",
      body: "At Megatha Tech he handled Automation and Delivery, designing n8n workflows for lead scoring, meeting-to-task pipelines, and daily executive briefings, integrated with GoHighLevel, Monday.com, Gemini, and Slack. As an independent AI Automation Consultant and Developer he continues project builds plus Automation Care retainers.",
    },
    {
      heading: "MCP, agents, and practical AI",
      body: "Wayan speaks on building AI workflows with MCP and holds Claude MCP credentials. The focus stays practical: assistants that use tools, score leads, summarize meetings, and answer from your documents, not hype demos.",
    },
  ],
  highlights: [
    {
      title: "Automation plus AI",
      detail: "n8n, Make, Zapier with Gemini, Claude, and MCP where tools matter.",
    },
    {
      title: "Data when needed",
      detail: "Postgres-backed workflows for durable logs and screening paths.",
    },
    {
      title: "Shipped on modern web",
      detail: "Next.js and Vercel for product surfaces that sit next to the workflows.",
    },
  ],
  faq: [
    {
      q: "What does an AI Developer in Bali build with you?",
      a: "Scoped automation and AI systems: lead routing, meeting-to-task pipelines, briefings, content engines, and document assistants, plus ongoing Automation Care. The stack centers on n8n, Make, Zapier, Gemini, Claude, and the apps your team already uses.",
    },
    {
      q: "Are you a fullstack AI developer?",
      a: "Yes in the sense that builds cover workflow logic, AI steps, data stores such as Postgres when needed, and web delivery with Next.js on Vercel for product surfaces. The starting point is still your process, not a stack preference.",
    },
    {
      q: "What is Megatha Tech experience?",
      a: "Wayan worked Automation and Delivery at Megatha Tech in Bali, designing n8n workflows for lead scoring, meeting-to-task pipelines, and daily executive briefings with GoHighLevel, Monday.com, Gemini, and Slack.",
    },
    {
      q: "Do you work only in Bali?",
      a: "He is based in Bali (GMT+8) and serves Indonesia plus remote and global teams. Timezone overlap is strong with Singapore and Perth, with async collaboration for US, UK, and EU clients.",
    },
    {
      q: "How do we book?",
      a: "Use the Calendly link for a scoping call, or email wayanphantomme@gmail.com. There is no public price list; quotes follow that short call.",
    },
  ],
  ctaHeading: "Need an AI developer in Bali?",
  ctaBody:
    "Book a scoping call to map the process and decide what to build first.",
  serviceTypes: [
    "AI Development",
    "AI Automation Consulting",
    "Workflow Engineering",
    "Automation Care",
  ],
  knowsAbout: [
    "AI developer",
    "Fullstack AI",
    "n8n",
    "Make",
    "Zapier",
    "Gemini",
    "Claude",
    "MCP",
    "Next.js",
    "Vercel",
    "Postgres",
  ],
};

export const n8nConsultant: SeoLandingContent = {
  slug: "n8n-consultant",
  path: "/n8n-consultant",
  eyebrow: "n8n Verified Creator · Bali",
  h1: "n8n Consultant",
  jobTitle: "n8n Consultant",
  intro:
    "Wayan Phantom Megaditha is an n8n Consultant and n8n Developer in Bali, and an n8n Verified Creator with 8 official templates in the n8n template library. He builds production workflows for founders and keeps them healthy with Automation Care.",
  sections: [
    {
      heading: "n8n Developer Bali with public proof",
      body: "Public templates cover lead scoring into GoHighLevel with Gemini and Slack, meeting transcripts to Monday.com tasks, daily executive briefings, freight invoice checks, and device trade-in grading with Postgres. Start from the creator page, then scope a custom build for your stack.",
    },
    {
      heading: "More than templates",
      body: "Consulting starts with your process: map the path, build and test with real or sample data, add human approval where it matters, then hand over documentation and a Loom walkthrough. He also works in Make and Zapier when that is the better fit for the team.",
    },
    {
      heading: "Verified Creator, practical delivery",
      body: "As an n8n Verified Creator, Wayan publishes official templates and speaks on AI workflows with MCP in Bali. Client work stays founder-facing: clear packages after a short scoping call, then project builds or an Automation Care retainer.",
    },
  ],
  highlights: [
    {
      title: "n8n Verified Creator",
      detail: "Official creator page and 8 templates in the n8n library.",
    },
    {
      title: "Production habits",
      detail: "Error alerts, docs, Loom handover, optional retainer care.",
    },
    {
      title: "Bali base, global clients",
      detail: "GMT+8 overlap with SG and Perth, async for US, UK, and EU.",
    },
  ],
  faq: [
    {
      q: "What does an n8n consultant do for a founder team?",
      a: "Design and build n8n workflows that remove weekly manual work, connect the apps you already use, add AI steps with Gemini or Claude when useful, and hand over a system your team can run. Ongoing monitoring is available through Automation Care.",
    },
    {
      q: "Why hire an n8n developer in Bali?",
      a: "Wayan is based in Bali (GMT+8), is an n8n Verified Creator, and has 8 official public templates. You get timezone overlap with Singapore and Perth plus async delivery for US, UK, and EU teams.",
    },
    {
      q: "What does n8n Verified Creator mean here?",
      a: "It means an official n8n creator profile with public templates in the n8n template library. That is proof of published workflow quality, not a substitute for scoping your own process.",
    },
    {
      q: "Do you only use n8n?",
      a: "n8n is the primary platform, and he also ships Make and Zapier when that matches the team. AI steps usually run on Gemini or Claude. MCP comes in when an assistant needs to use the workflow tool itself.",
    },
    {
      q: "How do we engage?",
      a: "Book a call on Calendly for scoping, or email wayanphantomme@gmail.com. Packages are quoted after that conversation. Public examples live at https://n8n.io/creators/wayphantomme/.",
    },
  ],
  ctaHeading: "Need an n8n consultant?",
  ctaBody:
    "Book a short call to review your process and see whether a template path or a custom build fits.",
  serviceTypes: [
    "n8n Consulting",
    "n8n Development",
    "Workflow Automation",
    "Automation Care",
  ],
  knowsAbout: [
    "n8n",
    "n8n consultant",
    "n8n developer",
    "n8n Verified Creator",
    "Make",
    "Zapier",
    "Gemini",
    "Claude",
    "MCP",
  ],
};

export const seoLandings = [aiAutomationBali, aiDeveloperBali, n8nConsultant] as const;
