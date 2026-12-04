import Image from "next/image";
import Link from "next/link";
import { site, services, links, faq } from "../data/site";
import { getAllWork } from "../data/work";
import { badgeImages, brandAssets, communityGallery } from "../data/assets";
import ServiceIcon from "./ServiceIcon";
import ToolStrip from "./ToolStrip";
import { getAllPosts } from "../data/posts";
import { findCategory, POST_CATEGORIES } from "../data/taxonomy";
import TitleCover from "./TitleCover";
import FaqList from "./FaqList";
import MobileServiceList from "./MobileServiceList";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Landing() {
  const posts = getAllPosts();
  const latest = posts[0];
  const photos = communityGallery.slice(0, 3);
  const featuredWork = getAllWork().slice(0, 3);

  return (
    <div className="lp">
      <SiteHeader />

      <main id="content" className="lp-main">
        <section className="lp-hero">
          <div className="lp-hero-grid">
            <div className="lp-hero-copy">
              <p className="lp-identity">
                <span className="lp-name">{site.name}</span>
                <span className="lp-role">{site.role}</span>
              </p>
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
              <p className="lp-proof-line">{site.proofLine}</p>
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

        <section className="lp-section lp-section-proof" aria-label="Platforms">
          <ul className="proof-marks">
            <li>
              <a href={links.n8n} target="_blank" rel="noopener noreferrer">
                <span
                  className="proof-mark-icon"
                  style={{
                    WebkitMaskImage: "url(/tools/n8n.svg)",
                    maskImage: "url(/tools/n8n.svg)",
                  }}
                  aria-hidden
                />
                n8n
              </a>
            </li>
            <li>
              <a href="/certificates">
                <span
                  className="proof-mark-icon"
                  style={{
                    WebkitMaskImage: "url(/tools/make.svg)",
                    maskImage: "url(/tools/make.svg)",
                  }}
                  aria-hidden
                />
                Make
              </a>
            </li>
            <li>
              <a href="/certificates">
                <span
                  className="proof-mark-icon"
                  style={{
                    WebkitMaskImage: "url(/tools/zapier.svg)",
                    maskImage: "url(/tools/zapier.svg)",
                  }}
                  aria-hidden
                />
                Zapier
              </a>
            </li>
            {badgeImages[0] ? (
              <li>
                <a href={badgeImages[0].href} target="_blank" rel="noopener noreferrer">
                  <Image src={badgeImages[0].src} alt="" width={36} height={36} />
                  Credly
                </a>
              </li>
            ) : null}
          </ul>
          <p className="lp-proof-jump">
            <a href="#services">Services</a>
          </p>
        </section>

        <section className="lp-section lp-section-tools" aria-label="Tools">
          <div className="lp-section-head lp-section-head-row">
            <div>
              <h2>Tools I work with</h2>
              <p>Automation platforms, AI models, and the apps your team already uses.</p>
            </div>
            <Link className="lp-view-all" href="/services">
              View all
            </Link>
          </div>
          <ToolStrip />
        </section>

        <section id="services" className="lp-section">
          <div className="lp-section-head lp-section-head-row">
            <div>
              <h2>Services</h2>
              <p>Outcome packages for founders. Quote after a short scoping call — no public price list yet.</p>
            </div>
            <Link className="lp-view-all" href="/services">
              View all
            </Link>
          </div>
          <MobileServiceList />
          <div className="lp-services">
            {services.map((s) => (
              <article key={s.id} className="lp-service">
                <ServiceIcon id={s.id} />
                <h3>{s.title}</h3>
                <p>{s.includes.join(" · ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="lp-section">
          <div className="lp-section-head lp-section-head-row">
            <div>
              <h2>Work</h2>
              <p>Public templates first.</p>
            </div>
            <Link className="lp-view-all" href="/work">
              View all
            </Link>
          </div>
          <div className="lp-work-carousel">
            {featuredWork.map((w) => {
              const tools = w.tools.filter(
                (tool) => tool.toLowerCase() !== w.platform.toLowerCase()
              );
              return (
                <Link key={w.slug} className="lp-snap-card" href={`/work/${w.slug}`}>
                  <h3>{w.title}</h3>
                  <p>{w.problem}</p>
                  <span className="lp-tools">
                    {[w.platform, ...tools].join(" · ")}
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="lp-work-list">
            {featuredWork.map((w) => (
              <Link key={w.slug} className="lp-work-row" href={`/work/${w.slug}`}>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.problem}</p>
                  <span className="lp-tools">
                    {w.platform} · {w.tools.join(" · ")}
                  </span>
                </div>
                <span className="lp-open" aria-hidden>
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {latest ? (
          <section id="blog" className="lp-section">
            <div className="lp-section-head lp-section-head-row">
              <div>
                <h2>Latest from the blog</h2>
                <p>Practical notes on n8n, Make, Zapier, CRM automation, and AI agents.</p>
              </div>
              <Link className="lp-view-all" href="/blog">
                View all
              </Link>
            </div>
            <div className="lp-blog-carousel">
              {posts.slice(0, 3).map((post) => (
                <Link key={post.slug} className="lp-snap-card" href={`/blog/${post.slug}`}>
                  <span className="lp-snap-kicker">
                    {findCategory(POST_CATEGORIES, post.category)?.label}
                  </span>
                  <h3>{post.title}</h3>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </Link>
              ))}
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

        <section id="community" className="lp-section">
          <div className="lp-section-head lp-section-head-row">
            <div>
              <h2>Speaking & community</h2>
              <p>Digifest · STIKOM</p>
            </div>
            <Link className="lp-view-all" href="/about#community">
              View all
            </Link>
          </div>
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
        </section>

        <section className="lp-section lp-split lp-section-speaking" aria-labelledby="speaking-heading">
          <div>
            <p className="lp-eyebrow">Speaking</p>
            <h2 id="speaking-heading">Build Next AI Workflows with MCP</h2>
          </div>
          <div>
            <p className="lp-body">
              Saturday 19 December 2026, 11:00–13:00 WITA, at Sembari Coworking & Coliving, Ubud. Map It. Build It. Automate It.
            </p>
            <p className="lp-more lp-more-tight">
              <Link href="/blog/build-next-ai-workflows-with-mcp-sembari-ubud">Read the announcement</Link>
            </p>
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
              LinkedIn
            </a>
            <a href={links.upwork} target="_blank" rel="noopener noreferrer">
              Upwork
            </a>
            <a href={links.n8n} target="_blank" rel="noopener noreferrer">
              n8n
            </a>
            <a href={links.email}>Email</a>
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
