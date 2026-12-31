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
import { communityGallery } from "../data/assets";
import { ABOUT_DESCRIPTION, ABOUT_TITLE, SITE_URL, buildMetadata } from "../lib/seo";
import { PERSON_ID, breadcrumbList, faqPage, personJsonLd } from "../lib/jsonld";

export const metadata: Metadata = buildMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: "/about",
});

export default function AboutPage() {
  const jsonLd = [
    personJsonLd(),
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/about#profile`,
      name: site.name,
      url: `${SITE_URL}/about`,
      mainEntity: { "@id": PERSON_ID },
    },
    faqPage(faq),
    breadcrumbList([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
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
            {longBio
              .split(/\n+/)
              .map((para) => para.trim())
              .filter(Boolean)
              .map((para) => (
                <p key={para.slice(0, 32)} className="lp-body lp-about-para">
                  {para}
                </p>
              ))}
            <p className="lp-body lp-about-para">
              I work as an{" "}
              <Link href="/ai-automation-developer-bali">AI automation developer in Bali</Link>
              , with founders in Bali and remotely worldwide.
            </p>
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
                  {e.role}, {e.company}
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
                {certifications.length} certificates · {badges.length} badges, grouped by issuer.
              </p>
            </div>
            <Link className="lp-view-all" href="/certificates">
              View all
            </Link>
          </div>
        </section>

        <section className="lp-about-block">
          <h2>Education</h2>
          {education.map((ed) => (
            <div key={ed.school} className="lp-exp-item">
              <div className="lp-exp-meta">
                <strong>
                  {ed.degree}, {ed.school}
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
