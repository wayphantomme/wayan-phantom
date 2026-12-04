/**
 * Public portfolio. Zapier templates are on-site case studies only:
 * share URLs with ?secret= are never stored here, and zapier.com/templates/details 404s.
 */
import { WORK_CATEGORIES, tagSlug } from "./taxonomy";

export type WorkShot = {
  src: string;
  alt: string;
  caption: string;
};

export type WorkSection = {
  heading: string;
  body: string;
};

export type WorkItem = {
  slug: string;
  title: string;
  description: string;
  problem: string;
  sections: WorkSection[];
  platform: "n8n" | "Make" | "Zapier";
  category: "leads-crm" | "meetings-tasks" | "reporting-logs" | "forms-follow-up";
  /** Tool names other than the platform */
  tags: string[];
  tools: string[];
  /** Safe public template URL. Omit when none exists. */
  href?: string;
  templateId?: string;
  cover: { src: string; alt: string };
  screenshots: WorkShot[];
  publishedAt: string;
};

const CLOUD = "https://res.cloudinary.com/dwsapeq3m/image/upload";

function cover(path: string) {
  return `${CLOUD}/c_fill,g_north,w_1200,h_675,f_auto,q_auto/${path}`;
}

function full(path: string) {
  return `${CLOUD}/c_limit,w_1400,f_auto,q_auto/${path}`;
}

function shot(
  path: string,
  alt: string,
  caption: string
): { cover: WorkItem["cover"]; screenshots: WorkShot[] } {
  return {
    cover: { src: cover(path), alt },
    screenshots: [{ src: full(path), alt, caption }],
  };
}

const LEAD_SHOT = shot(
  "v1796043869/df8a61d4-ae78-4c75-ae93-dc9ef83a63b9.png",
  "n8n template page titled Score and route GoHighLevel leads with Gemini, Slack, and Monday.com",
  "Public n8n template 20866"
);

const MEETING_SHOT = shot(
  "v1796043972/ff2cbe01-29c2-42ff-8106-c22fc65ba05e.png",
  "n8n template page titled Create Monday.com tasks from Fireflies transcripts with Gemini and Slack",
  "Public n8n template 20797"
);

const BRIEF_SHOT = shot(
  "v1796043916/191102ff-3e95-4c0b-9e17-8107387e600b.png",
  "n8n template page titled Send daily executive briefings from Monday.com, GoHighLevel, PandaDoc with Gemini",
  "Public n8n template 21040"
);

const AIRTABLE_SHOT = shot(
  "v1796043854/06b25bee-e42f-49c6-95d1-051d8d71570d.png",
  "Make scenario page for Lead Capture to Airtable and Slack, with Webhook, Airtable, and Slack modules",
  "Public Make scenario"
);

const STORE_SHOT = shot(
  "v1796043976/bb0895cb-f049-44ed-b856-944b7b971637.png",
  "Make scenario page for Webhook to Data Store lead capture, with Webhook and Data store modules",
  "Public Make scenario"
);

const REMINDER_SHOT = shot(
  "v1796043941/44942a9c-011c-488f-ba86-af448ca668c5.png",
  "Zapier template page for a Gmail reminder one day before a Google Calendar event",
  "Zapier template: calendar reminder"
);

const INBOX_SHOT = shot(
  "v1796043953/914b9ea3-55af-4192-8a34-4121651af3e8.png",
  "Zapier template page for sending Google Forms responses to a Gmail inbox",
  "Zapier template: forms to inbox"
);

const TASKS_SHOT = shot(
  "v1796043928/19252b44-b36a-47ae-8448-fddbe35c8bce.png",
  "Zapier template page for turning Google Forms responses into Google Tasks",
  "Zapier template: forms to follow-up tasks"
);

const REQUESTS_SHOT = shot(
  "v1796043909/619720d0-daef-4d25-946d-0ca7f245bcd1.png",
  "Zapier template page for logging new business automation requests from Google Forms into Google Sheets",
  "Zapier template: requests to Sheets"
);

const CALENDAR_LOG_SHOT = shot(
  "v1796043961/b63c0689-f582-431b-a058-c31e826a5c51.png",
  "Zapier template page for keeping a Google Sheets log of every new Google Calendar event",
  "Zapier template: calendar to Sheets"
);

