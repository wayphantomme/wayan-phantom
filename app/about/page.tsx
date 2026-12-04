import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import FaqList from "../components/FaqList";
import {
  site,
  shortBio,
  longBio,
  experience,
  education,
  stack,
  certifications,
  badges,
  faq,
  proofPoints,
} from "../data/site";
import { certificateImages, badgeImages, communityGallery } from "../data/assets";
import { SITE_URL } from "../lib/seo";

export const metadata: Metadata = {
  title: "About",
  description: shortBio,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About — Wayan Phantom Megaditha",
    description: shortBio,
    url: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: site.name,
      url: `${SITE_URL}/about`,
      mainEntity: {
        "@type": "Person",
        name: site.name,
        jobTitle: site.role,
        url: SITE_URL,
        description: shortBio,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <div className="lp">
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="content" className="lp-page">
        <header className="lp-page-head lp-split">
          <div>
            <p className="lp-role">{site.role}</p>
            <h1>{site.name}</h1>
            <p>{site.location}</p>
          </div>
          <div>
            <p className="lp-short-bio">{shortBio}</p>
            {longBio.split("\n\n").map((para) => (
              <p key={para.slice(0, 24)} className="lp-body lp-about-para">
                {para}
              </p>
            ))}
          </div>
        </header>

        <section className="lp-about-block" aria-label="Proof">
          <h2>Proof</h2>
          <ul className="lp-proof-grid">
            {proofPoints.map((p) => (
              <li key={p.label}>
                <strong>{p.label}</strong>
                <span>{p.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="lp-split">
        <section className="lp-about-block">
          <h2>Experience</h2>
          <div className="lp-exp-grid">
          {experience.map((e) => (
            <div key={e.company} className="lp-exp-item">
              <div className="lp-exp-meta">
                <strong>
                  {e.role} — {e.company}
                </strong>
                <span>
                  {e.period} · {e.place}
                </span>
              </div>
              <ul>
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
          </div>
        </section>

        <section className="lp-about-block">
          <h2>Stack</h2>
          <div className="lp-aside">
            <p>
              <strong>Automation</strong> {stack.automation.join(" · ")}
            </p>
            <p>
              <strong>AI</strong> {stack.ai.join(" · ")}
            </p>
            <p>
              <strong>CRM & apps</strong> {stack.crmApps.join(" · ")}
            </p>
          </div>
        </section>
        </div>

        <div className="lp-split">
        <section className="lp-about-block">
          <div className="lp-section-head lp-section-head-row">
            <div>
              <h2>Certificates</h2>
              <p className="lp-aside-note">
                {certifications.length} certificates · {badges.length} badge
                {badges.length === 1 ? "" : "s"}
              </p>
            </div>
            <Link className="lp-view-all" href="/certificates">
              View all
            </Link>
          </div>
          <ul className="lp-cert-links">
            {certifications.slice(0, 4).map((c) => (
              <li key={c.id}>
                <a href={c.href} target="_blank" rel="noopener noreferrer">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="lp-cert-imgs lp-cert-imgs-compact">
            {certificateImages.slice(0, 3).map((c) => (
              <Image
                key={c.id}
                src={c.src}
                alt={`${c.title} certificate from ${c.issuer} — ${site.name}`}
                width={320}
                height={220}
                sizes="(max-width: 640px) 30vw, 240px"
                className="lp-cert-img"
              />
            ))}
          </div>
          <div className="lp-badge-row">
            {badgeImages.map((b) => (
              <a
                key={b.id}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className="lp-badge-thumb"
              >
                <Image src={b.src} alt={`${b.title} badge`} width={96} height={96} />
              </a>
            ))}
          </div>
        </section>

        <section className="lp-about-block">
          <h2>Education</h2>
          {education.map((ed) => (
            <div key={ed.school} className="lp-exp-item">
              <div className="lp-exp-meta">
                <strong>
                  {ed.degree} — {ed.school}
                </strong>
                <span>{ed.period}</span>
              </div>
              <p className="lp-body">{ed.notes}</p>
            </div>
          ))}
        </section>
        </div>

        <section id="community" className="lp-about-block">
          <h2>Speaking & community</h2>
          <p className="lp-body">Digifest · STIKOM</p>
          <div className="lp-shots lp-shots-community">
            {communityGallery.map((item) => (
              <figure key={item.id} className="lp-shot lp-shot-community">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={900}
                  height={720}
                  sizes="(max-width: 640px) 100vw, 360px"
                  className="lp-shot-img lp-shot-img-community"
                />
              </figure>
            ))}
          </div>
        </section>

        <section id="faq" className="lp-about-block">
          <h2>FAQ</h2>
          <FaqList items={faq} />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
