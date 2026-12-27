import Link from "next/link";
import type { SeoLandingContent } from "../data/seo-landings";
import { links, site } from "../data/site";
import { seoLandingJsonLd } from "../lib/jsonld";
import FaqList from "./FaqList";
import JsonLd from "./JsonLd";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function SeoLandingPage({ page }: { page: SeoLandingContent }) {
  return (
    <div className="lp">
      <JsonLd data={seoLandingJsonLd(page)} />
      <SiteHeader />
      <main id="content" className="lp-page">
        <header className="lp-page-head lp-split">
          <div>
            <p className="lp-role">{page.eyebrow}</p>
            <h1>{page.h1}</h1>
            <p>{site.name}</p>
          </div>
          <p>{page.intro}</p>
        </header>

        <section className="lp-about-block" aria-label="Highlights">
          <h2>How the work runs</h2>
          <ul className="lp-proof-grid">
            {page.highlights.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        {page.sections.map((section) => (
          <section key={section.heading} className="lp-about-block">
            <h2>{section.heading}</h2>
            <p className="lp-body lp-about-para">{section.body}</p>
          </section>
        ))}

        <section className="lp-about-block">
          <div className="lp-section-head lp-section-head-row">
            <div>
              <h2>Related</h2>
              <p className="lp-aside-note">Services, public work, and background.</p>
            </div>
            <p className="lp-contact-links">
              <Link href="/services">Services</Link>
              <Link href="/work">Work</Link>
              <Link href="/about">About</Link>
            </p>
          </div>
        </section>

        <section id="faq" className="lp-about-block">
          <h2>FAQ</h2>
          <FaqList items={page.faq} />
        </section>

        <section id="contact" className="lp-about-block lp-contact">
          <div className="lp-section-head">
            <h2>{page.ctaHeading}</h2>
            <p>{page.ctaBody}</p>
          </div>
          <div className="lp-cta-row">
            <a
              className="lp-btn lp-btn-lg"
              href={links.calendly}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
            <Link className="lp-btn lp-btn-ghost lp-btn-lg" href="/#contact">
              Contact on the homepage
            </Link>
          </div>
          <div className="lp-contact-links">
            <a href={links.email}>Email</a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={links.n8n} target="_blank" rel="noopener noreferrer">
              n8n
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
