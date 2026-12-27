import Image from "next/image";
import Link from "next/link";
import { site, services, links, faq } from "../data/site";
import { getAllWork } from "../data/work";
import { brandAssets, communityGallery } from "../data/assets";
import ServiceIcon from "./ServiceIcon";
import ToolStrip from "./ToolStrip";
import { getAllPosts } from "../data/posts";
import TitleCover from "./TitleCover";
import FaqList from "./FaqList";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { ContactIcon } from "./ContactLinkIcons";
import { formatDisplayDate } from "../lib/dates";

function formatDate(iso: string) {
  return formatDisplayDate(iso, "short");
}

export default function Landing() {
  const posts = getAllPosts();
  const latest = posts[0];
  const photos = communityGallery.slice(0, 3);
  const featuredWork = getAllWork()
    .filter((item) => item.platform === "n8n")
    .slice(0, 3);

  return (
    <div className="lp">
      <SiteHeader />

      <main id="content" className="lp-main">
        <section className="lp-hero">
          <div className="lp-hero-grid">
            <div className="lp-hero-copy">
              <h1 className="lp-h1">{site.headline}</h1>
              <p className="lp-lead">{site.subhead}</p>
              <div className="lp-cta-row">
                <a
                  className="lp-btn"
                  href={site.ctaPrimary.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.ctaPrimary.label}
                </a>
                <Link className="lp-btn lp-btn-ghost" href="/work">
                  {site.ctaSecondary.label}
                </Link>
              </div>
              <p className="lp-proof-line">
                <span className="lp-proof-badge">n8n Verified Creator</span>
                <span className="lp-proof-sep" aria-hidden="true">
                  ·
                </span>
                <span>8 official templates</span>
              </p>
            </div>
            <div className="lp-hero-photo">
              <Image
                src={brandAssets.portrait}
                alt={site.name}
                width={800}
                height={1000}
                sizes="(max-width: 859px) 320px, 420px"
                className="lp-hero-portrait"
                priority
              />
            </div>
          </div>
        </section>

        <section className="lp-section lp-section-tools" aria-label="Tools">
          <div className="lp-section-head">
            <div className="lp-section-title-row">
              <h2>Tools I work with</h2>
              <div className="lp-head-actions">
                <Link className="lp-view-all" href="/certificates">
                  Certificates
                </Link>
                <Link className="lp-view-all" href="/services">
                  View all
                </Link>
              </div>
            </div>
            <p>Automation platforms, AI models, and the apps your team already uses.</p>
          </div>
          <ToolStrip />
        </section>

        <section id="services" className="lp-section">
          <div className="lp-section-head">
            <div className="lp-section-title-row">
              <h2>Services</h2>
              <Link className="lp-view-all" href="/services">
                View all
              </Link>
            </div>
            <p>Outcome packages for founders. Quote after a short scoping call. No public price list yet.</p>
          </div>
          <div className="lp-services">
            {services.map((s) => (
              <article key={s.id} className="lp-service">
                <ServiceIcon id={s.id} />
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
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
        </section>

        <section id="work" className="lp-section">
          <div className="lp-section-head">
            <div className="lp-section-title-row">
              <h2>Work</h2>
              <Link className="lp-view-all" href="/work">
                View all
              </Link>
            </div>
            <p>
              <Link href="/work?platform=n8n">8 public templates in the official n8n library</Link>
            </p>
          </div>
          <ul className="lp-work-grid">
            {featuredWork.map((w) => (
              <li key={w.slug}>
                <Link className="lp-work-card" href={`/work/${w.slug}`}>
                  <span className="lp-work-card-media">
                    <Image
                      src={w.cover.src}
                      alt={w.cover.alt}
                      width={1200}
                      height={675}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
                      className={w.cover.fit === "contain" ? "is-contain" : undefined}
                    />
                  </span>
                  <span className="lp-work-card-body">
                    <h3>{w.title}</h3>
                    <p>{w.problem}</p>
                    <span className="lp-tools">{w.tools.join(" · ")}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {latest ? (
          <section id="blog" className="lp-section">
            <div className="lp-section-head">
              <div className="lp-section-title-row">
                <h2>Latest from the blog</h2>
                <Link className="lp-view-all" href="/blog">
                  View all
                </Link>
              </div>
              <p>Practical notes on n8n, Make, Zapier, CRM automation, and AI agents.</p>
            </div>
            <article className="lp-feature">
              <Link href={`/blog/${latest.slug}`} className="lp-feature-media">
                {latest.cover ? (
                  <Image
                    src={latest.cover}
                    alt={latest.title}
                    width={960}
                    height={540}
                    sizes="(max-width: 859px) 100vw, 560px"
                    className="lp-feature-img"
                  />
                ) : (
                  <TitleCover post={latest} />
                )}
              </Link>
              <div className="lp-feature-copy">
                <time dateTime={latest.date}>{formatDate(latest.date)}</time>
                <h3>
                  <Link href={`/blog/${latest.slug}`}>{latest.title}</Link>
                </h3>
                <p>{latest.description}</p>
                <Link className="lp-view-all" href={`/blog/${latest.slug}`}>
                  Read
                </Link>
              </div>
            </article>
          </section>
        ) : null}

        <section id="community" className="lp-section lp-section-wash">
          <div className="lp-section-head">
            <div className="lp-section-title-row">
              <h2>Speaking & community</h2>
              <Link className="lp-view-all" href="/about#community">
                View all
              </Link>
            </div>
            <p>Digifest · STIKOM</p>
          </div>
          <div className="lp-community-layout">
            <article className="lp-upcoming" aria-labelledby="speaking-heading">
              <p className="lp-eyebrow">Recent talk</p>
              <h3 id="speaking-heading">Build Next AI Workflows with MCP</h3>
              <p>
                Saturday 19 December 2026, 11:00–13:00 WITA, at Sembari Coworking & Coliving, Ubud.
              </p>
              <Link href="/blog/build-next-ai-workflows-with-mcp-sembari-ubud">Read the announcement</Link>
            </article>
            <div className="lp-shots lp-shots-strip">
              {photos.map((item) => (
                <figure
                  key={item.id}
                  className={`lp-shot lp-shot-community${item.src.includes(".heic") ? " lp-shot-heic" : ""}`}
                >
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
          </div>
        </section>

        <section id="faq" className="lp-section lp-section-faq">
          <div className="lp-section-head">
            <h2>FAQ</h2>
          </div>
          <FaqList items={faq} initial={null} />
        </section>

        <section id="contact" className="lp-section lp-contact">
          <div className="lp-section-head">
            <h2>Contact</h2>
            <p>Got a task your team repeats every week? Tell me what it is.</p>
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
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              <ContactIcon type="linkedin" />
              LinkedIn
            </a>
            <a href={links.upwork} target="_blank" rel="noopener noreferrer">
              <ContactIcon type="upwork" />
              Upwork
            </a>
            <a href={links.n8n} target="_blank" rel="noopener noreferrer">
              <ContactIcon type="n8n" />
              n8n
            </a>
            <a href={links.email}>
              <ContactIcon type="email" />
              Email
            </a>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer">
              <ContactIcon type="instagram" />
              Instagram
            </a>
            <a href={links.googleMaps} target="_blank" rel="noopener noreferrer">
              Google Maps
            </a>
          </div>
        </section>
      </main>

      <SiteFooter hideCta />
    </div>
  );
}
