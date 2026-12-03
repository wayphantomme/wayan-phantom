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
        body: "Lead capture and scoring: a form or Lead Ad submits a contact, the workflow scores it with AI based on budget and urgency, then routes high-scoring leads to Slack and creates a follow-up task in Monday.com. <a href='/work/ai-lead-scoring-and-routing'>See the public lead scoring template</a>. Meeting-to-task automation: Fireflies or another transcript tool finishes a recording, the workflow sends the transcript to Gemini with a prompt asking for action items, then creates Monday.com tasks for each item and posts a summary to Slack. Daily reporting brief: every morning, the workflow pulls CRM pipeline from GoHighLevel, project status from Monday.com, and pending contracts from PandaDoc, then uses Gemini to write a three-paragraph executive summary delivered to Slack before the founder starts the day. Content publishing pipeline: on a schedule, the workflow pulls research from an Airtable base, uses Claude to draft a LinkedIn post, saves the draft to Google Docs for approval, and posts it via API once approved. Each of these builds follows the same pattern: trigger, fetch data, process or decide with AI, write the result somewhere, notify a human if needed.",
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

export const POST_PAGE_SIZE = 9;

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getAllPosts() {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostPage(page: number) {
  const all = getAllPosts();
  const totalPages = Math.max(1, Math.ceil(all.length / POST_PAGE_SIZE));
  const current = Number.isFinite(page) ? Math.trunc(page) : 1;
  if (current < 1 || current > totalPages) return null;
  const start = (current - 1) * POST_PAGE_SIZE;
  return {
    items: all.slice(start, start + POST_PAGE_SIZE),
    page: current,
    totalPages,
    total: all.length,
  };
}
