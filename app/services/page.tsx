import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import { services, howIWork, outOfScope, site, links } from "../data/site";
import ServiceIcon from "../components/ServiceIcon";
import ToolStrip from "../components/ToolStrip";
import { SERVICES_DESCRIPTION, SERVICES_TITLE, SITE_URL, buildMetadata } from "../lib/seo";
import { breadcrumbList } from "../lib/jsonld";

export const metadata: Metadata = buildMetadata({
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  path: "/services",
});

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
      <JsonLd
        data={[
          jsonLd,
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <SiteHeader />
      <main id="content" className="lp-page lp-page-services">
        <header className="lp-page-head lp-page-head-compact">
          <p className="lp-role">{site.role}</p>
          <h1>Services</h1>
          <p>Outcome packages for founders. Quote after a short scoping call. No public price list yet.</p>
        </header>

        <div className="lp-services">
          {services.map((s) => (
            <article key={s.id} className="lp-service">
              <ServiceIcon id={s.id} />
              <h2>{s.title}</h2>
              <p>{s.summary}</p>
              <ul>
                {s.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <a
                className="lp-service-cta"
                href={links.calendly}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.ctaLabel}
              </a>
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
          <ToolStrip />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
