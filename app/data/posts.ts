export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO date
  updated?: string;
  tags: string[];
  /** Cover image for blog index, hero, and social cards */
  cover: string;
  /** Plain sections for SEO + GEO (clear answers AI can cite) */
  content: { heading?: string; body: string }[];
  /** Set when the post announces an event Wayan is speaking at */
  event?: {
    name: string;
    startDate: string;
    endDate: string;
    locationName: string;
    addressLocality: string;
    addressRegion: string;
    url: string;
  };
};

const cld = (path: string, transform = "c_limit,w_1200,f_auto,q_auto") =>
  `https://res.cloudinary.com/dwsapeq3m/image/upload/${transform}/${path}`;

const portraitCover = (path: string) =>
  cld(path, "c_fill,g_face,w_1200,h_675,f_auto,q_auto");

export const posts: BlogPost[] = [
  {
    slug: "build-next-ai-workflows-with-mcp-sembari-ubud",
    title: "Speaking in Ubud: Build Next AI Workflows with MCP",
    description:
      "Wayan Phantom Megaditha speaks at a hands-on workshop on Saturday 19 December 2026, 11:00–13:00 WITA, at Sembari Ubud. Attendees build AI workflows with an n8n Cloud trial and Claude.",
    date: "2026-12-03",
    tags: ["Speaking", "Event", "n8n", "MCP"],
    cover: portraitCover("v1782827206/PHANTOM_1_i65isx.png"),
    event: {
      name: "Build Next AI Workflows with MCP",
      startDate: "2026-12-19T11:00:00+08:00",
      endDate: "2026-12-19T13:00:00+08:00",
      locationName: "Sembari Ubud",
      addressLocality: "Ubud",
      addressRegion: "Bali",
      url: "https://luma.com/0q10civ3",
    },
    content: [
      {
        body: "I am speaking at <strong>Build Next AI Workflows with MCP</strong> on Saturday 19 December 2026, 11:00–13:00 WITA, at Sembari Coworking &amp; Coliving in Ubud, Bali. It is a practical session: you map an idea, then build and automate a workflow. Register on the <a href='https://luma.com/0q10civ3'>Luma event page</a>.",
      },
      {
        heading: "What MCP means here",
        body: "MCP is the Model Context Protocol. In plain words, it is a way for an AI assistant to use a tool, not only answer from a chat window. In this workshop that tool is n8n. You connect Claude to n8n's MCP server on an n8n Cloud trial, at the instance level, and use that connection while you build an AI workflow.",
      },
      {
        heading: "Why it matters if you build automations",
        body: "A workflow usually waits for a trigger, then moves data between apps. An assistant that can reach the workflow tool can help you shape that path while you are still in the builder: what the trigger is, which step comes next, and where a person should still approve. MCP is the connection that makes that possible with Claude and n8n, instead of copying prompts into a separate chat.",
      },
      {
        heading: "What you will do",
        body: "The session is hands-on. The event page lists four parts: map a workflow or a challenge in Miro, look at how AI and MCP can support automation, build and discuss workflow ideas in n8n, and meet other builders in Bali. You will use an n8n Cloud trial and Claude, with Claude connected to that n8n instance through n8n's MCP server. No advanced automation experience is required. Bring a process, a repetitive task, or an idea you want to improve. The event page also says food and drinks are part of the session.",
      },
      {
        heading: "Who should come",
        body: "Come if you want to try this with your own work: a professional who wants less repetitive work, a student looking at how these tools fit together, or someone in Bali who builds or is curious about automation. You do not need a finished plan before you arrive.",
      },
      {
        heading: "What to prepare",
        body: "Bring a laptop. Set up an n8n Cloud trial account and a Claude account before you arrive, so the workshop time goes to building. Also bring one process, repetitive task, or idea you want to work on.",
      },
      {
        heading: "When and where",
        body: "Saturday 19 December 2026, 11:00–13:00 WITA (11:00–13:00, UTC+8). Sembari Coworking &amp; Coliving, Jl. Titi Batu, Kumbuh, Mas, Kecamatan Ubud, Gianyar, Bali. The Luma page has registration and directions.",
      },
      {
        heading: "Register",
        body: "I will be there as a speaker. The place to sign up is the event page: <a href='https://luma.com/0q10civ3'>https://luma.com/0q10civ3</a>.",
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
    cover: portraitCover("v1782827209/PHANTOM_2_xhg3ef.png"),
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
