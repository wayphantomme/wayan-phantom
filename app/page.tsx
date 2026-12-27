import Landing from "./components/Landing";
import JsonLd from "./components/JsonLd";
import { site, shortBio, links, services, credentials, faq } from "./data/site";
import { brandAssets } from "./data/assets";
import {
  SITE_URL,
  SITE_DESCRIPTION,
  HOME_DESCRIPTION,
  HOME_TITLE,
  buildMetadata,
} from "./lib/seo";
import { PERSON_ID, WEBSITE_ID, faqPage } from "./lib/jsonld";

export const metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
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
      links.googleMaps,
      links.googleBusiness,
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
    hasCredential: credentials.map((item) => ({
      "@type": "EducationalOccupationalCredential",
      name: item.name,
      url: item.href,
      credentialCategory: item.kind === "badge" ? "Badge" : "Certificate",
      recognizedBy: { "@type": "Organization", name: item.issuer },
    })),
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
    image: `${SITE_URL}/opengraph-image`,
    provider: {
      "@id": PERSON_ID,
    },
    areaServed: ["Worldwide", "Southeast Asia", "Australia", "United States", "Europe"],
    serviceType: services.map((s) => s.title),
    availableLanguage: ["English", "Indonesian"],
    sameAs: [links.googleMaps, links.googleBusiness],
    hasMap: links.googleMaps,
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": PERSON_ID },
    inLanguage: "en",
  };

  return (
    <>
      <JsonLd data={[websiteLd, personLd, serviceLd, faqPage(faq)]} />
      <Landing />
    </>
  );
}
