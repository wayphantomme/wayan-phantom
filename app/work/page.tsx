import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import { workItems, links } from "../data/site";
import { scenarioShots } from "../data/assets";
import { SITE_URL, DEFAULT_OG } from "../lib/seo";

export const metadata: Metadata = {
  title: "Work — Automation portfolio",
  description:
    "Public n8n, Make, and Zapier automation work by Wayan Phantom: lead scoring, meeting-to-task, and founder daily briefings.",
  alternates: { canonical: `${SITE_URL}/work` },
  openGraph: {
    title: "Work — Wayan Phantom",
    description: "Public automation templates and workflow proof.",
    url: `${SITE_URL}/work`,
    images: [{ url: DEFAULT_OG }],
  },
};

export default function WorkPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Automation portfolio — Wayan Phantom",
    url: `${SITE_URL}/work`,
    about: "n8n, Make, and Zapier automation templates for founders",
    hasPart: workItems.map((w) => ({
      "@type": "CreativeWork",
      name: w.title,
      description: w.problem,
      url: w.href,
      keywords: w.tools,
    })),
  };

  return (
    <div className="lp">
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="content" className="lp-page">
        <header className="lp-page-head">
          <p className="lp-eyebrow">Portfolio</p>
          <h1>Work</h1>
          <p>
            Public templates first.{" "}
            <a href={links.n8n} target="_blank" rel="noopener noreferrer">
              n8n creator page
            </a>
            {" · "}
            <Link href="/blog">Read the blog</Link>
            {" · "}
            <Link href="/certificates">Certificates</Link>
          </p>
        </header>

        <div className="lp-work-list">
          {workItems.map((w) => (
            <a
              key={w.id}
              className="lp-work-row"
              href={w.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <h2>{w.title}</h2>
                <p>{w.problem}</p>
                <span className="lp-tools">{w.tools}</span>
              </div>
              <span className="lp-open" aria-hidden>
                →
              </span>
            </a>
          ))}
        </div>

        <div className="lp-shots-head">
          <h2>Template proof</h2>
        </div>
        <div className="lp-shots lp-shots-proof" aria-label="Template screenshots">
          {scenarioShots.map((shot) => (
            <figure key={shot.id} className="lp-shot">
              <Image
                src={shot.src}
                alt={`${shot.platform}: ${shot.title}`}
                width={640}
                height={400}
                className="lp-shot-img"
              />
              <figcaption>
                <span>{shot.platform}</span>
                {shot.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
