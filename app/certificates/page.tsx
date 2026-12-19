import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import { site } from "../data/site";
import { badges, certifications, credentialGroups, credentials } from "../data/credentials";
import { CERTIFICATES_DESCRIPTION, CERTIFICATES_TITLE, buildMetadata } from "../lib/seo";
import { breadcrumbList } from "../lib/jsonld";

export const metadata: Metadata = buildMetadata({
  title: CERTIFICATES_TITLE,
  description: CERTIFICATES_DESCRIPTION,
  path: "/certificates",
});

export default function CertificatesPage() {
  const firstImageId = credentials.find((item) => item.image)?.id;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Certificates and badges — Wayan Phantom",
    numberOfItems: credentials.length,
    itemListElement: credentials.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "EducationalOccupationalCredential",
        name: item.name,
        url: item.href,
        credentialCategory: item.kind === "badge" ? "Badge" : "Certificate",
        recognizedBy: { "@type": "Organization", name: item.issuer },
      },
    })),
  };

  return (
    <div className="lp">
      <JsonLd
        data={[
          jsonLd,
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Certificates", path: "/certificates" },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="content" className="lp-page">
        <header className="lp-page-head lp-split">
          <div>
            <p className="lp-eyebrow">Credentials</p>
            <h1>Certificates</h1>
          </div>
          <p>
            {certifications.length} certificates · {badges.length} badges.{" "}
            <Link href="/about">About</Link>
            {" · "}
            <Link href="/work">Work</Link>
          </p>
        </header>

        {credentialGroups.map((group) => {
          const items = credentials.filter((item) => item.group === group);
          if (!items.length) return null;
          const headingId = `issuer-${group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <section key={group} className="lp-cred-section" aria-labelledby={headingId}>
              <div className="lp-section-head">
                <h2 id={headingId}>{group}</h2>
              </div>
              <div className="lp-cert-gallery">
                {items.map((item) => (
                  <article key={item.id} className="lp-cert-figure">
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="lp-cert-card-link">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={`${item.name} from ${item.issuer} — ${site.name}`}
                          width={640}
                          height={450}
                          className="lp-cert-img"
                          priority={item.id === firstImageId}
                        />
                      ) : (
                        <div className="lp-cert-fallback">
                          <span>{item.issuer}</span>
                        </div>
                      )}
                      <span className="lp-cert-caption">
                        <span className="lp-cred-issuer">
                          {item.kind === "badge" ? "Badge" : "Certificate"}
                          {" · "}
                          {item.issuer}
                        </span>
                        {item.name}
                      </span>
                    </a>
                    {item.badgeHref ? (
                      <a
                        href={item.badgeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lp-cert-badge-link"
                      >
                        Badge
                      </a>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </div>
  );
}
