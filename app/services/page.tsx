import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import { services, howIWork, outOfScope, toolIcons, site } from "../data/site";
import { SITE_URL } from "../lib/seo";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Automation Audit, Lead-to-CRM Autopilot, Founder Daily Briefing, Content Engine, AI Assistant on Your Docs, and Automation Care. Quote after a short scoping call.",
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: "Services — Wayan Phantom Megaditha",
    description:
      "Outcome packages for founders. Quote after a short scoping call — no public price list.",
    url: `${SITE_URL}/services`,
  },
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Services — ${site.name}`,
    url: `${SITE_URL}/services`,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
    })),
  };

  return (
    <div className="lp">
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="content" className="lp-page">
        <header className="lp-page-head">
          <p className="lp-role">{site.role}</p>
          <h1>Services</h1>
          <p>Outcome packages for founders. Quote after a short scoping call — no public price list yet.</p>
        </header>

        <div className="lp-services">
          {services.map((s) => (
            <article key={s.id} className="lp-service">
              <h2>{s.title}</h2>
              <ul>
                {s.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="lp-how-grid">
          <div className="lp-how-card">
            <h2>How I work</h2>
            <ol>
              {howIWork.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="lp-how-card">
            <h2>Out of scope</h2>
            <ul className="lp-muted-list">
              {outOfScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <section className="lp-tools-strip" aria-label="Tools">
          <div className="lp-section-head">
            <h2>Tools I work with</h2>
            <p>Automation platforms, AI models, and the apps your team already uses.</p>
          </div>
          <ul className="lp-tools-grid">
            {toolIcons.map((tool) => (
              <li key={tool.name} className="lp-tool">
                {"colored" in tool && tool.colored ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={tool.src} alt="" width={26} height={26} />
                ) : (
                  <span
                    className="lp-tool-icon"
                    style={{
                      backgroundColor: tool.color,
                      WebkitMaskImage: `url(${tool.src})`,
                      maskImage: `url(${tool.src})`,
                    }}
                    aria-hidden
                  />
                )}
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
