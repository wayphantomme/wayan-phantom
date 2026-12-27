import { brandAssets } from "../data/assets";
import { links, site } from "../data/site";
import {
  landingAreaServed,
  landingSameAs,
  type SeoLandingContent,
} from "../data/seo-landings";
import { SITE_URL } from "./seo";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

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
  const address = {
    "@type": "PostalAddress",
    addressLocality: "Bali",
    addressCountry: "ID",
  };

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    alternateName: site.shortName,
    jobTitle: page.jobTitle,
    description: page.intro,
    url: SITE_URL,
    image: brandAssets.portrait,
    email: "wayanphantomme@gmail.com",
    address,
    sameAs: [...landingSameAs],
    knowsAbout: page.knowsAbout,
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "ITB STIKOM Bali",
    },
  };

  const professionalService = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${pageUrl}#service`,
    name: `${page.h1} | ${site.name}`,
    description: page.intro,
    url: pageUrl,
    image: `${SITE_URL}/opengraph-image`,
    address,
    provider: { "@id": PERSON_ID },
    areaServed: [...landingAreaServed],
    serviceType: page.services.map((service) => service.title),
    availableLanguage: ["English", "Indonesian"],
    sameAs: [...landingSameAs],
    hasMap: links.googleMaps,
  };

  return [
    person,
    professionalService,
    faqPage(page.faq),
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: page.h1, path: page.path },
    ]),
  ];
}
