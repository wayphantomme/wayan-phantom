import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://wayanphantom.vercel.app";

export const SITE_NAME = "Wayan Phantom Megaditha";
export const TITLE_SUFFIX = ` | ${SITE_NAME}`;

export const HOME_TITLE = "Wayan Phantom Megaditha | AI Automation Developer in Bali";
export const SITE_TITLE = HOME_TITLE;
export const HOME_DESCRIPTION =
  "AI Automation Developer in Bali and n8n Verified Creator. Wayan Phantom Megaditha builds n8n workflows for founders in Bali and remotely worldwide.";
export const SITE_DESCRIPTION = HOME_DESCRIPTION;

export const ABOUT_TITLE = "About Wayan Phantom";
export const ABOUT_DESCRIPTION =
  "Wayan Phantom Megaditha is an AI automation specialist and n8n Verified Creator in Bali, building lead intake, follow-up, and reporting workflows.";

export const SERVICES_TITLE = "Automation services";
export const SERVICES_DESCRIPTION =
  "Automation audits, lead-to-CRM, daily briefings, content engines, doc assistants, and care retainers for founders. Quoted after a short scoping call.";

export const WORK_TITLE = "Automation portfolio";
export const WORK_DESCRIPTION =
  "Public n8n, Make, and Zapier workflows by Wayan Phantom Megaditha, including 8 official n8n templates for leads, chats, invoices, and reporting.";

export const WORK_PAGE_TWO_DESCRIPTION =
  "Page 2 of public n8n, Make, and Zapier workflows by Wayan Phantom Megaditha, including official n8n templates for leads, chats, invoices, and reporting.";

export const CERTIFICATES_TITLE = "Certificates and badges";
export const CERTIFICATES_DESCRIPTION =
  "33 certificates and 6 badges for Wayan Phantom Megaditha, grouped by issuer across n8n, Make, Zapier, Claude, OpenAI, Google, HubSpot, and more.";

export const BLOG_TITLE = "Notes on AI automation";
export const BLOG_DESCRIPTION =
  "Notes on AI automation for founders: n8n, Make, Zapier, CRM workflows, speaking in Bali, and how a build is handed over with documentation and a Loom.";

export const NOT_FOUND_TITLE = "This page was not found";
export const NOT_FOUND_DESCRIPTION =
  "This address does not match a page on Wayan Phantom Megaditha's site. Browse the automation work, services, and notes, or return to the homepage.";

export const AI_AUTOMATION_BALI_TITLE = "AI Automation Bali";
export const AI_AUTOMATION_BALI_DESCRIPTION =
  "AI Automation Consultant in Bali. Wayan Phantom Megaditha builds n8n, Make, and Zapier workflows for founders. Jasa Automasi AI Bali, in English or Indonesian.";

export const AI_DEVELOPER_BALI_TITLE = "AI Developer Bali";
export const AI_DEVELOPER_BALI_DESCRIPTION =
  "Fullstack AI Developer in Bali. Wayan Phantom Megaditha builds AI assistants, agents, and web apps with Gemini, Claude, MCP, Next.js, and Neon Postgres.";

export const N8N_CONSULTANT_TITLE = "n8n Consultant";
export const N8N_CONSULTANT_DESCRIPTION =
  "n8n Consultant and n8n Developer in Bali. Wayan Phantom Megaditha is an n8n Verified Creator with 8 official templates, offering project builds and care.";

export const AI_AUTOMATION_DEVELOPER_BALI_TITLE = "AI Automation Developer in Bali";
export const AI_AUTOMATION_DEVELOPER_BALI_DESCRIPTION =
  "Wayan Phantom Megaditha is an AI automation developer in Bali and n8n Verified Creator. Lead to CRM, meeting tasks, daily briefings, RAG assistants, and Automation Care, in Bali or remotely worldwide.";

export const OG_ALT = "Wayan Phantom Megaditha, AI Automation Developer in Bali";

const DEFAULT_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: OG_ALT,
};

export type SeoImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

type BuildMetadataInput = {
  /** Segment title. The layout template appends " | Wayan Phantom Megaditha" unless absolute. */
  title: string;
  description: string;
  /** Site path beginning with "/", or "/" for home. Query strings are kept. */
  path: string;
  image?: SeoImage | SeoImage[];
  absoluteTitle?: boolean;
  index?: boolean;
  openGraphType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Omit the canonical link. Used for the not-found page. */
  canonical?: false;
};

export function buildMetadata({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
  index = true,
  openGraphType = "website",
  publishedTime,
  modifiedTime,
  canonical,
}: BuildMetadataInput): Metadata {
  const url = path.startsWith("http")
    ? path
    : `${SITE_URL}${path === "/" ? "" : path}`;
  const images = (Array.isArray(image) ? image : [image ?? DEFAULT_IMAGE]).map((item) => ({
    url: item.url,
    width: item.width ?? 1200,
    height: item.height ?? 630,
    alt: item.alt ?? (absoluteTitle ? title : `${title}${TITLE_SUFFIX}`),
  }));
  const socialTitle = absoluteTitle ? title : `${title}${TITLE_SUFFIX}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: canonical === false ? undefined : { canonical: url },
    robots: index
      ? undefined
      : {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical === false ? undefined : url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: openGraphType,
      images,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: images.map((item) => item.url),
    },
  };
}
