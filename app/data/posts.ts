export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  updated?: string;
  tags: string[];
  /** Cover image for blog index / featured card */
  cover: string;
  /** Plain sections for SEO + GEO (clear answers AI can cite) */
  content: { heading?: string; body: string }[];
};

const cld = (path: string) =>
  `https://res.cloudinary.com/dwsapeq3m/image/upload/c_limit,w_1200,f_auto,q_auto/${path}`;

export const posts: BlogPost[] = [
  {
    slug: "lead-scoring-n8n-gohighlevel",
    title: "How AI lead scoring works with n8n and GoHighLevel",
    description:
      "A practical walkthrough of scoring new CRM leads with Gemini inside n8n, then routing hot leads to Slack and Monday.com.",
    date: "2026-11-28",
    updated: "2026-12-01",
    tags: ["n8n", "GoHighLevel", "CRM", "AI automation"],
    cover: cld("v1796043976/bb0895cb-f049-44ed-b856-944b7b971637.png"),
    content: [
      {
        body: "Founders lose deals when new leads sit unsorted in GoHighLevel. An AI lead scoring workflow reads each new lead, uses Gemini to rate fit and urgency, then pings sales in Slack when a lead is hot. Monday.com can receive a follow-up task at the same time. This is the kind of <a href='/#services'>automation service</a> that removes repetitive triage work founders do every morning.",
      },
      {
        heading: "What the workflow does",
        body: "The workflow listens for new GoHighLevel contacts via webhook or scheduled polling. When a lead arrives, n8n sends the contact's name, company, budget, timeline, and message to Gemini with a scoring prompt. Gemini returns a fit score, urgency rating, and a summary explaining why. If the score crosses your threshold, the workflow posts an alert to a designated Slack channel with the lead details and AI reasoning. At the same time, it creates a Monday.com task assigned to the right sales rep, complete with due date and context, so follow-up is owned. The public template is published in the official n8n library.",
      },
      {
        heading: "Why AI scoring beats manual triage",
        body: "Without scoring, every lead looks the same in the CRM. Sales reads each one manually, guessing which to call first. High-intent buyers wait while low-fit contacts get immediate attention because they happened to submit the form first. AI scoring evaluates every lead against the same criteria: Does the budget match your pricing? Is the project starting soon? Does the message show real intent or just curiosity? Gemini reads natural language, so it catches signals that rigid form logic misses. The result: your best leads get routed first, and your team stops wasting time on unqualified contacts.",
      },
      {
        heading: "Who it is for",
        body: "Solo founders and small sales teams who already use GoHighLevel or a similar CRM and want routing without hiring a full RevOps hire. See more <a href='/work'>examples of similar automation work</a> handling CRM routing and notifications.",
      },
      {
        heading: "How to adapt the template",
        body: "The public template uses GoHighLevel, Gemini, Slack, and Monday.com, but every piece is swappable. Replace GoHighLevel with HubSpot, Airtable, or a webhook from your own form. Swap Gemini for Claude or OpenAI if you prefer a different model. Send alerts to email or Microsoft Teams instead of Slack. Create tasks in Asana, ClickUp, or a Google Sheet instead of Monday.com. The core logic — trigger, score, route — stays the same. The scoring prompt can be tuned to your Ideal Customer Profile: adjust the criteria, add deal-breaker questions, or weight certain fields higher. Run the workflow on a small batch of past leads first to calibrate the threshold before going live.",
      },
      {
        heading: "Template",
        body: "Public n8n workflow: https://n8n.io/workflows/20866-score-and-route-gohighlevel-leads-with-gemini-slack-and-mondaycom/",
      },
    ],
  },
  {
    slug: "founder-daily-briefing-automation",
    title: "Replace your Monday morning status chase with a founder daily briefing",
    description:
      "Pull CRM, projects, and contracts into one morning Slack summary with n8n, Monday.com, GoHighLevel, PandaDoc, and Gemini.",
    date: "2026-11-25",
    updated: "2026-12-01",
    tags: ["n8n", "reporting", "Slack", "founder ops"],
    cover: cld("v1796043961/b63c0689-f582-431b-a058-c31e826a5c51.png"),
    content: [
      {
        body: "Many founders open multiple tools every morning to learn where the business stands. A <a href='/#services'>daily briefing automation</a> pulls pipeline, project, and contract data, then uses Gemini to write a short, readable summary delivered to Slack or email before the day starts — so you know what needs attention before your first meeting.",
      },
      {
        heading: "What the workflow delivers",
        body: "The briefing runs every morning at a scheduled time. n8n fetches key metrics from each connected tool: open deals and their stages from GoHighLevel, project statuses and overdue tasks from Monday.com, pending contracts and signature counts from PandaDoc. The workflow sends all that data to Gemini with a prompt asking for a concise executive summary: What needs immediate attention? What is on track? What changed overnight? Gemini writes a short summary in plain language, and n8n posts the brief to your Slack DMs or sends it via email. See this <a href='/work'>founder briefing workflow example</a> in the public portfolio.",
      },
      {
        heading: "Sources that usually matter",
        body: "Monday.com for project status, GoHighLevel for pipeline, PandaDoc for contracts. The workflow joins those signals into one readable brief instead of another dashboard nobody opens.",
      },
      {
        heading: "Why daily beats on-demand dashboards",
        body: "Dashboards require you to remember to open them, and they show you everything whether it matters today or not. A daily brief is proactive: it arrives on a schedule, highlights only what changed or needs attention, and uses natural language instead of charts and tables. The brief also creates a written record you can search later.",
      },
      {
        heading: "How to customize the prompt",
        body: "The Gemini prompt is the most important part of the workflow. A generic prompt produces boring bullet points. A specific prompt that asks for what needs attention, what is on track, and clear priorities produces a brief that feels useful. Tune the prompt to match how you think: Do you want red flags first, or wins first? Do you care about individual tasks or only high-level project health? Do you want recommendations, or just the facts? Test the workflow with real data, adjust the prompt, and lock it in once the brief consistently gives you what you need.",
      },
      {
        heading: "Template",
        body: "Public n8n workflow: https://n8n.io/workflows/21040-send-daily-executive-briefings-from-mondaycom-gohighlevel-pandadoc-with-gemini/",
      },
    ],
  },
  {
    slug: "what-an-ai-automation-specialist-does",
    title: "What an AI automation specialist actually builds for founders",
    description:
      "Clear definition of AI automation work: process mapping, n8n/Make/Zapier systems, CRM routing, reporting, and retainers — not generic chatbots.",
    date: "2026-11-20",
    updated: "2026-12-01",
    tags: ["AI automation", "services", "n8n", "Make", "Zapier"],
    cover: cld("v1796043941/44942a9c-011c-488f-ba86-af448ca668c5.png"),
    content: [
      {
        body: "An <a href='/#services'>AI automation specialist</a> helps founders remove repetitive weekly work — the kind of work that is predictable, manual, and takes the same steps every time, but still requires a human today because it involves reading, deciding, or writing something. Typical builds include lead capture and scoring into a CRM, meeting transcripts turned into tasks, daily reporting briefs pulled from multiple tools, content publishing pipelines that research and draft posts on a schedule, and ongoing care for those systems so they keep running when APIs change or credentials expire. This is different from a generic chatbot project. The goal is not to build an AI that answers questions; the goal is to automate a specific weekly process end-to-end so a founder or their team never touches it again unless something breaks.",
      },
      {
        heading: "Tools that show up most often",
        body: "The most common automation platforms are n8n, Make, and Zapier. These tools connect APIs, trigger workflows on schedules or webhooks, and handle the logic between steps — if this, then that; loop through a list; wait for approval; retry on error. AI steps usually run on Gemini, Claude, or OpenAI, called via API inside the workflow to summarize meeting notes, score a lead, draft an email reply, or extract structured data from an unstructured message. The platforms connect to the apps founders already use: GoHighLevel or HubSpot for CRM, Monday.com or Asana for project management, Slack or Microsoft Teams for notifications, Airtable or Google Sheets for lightweight databases, and Google Workspace or Microsoft 365 for documents and email. The tool is secondary to the process map. A well-mapped process can move from Zapier to n8n or Make with minimal rework; a poorly mapped process will fail on any platform.",
      },
      {
        heading: "Common builds and their structure",
        body: "Lead capture and scoring: a form or Lead Ad submits a contact, the workflow scores it with AI based on budget and urgency, then routes high-scoring leads to Slack and creates a follow-up task in Monday.com. <a href='/work'>See the public lead scoring template</a>. Meeting-to-task automation: Fireflies or another transcript tool finishes a recording, the workflow sends the transcript to Gemini with a prompt asking for action items, then creates Monday.com tasks for each item and posts a summary to Slack. Daily reporting brief: every morning, the workflow pulls CRM pipeline from GoHighLevel, project status from Monday.com, and pending contracts from PandaDoc, then uses Gemini to write a three-paragraph executive summary delivered to Slack before the founder starts the day. Content publishing pipeline: on a schedule, the workflow pulls research from an Airtable base, uses Claude to draft a LinkedIn post, saves the draft to Google Docs for approval, and posts it via API once approved. Each of these builds follows the same pattern: trigger, fetch data, process or decide with AI, write the result somewhere, notify a human if needed.",
      },
      {
        heading: "How delivery should work",
        body: "The best projects start with a process map, not a tool demo. In a 60-90 minute call, the specialist listens to the founder describe the repetitive work, asks clarifying questions about edge cases and failure modes, then draws a simple flowchart showing each step, decision point, and handoff. The tool choice comes after the map is clear. Once the process is agreed, the specialist builds the workflow in a staging environment and tests it with real or sample data — not fake data, because fake data hides the edge cases that break production. If the workflow involves spending money (like sending paid ads data to a reporting tool that triggers budget decisions) or sending messages to customers (like auto-replying to support emails), a human approval step is added so the workflow pauses and waits for a thumbs-up before taking action. When the build is done, the handover includes written documentation (what each step does, where credentials live, how to pause or restart the workflow), a Loom walkthrough showing how to change common settings, and error alerts sent to Slack or email so the team knows immediately if something breaks. The goal is that the team can run the system without the builder on every change — they should be able to tweak a Slack message or add a new contact field without opening a support ticket.",
      },
      {
        heading: "What is usually out of scope",
        body: "Meta Ads management and ad scaling strategy are media-buyer work. Lead Ads into a CRM is automation work. Microsoft Power Automate and Shopify builds from scratch are different practice areas unless they sit inside a broader automation project.",
      },
      {
        heading: "Retainers and ongoing care",
        body: "Automation systems are not set-and-forget. APIs change, credentials expire, and business processes evolve. A monthly retainer — often called Automation Care — covers monitoring, error fixes, credential updates, and a small budget for changes. Many specialists offer retainers as a separate <a href='/#services'>service package</a> after the initial build goes live.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getAllPosts() {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}
