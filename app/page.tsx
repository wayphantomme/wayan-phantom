import Landing from "./components/Landing";
import JsonLd from "./components/JsonLd";
import { site, shortBio, links, services } from "./data/site";
import { brandAssets } from "./data/assets";
import { SITE_URL, SITE_DESCRIPTION, DEFAULT_OG } from "./lib/seo";

export default function Home() {
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: site.shortName,
    jobTitle: site.role,
    description: shortBio,
    url: SITE_URL,
    image: brandAssets.portrait,
    email: "wayanphantomme@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bali",
      addressCountry: "ID",
    },
    sameAs: [
      links.linkedin,
      links.upwork,
      links.n8n,
      links.github,
      links.instagram,
      links.youtube,
      links.tiktok,
    ],
    knowsAbout: [
      "AI automation",
      "n8n",
      "Make",
      "Zapier",
      "GoHighLevel",
      "CRM automation",
      "Gemini",
      "Claude",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Make AI Agent Builder",
        url: "https://www.credly.com/badges/99780a15-09db-4891-a121-ee9ff9c06a92/linked_in_profile",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "n8n Level 1",
        url: `${SITE_URL}/certificates`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "QS101 n8n Quickstart",
        url: "https://learn.n8n.io/certificates/00c9fc63867142148281dde4f3a2bfd7",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "N8N101 Essentials",
        url: "https://learn.n8n.io/certificates/a3f82f76db064064830b57d55517f733",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "N8N102 Integrations",
        url: "https://learn.n8n.io/certificates/36b9961d682c4d4ca4e23659da03b16a",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "N8N103 In Practice",
        url: "https://learn.n8n.io/certificates/996f6c1316b44c16b901bea128d6c715",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "AI201 Introduction to Agents",
        url: "https://learn.n8n.io/certificates/b9f6e2f2bc15417fac262046d86b2557",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Zapier Jumpstart",
        url: `${SITE_URL}/certificates`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Zapier Chat — Turn AI conversations into action",
        url: `${SITE_URL}/certificates`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Zapier Delegate — Let AI take action for you",
        url: `${SITE_URL}/certificates`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Zapier Automate — Put repetitive work on autopilot",
        url: `${SITE_URL}/certificates`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Zapier Engineer — Build AI systems",
        url: `${SITE_URL}/certificates`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Zapier Admin Essentials — Govern AI as an admin",
        url: `${SITE_URL}/certificates`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Zapier AI Transformation Leaders",
        url: `${SITE_URL}/certificates`,
      },
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "ITB STIKOM Bali",
    },
  };

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: DEFAULT_OG,
    areaServed: ["Worldwide", "Southeast Asia", "Australia", "United States", "Europe"],
    provider: {
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      url: SITE_URL,
    },
    serviceType: services.map((s) => s.title),
    availableLanguage: ["English", "Indonesian"],
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: {
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
    },
    inLanguage: "en",
  };

  return (
    <>
      <JsonLd data={[websiteLd, personLd, serviceLd]} />
      <Landing />
    </>
  );
}