const DRIVE_SHOT = shot(
  "v1796043947/220c2a2f-868f-4e4d-a15b-38843981495d.png",
  "Zapier template page for organizing Google Forms responses into company folders in Google Drive",
  "Zapier template: forms to Drive folders"
);

const WORK_CATEGORY_BY_SLUG = {
  "ai-lead-scoring-and-routing": "leads-crm",
  "lead-capture-to-airtable-and-slack": "leads-crm",
  "webhook-lead-store": "leads-crm",
  "meeting-action-items-to-monday": "meetings-tasks",
  "gmail-reminder-before-calendar-event": "meetings-tasks",
  "daily-founder-briefing": "reporting-logs",
  "calendar-events-to-sheets-log": "reporting-logs",
  "forms-responses-to-inbox": "forms-follow-up",
  "forms-to-follow-up-tasks": "forms-follow-up",
  "automation-requests-to-sheets": "forms-follow-up",
  "forms-responses-to-drive-folders": "forms-follow-up",
} as const;

export const PAGE_SIZE = 12;

const workDrafts: Omit<WorkItem, "category" | "tags">[] = [
  {
    slug: "ai-lead-scoring-and-routing",
    title: "AI Lead Scoring and Routing",
    description:
      "Score new GoHighLevel leads with Gemini, then alert Slack and open a Monday.com task when a lead is hot.",
    problem: "New leads sit unsorted and deals slip.",
    platform: "n8n",
    tools: ["n8n", "Gemini", "GoHighLevel", "Slack", "Monday.com"],
    href: "https://n8n.io/workflows/20866-score-and-route-gohighlevel-leads-with-gemini-slack-and-mondaycom/",
    templateId: "20866",
    publishedAt: "2026-11-28",
    ...LEAD_SHOT,
    sections: [
      {
        heading: "What the workflow does",
        body: "The workflow listens for new GoHighLevel contacts via webhook or scheduled polling. When a lead arrives, n8n sends the contact's name, company, budget, timeline, and message to Gemini with a scoring prompt. Gemini returns a fit score, urgency rating, and a summary explaining why. If the score crosses the threshold, the workflow posts an alert to a Slack channel with the lead details and the reasoning, and creates a Monday.com task so follow-up has an owner.",
      },
      {
        heading: "Why scoring beats reading the inbox in order",
        body: "Without a score, every lead looks the same in the CRM. Someone reads each one and guesses which to call first. A high-intent buyer can wait while a low-fit contact gets attention because it arrived first. The same criteria run on every lead: budget, timeline, and whether the message shows a real project or a casual question. Gemini reads the message, so it catches signals that a rigid form rule misses.",
      },
      {
        heading: "Who it is for",
        body: "Solo founders and small sales teams who already use GoHighLevel, or a similar CRM, and want routing without a full-time RevOps hire.",
      },
      {
        heading: "How to adapt it",
        body: "The public template uses GoHighLevel, Gemini, Slack, and Monday.com. Each piece can be swapped: HubSpot, Airtable, or a form webhook instead of GoHighLevel; Claude or OpenAI instead of Gemini; email or Teams instead of Slack; Asana, ClickUp, or a Sheet instead of Monday.com. The path stays trigger, score, route. Tune the prompt to the ideal customer, then run a small batch of past leads before the threshold goes live.",
      },
    ],
  },
  {
    slug: "daily-founder-briefing",
    title: "Daily Founder Briefing",
    description:
      "A morning Slack summary of pipeline, projects, and contracts, written by Gemini from Monday.com, GoHighLevel, and PandaDoc.",
    problem: "Founders open five tools every morning for status.",
    platform: "n8n",
    tools: ["n8n", "Monday.com", "GoHighLevel", "PandaDoc", "Gemini"],
    href: "https://n8n.io/workflows/21040-send-daily-executive-briefings-from-mondaycom-gohighlevel-pandadoc-with-gemini/",
    templateId: "21040",
    publishedAt: "2026-11-25",
    ...BRIEF_SHOT,
    sections: [
      {
        heading: "What the workflow delivers",
        body: "The briefing runs on a schedule each morning. n8n fetches open deals and stages from GoHighLevel, project status and overdue tasks from Monday.com, and pending contracts from PandaDoc. That bundle goes to Gemini with a prompt for a short executive summary: what needs attention, what is on track, and what changed. n8n posts the brief to Slack or sends it by email before the first meeting.",
      },
      {
        heading: "Sources that usually matter",
        body: "Monday.com for project status, GoHighLevel for pipeline, PandaDoc for contracts. The workflow joins those signals into one readable brief instead of another dashboard that has to be opened on purpose.",
      },
      {
        heading: "Why a brief beats opening the dashboard",
        body: "A dashboard waits for someone to remember it, and it shows everything whether it matters today or not. A scheduled brief arrives on its own, in plain language, and leaves a written record that can be searched later.",
      },
      {
        heading: "How to tune the prompt",
        body: "The Gemini prompt decides whether the brief is useful. Ask for what needs attention, what is on track, and a clear order. Decide whether red flags come first or wins come first, and whether the brief should recommend a next step or only report the facts. Test it on real data and lock the prompt once the brief matches how the founder actually reads the morning.",
      },
    ],
  },
  {
    slug: "meeting-action-items-to-monday",
    title: "Meeting Action Items to Monday",
    description:
      "Fireflies transcripts become Monday.com tasks. Gemini pulls the action items and Slack can get a summary.",
    problem: "Action items from meetings get forgotten.",
    platform: "n8n",
    tools: ["n8n", "Fireflies", "Gemini", "Slack", "Monday.com"],
    href: "https://n8n.io/workflows/20797-create-mondaycom-tasks-from-fireflies-transcripts-with-gemini-and-slack/",
    templateId: "20797",
    publishedAt: "2026-11-22",
    ...MEETING_SHOT,
    sections: [
      {
        heading: "What the workflow does",
        body: "When Fireflies finishes a transcript, n8n sends it to Gemini and asks for action items: who owns each one, and what was agreed. Those items become Monday.com tasks. A short summary can also post to Slack so the people who were not in the room see what was decided.",
      },
      {
        heading: "Why it exists",
        body: "Meeting notes usually sit in a doc until someone retypes them into the task tool. The follow-up depends on memory. This workflow does that handoff as soon as the transcript is ready, with the same extraction prompt every time.",
      },
      {
        heading: "How to adapt it",
        body: "The public template uses Fireflies, Gemini, Monday.com, and Slack. Another transcript tool can replace Fireflies, and another task tool can replace Monday.com, as long as the trigger is “a meeting just finished” and the output is an owned task plus a notification.",
      },
    ],
  },
  {
    slug: "lead-capture-to-airtable-and-slack",
    title: "Lead Capture to Airtable and Slack",
    description:
      "A Make webhook saves each lead in Airtable and posts a Slack message, so form leads land in one place.",
    problem: "Form leads land in different places.",
    platform: "Make",
    tools: ["Make", "Webhooks", "Airtable", "Slack"],
    href: "https://eu1.make.com/public/shared-scenario/FOa36sBTqRf/lead-capture-to-airtable-and-slack",
    publishedAt: "2026-11-18",
    ...AIRTABLE_SHOT,
    sections: [
      {
        heading: "What the scenario does",
        body: "Any form or app posts JSON to a Make webhook. The scenario writes a record in Airtable — name, email, message, source, status, and the time it arrived — then sends a Slack message so someone sees the lead without checking the form.",
      },
      {
        heading: "What you set up after copying",
        body: "Create an Airtable base with a Leads table and those fields. Connect the Airtable and Slack accounts in Make, map each field, and pick the Slack channel. Run the webhook once with a test payload so Make can learn the JSON shape, then check the new row and the Slack message.",
      },
    ],
  },
  {
    slug: "webhook-lead-store",
    title: "Incoming Webhook Lead Store",
    description:
      "A Make webhook stores each submission in a Data Store. No Airtable or Slack login is required to start.",
    problem: "Website leads get lost between tools.",
    platform: "Make",
    tools: ["Make", "Webhooks", "Data Store"],
    href: "https://eu1.make.com/public/shared-scenario/ovDX5mSJibs/webhook-to-data-store-lead-capture",
    publishedAt: "2026-11-16",
    ...STORE_SHOT,
    sections: [
      {
        heading: "What the scenario does",
        body: "A form or app posts JSON to a Make webhook. The scenario saves name, email, message, and a timestamp as a record in a Make Data Store. It is a lead-capture starter that does not depend on an outside database login.",
      },
      {
        heading: "What you set up after copying",
        body: "Create a data structure named for the leads, with text fields for name, email, message, and the time received. Point the form at the webhook URL and send one test submission so the record shows up in the Data Store.",
      },
    ],
  },
  {
    slug: "gmail-reminder-before-calendar-event",
    title: "Gmail Reminder Before a Calendar Event",
    description:
      "One day before a Google Calendar event, Gmail sends a reminder so the meeting is not a surprise.",
    problem: "Calendar events show up with no warning the day before.",
    platform: "Zapier",
    tools: ["Zapier", "Google Calendar", "Gmail"],
    publishedAt: "2026-11-12",
    ...REMINDER_SHOT,
    sections: [
      {
        heading: "What the Zap does",
        body: "Google Calendar is the trigger. When an event is coming up, the Zap waits until one day before it and sends a Gmail reminder. The point is a note in the inbox, not another calendar notification that is easy to swipe away.",
      },
      {
        heading: "On this site",
        body: "This is a published Zapier template. The public details page does not stay available without a private share parameter, so there is no outbound link here. The screenshot is the template page itself: Gmail and Google Calendar.",
      },
    ],
  },
  {
    slug: "forms-responses-to-inbox",
    title: "Google Forms Responses to the Inbox",
    description:
      "New Google Forms responses are emailed through Gmail so replies do not depend on opening the form.",
    problem: "Form responses sit in the form until someone remembers to check.",
    platform: "Zapier",
    tools: ["Zapier", "Google Forms", "Gmail"],
    publishedAt: "2026-11-11",
    ...INBOX_SHOT,
    sections: [
      {
        heading: "What the Zap does",
        body: "A new Google Forms response triggers the Zap. Gmail sends that response to an inbox, so the person who handles replies sees it with the rest of their mail instead of polling the form.",
      },
      {
        heading: "On this site",
        body: "Published as a Zapier template. The share URL is private, and the public details address does not resolve, so this page is the case study. The screenshot shows Google Forms and Gmail.",
      },
    ],
  },
  {
    slug: "forms-to-follow-up-tasks",
    title: "Forms Responses to Follow-up Tasks",
    description:
      "Each Google Forms submission becomes a Google Task, so follow-up is a task instead of a row nobody opens.",
    problem: "Form replies are collected, then forgotten.",
    platform: "Zapier",
    tools: ["Zapier", "Google Forms", "Google Tasks"],
    publishedAt: "2026-11-10",
    ...TASKS_SHOT,
    sections: [
      {
        heading: "What the Zap does",
        body: "When Google Forms receives a response, the Zap creates a follow-up task in Google Tasks. The response is no longer only a spreadsheet row. It shows up in the task list the person already checks.",
      },
      {
        heading: "On this site",
        body: "Published as a Zapier template, shown here without an outbound link. The screenshot is the template page: Google Forms and Google Tasks.",
      },
    ],
  },
  {
    slug: "automation-requests-to-sheets",
    title: "Automation Requests to Google Sheets",
    description:
      "New business automation requests from Google Forms are appended to a Google Sheet so the queue stays in one log.",
    problem: "Requests arrive and then scatter across inboxes.",
    platform: "Zapier",
    tools: ["Zapier", "Google Forms", "Google Sheets"],
    publishedAt: "2026-11-09",
    ...REQUESTS_SHOT,
    sections: [
      {
        heading: "What the Zap does",
        body: "A Google Form collects a business automation request. The Zap adds that response as a new row in Google Sheets. The sheet is the log: what was asked, and that it was not left only in the form.",
      },
      {
        heading: "On this site",
        body: "Published as a Zapier template. There is no public outbound link. The screenshot shows Google Sheets and Google Forms.",
      },
    ],
  },
  {
    slug: "calendar-events-to-sheets-log",
    title: "Calendar Events to a Sheets Log",
    description:
      "Every new Google Calendar event is written to Google Sheets, so appointments have a log outside the calendar.",
    problem: "The calendar is the only record of what was booked.",
    platform: "Zapier",
    tools: ["Zapier", "Google Calendar", "Google Sheets"],
    publishedAt: "2026-11-08",
    ...CALENDAR_LOG_SHOT,
    sections: [
      {
        heading: "What the Zap does",
        body: "A new Google Calendar event triggers the Zap. The event is appended to a Google Sheet. The sheet is a review log of what was scheduled, separate from the calendar itself.",
      },
      {
        heading: "On this site",
        body: "Published as a Zapier template, with no outbound link. The screenshot shows Google Sheets and Google Calendar.",
      },
    ],
  },
  {
    slug: "forms-responses-to-drive-folders",
    title: "Forms Responses to Drive Folders",
    description:
      "A new Google Forms response creates a matching company folder in Google Drive so files have a place to land.",
    problem: "Form responses and their files have no folder of their own.",
    platform: "Zapier",
    tools: ["Zapier", "Google Forms", "Google Drive"],
    publishedAt: "2026-11-07",
    ...DRIVE_SHOT,
    sections: [
      {
        heading: "What the Zap does",
        body: "When a Google Forms response arrives, the Zap creates a company folder in Google Drive for that response. Related files then have a folder instead of landing in a shared Drive root.",
      },
      {
        heading: "On this site",
        body: "Published as a Zapier template. The private share link is not published here. The screenshot shows Google Drive and Google Forms.",
      },
    ],
  },
];

