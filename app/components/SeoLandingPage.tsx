import Image from "next/image";
import Link from "next/link";
import { brandAssets } from "../data/assets";
import { landingProcess, seoLandings, type SeoLandingContent } from "../data/seo-landings";
import { links, site } from "../data/site";
import { getWork } from "../data/work";
import { seoLandingJsonLd } from "../lib/jsonld";
import { ContactIcon } from "./ContactLinkIcons";
import FaqList from "./FaqList";
import JsonLd from "./JsonLd";
import ServiceIcon from "./ServiceIcon";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function SeoLandingPage({ page }: { page: SeoLandingContent }) {
  const work = page.templateProof
    ? []
    : page.workSlugs.flatMap((slug) => getWork(slug) ?? []);
  const related = seoLandings.filter((item) => item.path !== page.path);

  return (
    <div className="lp">
      <JsonLd data={seoLandingJsonLd(page)} />
      <SiteHeader />
      <main id="content" className="lp-main seo-landing">
        <section className="lp-hero">
          <div className="lp-hero-grid">
            <div className="lp-hero-copy">
              <h1 className="lp-h1">{page.h1}</h1>
              <p className="lp-lead">{page.intro}</p>
              <div className="lp-cta-row">
                <a
                  className="lp-btn"
                  href={site.ctaPrimary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.ctaPrimary.label}
                </a>
                <Link className="lp-btn lp-btn-ghost" href={site.ctaSecondary.href}>
                  {site.ctaSecondary.label}
                </Link>
              </div>
              <p className="lp-proof-line">{page.proofLine}</p>
            </div>
            <div className="lp-hero-photo">
              <Image
                src={brandAssets.portrait}
                alt={site.name}
                width={800}
                height={1000}
                sizes="(max-width: 767px) 64px, (max-width: 859px) 280px, 420px"
                className="lp-hero-portrait"
                preload
              />
            </div>
          </div>
        </section>

        <section className="lp-section">
          <div className="lp-section-head">
            <div className="lp-section-title-row">
              <h2>{page.servicesHeading}</h2>
              <Link className="lp-view-all" href="/services">
                All services
              </Link>
            </div>
            <p>{page.servicesIntro}</p>
          </div>
          <div className="lp-services">
            {page.services.map((service) => (
              <article key={service.title} className="lp-service">
                <ServiceIcon id={service.icon} />
                <h3>{service.title}</h3>
                <p>{service.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lp-section">
          <div className="lp-section-head">
            <div className="lp-section-title-row">
              <h2>{page.workHeading}</h2>
              <Link className="lp-view-all" href="/work">
                View all
              </Link>
            </div>
            <p>
              <a href={links.n8n} target="_blank" rel="noopener noreferrer">
                n8n Verified Creator profile
              </a>
            </p>
          </div>
          {page.templateProof ? (
            <ol className="seo-landing-templates">
              {page.templateProof.map((item) => (
                <li key={item.id}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                  <span>n8n template {item.id}</span>
                  <Link href={`/work/${item.slug}`}>Read the write-up</Link>
                </li>
              ))}
            </ol>
          ) : (
            <ul className="lp-work-grid">
              {work.map((item) => (
                <li key={item.slug}>
                  <Link className="lp-work-card" href={`/work/${item.slug}`}>
                    <span className="lp-work-card-media">
                      <Image
                        src={item.cover.src}
                        alt={item.cover.alt}
                        width={1200}
                        height={675}
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
                        className={item.cover.fit === "contain" ? "is-contain" : undefined}
                      />
                    </span>
                    <span className="lp-work-card-body">
                      <h3>{item.title}</h3>
                      <p>{item.problem}</p>
                      <span className="lp-tools">{item.tools.join(" · ")}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {page.areas?.length ? (
          <section className="lp-section">
            <div className="lp-section-head">
              <h2>{page.areasHeading ?? "Areas I serve"}</h2>
              <p>
                I work with teams in Denpasar, Badung, Ubud, Canggu, and Seminyak, and remotely
                worldwide.
              </p>
            </div>
            <ul className="seo-landing-areas">
              {page.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="lp-section">
          <div className="lp-split">
            <div>
              <div className="lp-section-head">
                <h2>{page.aboutHeading}</h2>
              </div>
              {page.about.map((para) => (
                <p key={para} className="lp-body lp-about-para">
                  {para}
                </p>
              ))}
              <Link className="lp-view-all" href="/about">
                More about Wayan
              </Link>
            </div>
            <div className="seo-landing-side">
              <div className="lp-how-card">
                <h3>How I work</h3>
                <ol>
                  {landingProcess.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <div className="lp-aside">
                <h3>Stack</h3>
                {page.stack.map((group) => (
                  <p key={group.label}>
                    <strong>{group.label}</strong> {group.items.join(" · ")}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="lp-section lp-section-faq">
          <div className="lp-section-head">
            <h2>FAQ</h2>
          </div>
          <FaqList items={page.faq} />
        </section>

        <section id="contact" className="lp-section lp-contact">
          <div className="lp-section-head">
            <h2>{page.ctaHeading}</h2>
            <p>{page.ctaBody}</p>
          </div>
          <a
            className="lp-btn lp-btn-lg"
            href={links.calendly}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a call on Calendly
          </a>
          <div className="lp-contact-links">
            <Link href="/#contact">Other ways to reach me</Link>
            <a href={links.email}>
              <ContactIcon type="email" />
              Email
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              <ContactIcon type="linkedin" />
              LinkedIn
            </a>
            <a href={links.googleMaps} target="_blank" rel="noopener noreferrer">
              <ContactIcon type="maps" />
              Google Maps
            </a>
          </div>
          <nav className="seo-landing-related" aria-label="Related services">
            <span>Related:</span>
            {related.map((item) => (
              <Link key={item.path} className="lp-view-all" href={item.path}>
                {item.h1}
              </Link>
            ))}
          </nav>
        </section>
      </main>
      <SiteFooter hideCta />
    </div>
  );
}
