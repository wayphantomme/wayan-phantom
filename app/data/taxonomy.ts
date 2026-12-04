export type Category = {
  slug: string;
  label: string;
  description: string;
};

export const POST_CATEGORIES = [
  {
    slug: "speaking",
    label: "Speaking",
    description: "Talks, seminars and community events.",
  },
  {
    slug: "guides",
    label: "Guides",
    description: "Plain explanations of AI automation work.",
  },
] as const satisfies readonly Category[];

export const WORK_CATEGORIES = [
  { slug: "leads-crm", label: "Leads & CRM", description: "Lead capture, scoring, and CRM routing." },
  { slug: "meetings-tasks", label: "Meetings & tasks", description: "Meetings, reminders, and follow-up tasks." },
  { slug: "reporting-logs", label: "Reporting & logs", description: "Briefings and logs pulled from other tools." },
  { slug: "forms-follow-up", label: "Forms & follow-up", description: "Form responses routed into the next step." },
] as const satisfies readonly Category[];

export type PostCategorySlug = (typeof POST_CATEGORIES)[number]["slug"];
export type WorkCategorySlug = (typeof WORK_CATEGORIES)[number]["slug"];

export function tagSlug(label: string) {
  return label
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function findCategory(list: readonly Category[], slug: string) {
  return list.find((item) => item.slug === slug);
}
