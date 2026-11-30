import Landing from "./components/Landing";
import JsonLd from "./components/JsonLd";
import { faq, site, shortBio, links, services } from "./data/site";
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
  };

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${site.shortName} — AI Automation`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: DEFAULT_OG,
    areaServed: ["Worldwide", "Southeast Asia", "Australia", "United States", "Europe"],
    provider: { "@type": "Person", name: site.name, url: SITE_URL },
    serviceType: services.map((s) => s.title),
    availableLanguage: ["English", "Indonesian"],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.shortName,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@type": "Person", name: site.name },
    inLanguage: "en",
  };

  return (
    <>
      <JsonLd data={[websiteLd, personLd, serviceLd, faqLd]} />
      <Landing />
    </>
  );
}
