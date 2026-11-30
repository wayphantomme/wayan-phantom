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
  `https://res.cloudinary.com/dwsapeq3m/image/upload/f_auto,q_auto,w_1200/${path}`;

export const posts: BlogPost[] = [
  {
    slug: "lead-scoring-n8n-gohighlevel",
    title: "How AI lead scoring works with n8n and GoHighLevel",
    description:
      "A practical walkthrough of scoring new CRM leads with Gemini inside n8n, then routing hot leads to Slack and Monday.com.",
    date: "2026-11-28",
    tags: ["n8n", "GoHighLevel", "CRM", "AI automation"],
    cover: cld("v1796043976/bb0895cb-f049-44ed-b856-944b7b971637.png"),
    content: [
      {
        body: "Founders lose deals when new leads sit unsorted in GoHighLevel. An AI lead scoring workflow reads each new lead, uses Gemini to rate fit and urgency, then pings sales in Slack when a lead is hot. Monday.com can receive a follow-up task at the same time.",
      },
      {
        heading: "What the workflow does",
        body: "1) A webhook or CRM trigger fires when a lead is created. 2) Gemini scores the lead from the fields you already collect. 3) Hot leads alert Slack. 4) Tasks land in Monday.com so follow-up is owned. The public template is published in the official n8n library.",
      },
      {
        heading: "Who it is for",
        body: "Solo founders and small sales teams who already use GoHighLevel or a similar CRM and want routing without hiring a full RevOps hire.",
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
    tags: ["n8n", "reporting", "Slack", "founder ops"],
    cover: cld("v1796043961/b63c0689-f582-431b-a058-c31e826a5c51.png"),
    content: [
      {
        body: "Many founders open five tools every morning to learn where the business stands. A daily briefing workflow pulls pipeline, project, and contract data, then Gemini writes a short summary delivered to Slack or email before the day starts.",
      },
      {
        heading: "Sources that usually matter",
        body: "Monday.com for project status, GoHighLevel for pipeline, PandaDoc for contracts. The workflow joins those signals into one readable brief instead of another dashboard nobody opens.",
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
    tags: ["AI automation", "services", "n8n", "Make", "Zapier"],
    cover: cld("v1796043941/44942a9c-011c-488f-ba86-af448ca668c5.png"),
    content: [
      {
        body: "An AI automation specialist helps founders remove repetitive weekly work. Typical builds include lead capture and scoring into a CRM, meeting transcripts turned into tasks, daily reporting briefs, content publishing pipelines, and ongoing care for those systems.",
      },
      {
        heading: "Tools that show up most often",
        body: "n8n, Make, and Zapier connected to GoHighLevel, HubSpot, Monday.com, Slack, Airtable, and Google Workspace. AI steps usually run on Gemini or Claude. The tool is secondary to the process map.",
      },
      {
        heading: "How delivery should work",
        body: "Map the process first. Build and test with real or sample data. Keep a human approval step where money or messaging is involved. Hand over documentation and a Loom walkthrough so the team can run the system without the builder on every change.",
      },
      {
        heading: "What is usually out of scope",
        body: "Meta Ads management and ad scaling strategy are media-buyer work. Lead Ads into a CRM is automation work. Microsoft Power Automate and Shopify builds from scratch are different practice areas unless they sit inside a broader automation project.",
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
