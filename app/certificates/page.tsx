import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import { certifications, badges, site } from "../data/site";
import { certificateImages, badgeImages } from "../data/assets";
import { SITE_URL, DEFAULT_OG } from "../lib/seo";

export const metadata: Metadata = {
  title: "Certificates — n8n, Make, Zapier",
  description:
    "14 certificates (n8n Level 1, 5 n8n Academy, Make AI Agent Builder, 7 Zapier Academy) plus Credly badges for Wayan Phantom.",
  alternates: { canonical: `${SITE_URL}/certificates` },
  openGraph: {
    title: "Certificates — Wayan Phantom",
    description: "n8n, Make, and Zapier certificates — separate from Credly badges.",
    url: `${SITE_URL}/certificates`,
    images: [{ url: DEFAULT_OG }],
  },
};

const issuerStats = [
  {
    id: "n8n",
    label: "n8n",
    count: certifications.filter(
      (c) => c.issuer === "n8n" || c.issuer === "n8n Academy"
    ).length,
  },
  {
    id: "make",
    label: "Make Academy",
    count: certifications.filter((c) => c.issuer === "Make Academy").length,
  },
  {
    id: "zapier",
    label: "Zapier Academy",
    count: certifications.filter((c) => c.issuer === "Zapier").length,
  },
];

export default function CertificatesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Automation certificates — Wayan Phantom",
    itemListElement: certifications.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "EducationalOccupationalCredential",
        name: c.name,
        url: c.href,
      },
    })),
  };

  return (
    <div className="lp">
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="content" className="lp-page">
        <header className="lp-page-head lp-split">
          <div>
            <p className="lp-eyebrow">Credentials</p>
            <h1>Certificates</h1>
          </div>
          <p>
            {certifications.length} certificate documents · {badges.length} badge
            {badges.length === 1 ? "" : "s"}.{" "}
            <Link href="/work">Work</Link>
            {" · "}
            <Link href="/blog">Blog</Link>
          </p>
        </header>

        <section className="lp-cred-section" aria-labelledby="certs-heading">
          <div className="lp-section-head">
            <h2 id="certs-heading">By platform</h2>
          </div>

          <ul className="lp-cred-stats">
            {issuerStats.map((s) => (
              <li key={s.id} className="lp-cred-stat">
                <p className="lp-cred-stat-count">{s.count}</p>
                <p className="lp-cred-stat-label">{s.label}</p>
              </li>
            ))}
          </ul>

          <div className="lp-cert-gallery">
            {certificateImages.map((c) => (
              <figure key={c.id} className="lp-cert-figure">
                <Image
                  src={c.src}
                  alt={`${c.title} certificate from ${c.issuer} — ${site.name}`}
                  width={640}
                  height={450}
                  className="lp-cert-img"
                />
                <figcaption>
                  <span className="lp-cred-issuer">{c.issuer}</span>
                  {c.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="lp-cred-section" aria-labelledby="badges-heading">
          <div className="lp-section-head">
            <h2 id="badges-heading">Badges</h2>
          </div>

          <div className="lp-badge-panel">
            <div className="lp-badge-copy">
              <p className="lp-cred-issuer">Make · Credly</p>
              <h3>{badges[0]?.name ?? "Make AI Agent Builder"}</h3>
              {badges[0] ? (
                <a
                  href={badges[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="blog-read-more"
                >
                  View on Credly
                </a>
              ) : null}
            </div>
            <div className="lp-badge-gallery">
              {badgeImages.map((b) => (
                <a
                  key={b.id}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lp-badge-card"
                >
                  <Image
                    src={b.src}
                    alt={`${b.title} badge`}
                    width={160}
                    height={160}
                    className="lp-badge-img"
                  />
                  <span>{b.title}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