export const works: WorkItem[] = workDrafts.map((item) => ({
  ...item,
  category: WORK_CATEGORY_BY_SLUG[item.slug as keyof typeof WORK_CATEGORY_BY_SLUG],
  tags: item.tools.filter((tool) => tool.toLowerCase() !== item.platform.toLowerCase()),
}));

export function getAllWork() {
  return [...works].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getWork(slug: string) {
  return works.find((item) => item.slug === slug);
}

export function getWorkPage(
  page: number,
  filters: { category?: string; tag?: string; platform?: string } = {}
) {
  let all = getAllWork();
  if (filters.category) all = all.filter((item) => item.category === filters.category);
  if (filters.platform) all = all.filter((item) => item.platform === filters.platform);
  if (filters.tag) all = all.filter((item) => item.tags.some((tag) => tagSlug(tag) === filters.tag));
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const current = Number.isFinite(page) ? Math.trunc(page) : 1;
  if (current < 1 || current > totalPages) return null;
  const start = (current - 1) * PAGE_SIZE;
  return {
    items: all.slice(start, start + PAGE_SIZE),
    page: current,
    totalPages,
    total: all.length,
  };
}

export function workFacets(filters: { category?: string; platform?: string } = {}) {
  const all = getAllWork();
  let scoped = all;
  if (filters.category) scoped = scoped.filter((item) => item.category === filters.category);
  if (filters.platform) scoped = scoped.filter((item) => item.platform === filters.platform);
  const categories = WORK_CATEGORIES.map((category) => ({
    ...category,
    count: all.filter((item) => item.category === category.slug).length,
  })).filter((category) => category.count > 0);
  const platforms = (["n8n", "Make", "Zapier"] as const)
    .map((platform) => ({
      platform,
      count: all.filter((item) => item.platform === platform).length,
    }))
    .filter((item) => item.count > 0);
  const tags = new Map<string, { slug: string; label: string; count: number }>();
  for (const item of scoped) {
    for (const label of item.tags) {
      const slug = tagSlug(label);
      const current = tags.get(slug);
      if (current) current.count += 1;
      else tags.set(slug, { slug, label, count: 1 });
    }
  }
  return { total: all.length, categories, platforms, tags: [...tags.values()].filter((tag) => tag.count > 0) };
}

export function workNeighbors(slug: string) {
  const all = getAllWork();
  const index = all.findIndex((item) => item.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: all[index - 1],
    next: all[index + 1],
  };
}

/** Only n8n library and Make public scenarios. Never a URL with a secret param. */
export function publicHref(item: WorkItem): string | undefined {
  if (!item.href) return undefined;
  let url: URL;
  try {
    url = new URL(item.href);
  } catch {
    return undefined;
  }
  if (url.protocol !== "https:") return undefined;
  const secret = [...url.searchParams.keys()].some((key) => key.toLowerCase() === "secret");
  if (secret) return undefined;
  const host = url.hostname.toLowerCase();
  if (host === "zapier.com" || host.endsWith(".zapier.com")) return undefined;
  const allowed =
    host === "n8n.io" ||
    host.endsWith(".n8n.io") ||
    host === "make.com" ||
    host.endsWith(".make.com");
  return allowed ? url.toString() : undefined;
}
