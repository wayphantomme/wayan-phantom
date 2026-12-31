import { brandAssets } from "../data/assets";
import { links, shortBio, site } from "../data/site";
import type { SeoLandingContent } from "../data/seo-landings";
import { SITE_URL } from "./seo";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;

export const personSameAs = [
  links.instagram,
  links.n8n,
  links.github,
  links.googleMaps,
  links.googleBusiness,
  links.linkedin,
  links.youtube,
  links.tiktok,
] as const;

export const serviceAreaServed = [
  { "@type": "City", name: "Denpasar" },
  { "@type": "AdministrativeArea", name: "Badung" },
  { "@type": "Place", name: "Ubud" },
  { "@type": "Place", name: "Canggu" },
  { "@type": "Place", name: "Seminyak" },
  { "@type": "Place", name: "Remote worldwide" },
] as const;

const baliAddress = {
  "@type": "PostalAddress",
  addressLocality: "Bali",
  addressCountry: "ID",
};

export function personJsonLd(options?: {
  description?: string;
  knowsAbout?: string[];
  extra?: Record<string, unknown>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    alternateName: site.shortName,
    jobTitle: "AI Automation Developer",
    description: options?.description ?? shortBio,
    url: SITE_URL,
    image: brandAssets.portrait,
    email: "wayanphantomme@gmail.com",
    address: baliAddress,
    worksFor: {
      "@type": "Organization",
      name: "Megatha Tech",
    },
    sameAs: [...personSameAs],
    knowsAbout: options?.knowsAbout ?? [
      "AI automation",
      "n8n",
      "Make",
      "Zapier",
      "MCP",
      "custom APIs",
      "Gemini",
      "Claude",
      "CRM automation",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "ITB STIKOM Bali",
    },
    ...options?.extra,
  };
}

export function professionalServiceJsonLd(options?: {
  id?: string;
  name?: string;
  description?: string;
  url?: string;
  serviceType?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": options?.id ?? SERVICE_ID,
    name: options?.name ?? `${site.name} AI Automation`,
    description: options?.description ?? shortBio,
    url: options?.url ?? SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    address: baliAddress,
    provider: { "@id": PERSON_ID },
    areaServed: [...serviceAreaServed],
    availableLanguage: ["English", "Indonesian"],
    sameAs: [links.googleMaps],
    hasMap: links.googleMaps,
    ...(options?.serviceType ? { serviceType: options.serviceType } : {}),
  };
}

export function breadcrumbList(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function seoLandingJsonLd(page: SeoLandingContent) {
  const pageUrl = `${SITE_URL}${page.path}`;

  return [
    personJsonLd({
      description: page.intro,
      knowsAbout: page.knowsAbout,
    }),
    professionalServiceJsonLd({
      id: `${pageUrl}#service`,
      name: `${page.h1} | ${site.name}`,
      description: page.intro,
      url: pageUrl,
      serviceType: page.services.map((service) => service.title),
    }),
    faqPage(page.faq),
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: page.h1, path: page.path },
    ]),
  ];
}
