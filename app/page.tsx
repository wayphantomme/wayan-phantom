import Landing from "./components/Landing";
import JsonLd from "./components/JsonLd";
import { site, services, credentials, faq } from "./data/site";
import {
  SITE_URL,
  SITE_DESCRIPTION,
  HOME_DESCRIPTION,
  HOME_TITLE,
  buildMetadata,
} from "./lib/seo";
import {
  PERSON_ID,
  WEBSITE_ID,
  faqPage,
  personJsonLd,
  professionalServiceJsonLd,
} from "./lib/jsonld";

export const revalidate = 21600;

export const metadata = buildMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  const personLd = personJsonLd({
    extra: {
      hasCredential: credentials.map((item) => ({
        "@type": "EducationalOccupationalCredential",
        name: item.name,
        url: item.href,
        credentialCategory: item.kind === "badge" ? "Badge" : "Certificate",
        recognizedBy: { "@type": "Organization", name: item.issuer },
      })),
    },
  });

  const serviceLd = professionalServiceJsonLd({
    name: site.name,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    serviceType: services.map((s) => s.title),
  });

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
