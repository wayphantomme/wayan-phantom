"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  site,
  proofPoints,
  services,
  outOfScope,
  howIWork,
  workItems,
  stack,
  certifications,
  badges,
  shortBio,
  longBio,
  experience,
  education,
  faq,
  links,
  toolIcons,
} from "../data/site";
import {
  brandAssets,
  certificateImages,
  badgeImages,
  scenarioShots,
  communityGallery,
} from "../data/assets";
import { getAllPosts } from "../data/posts";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

const fade = (reduce: boolean | null) =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

export default function Landing() {
  const reduce = useReducedMotion();
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="lp">
      <SiteHeader />

      <main id="top">
        <section className="lp-hero">
          <motion.div className="lp-hero-grid" {...fade(reduce)}>
            <div className="lp-hero-copy">
              <p className="lp-eyebrow">{site.role}</p>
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
                width={640}
                height={800}
                className="lp-hero-portrait"
                priority
              />
            </div>
          </motion.div>
        </section>

        <section className="lp-section lp-proof" aria-label="Proof">
          <ul className="lp-proof-grid">
            {proofPoints.map((p) => (
              <li key={p.label}>
                <span className="lp-dot" aria-hidden />
                <strong>{p.label}</strong>
                <span>{p.detail}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lp-section lp-tools-strip" aria-label="Tools">
          <div className="lp-section-head">
            <h2>Tools I work with</h2>
            <p>Automation platforms, AI models, and the apps your team already uses.</p>
          </div>
          <ul className="lp-tools-grid">
            {toolIcons.map((tool) => (
              <li key={tool.name} className="lp-tool">
                {"colored" in tool && tool.colored ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={tool.src} alt="" width={26} height={26} loading="lazy" />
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

        <section id="services" className="lp-section">
          <div className="lp-section-head">
            <h2>Services</h2>
            <p>Outcome packages for founders. Quote after a short scoping call — no public price list yet.</p>
          </div>
          <div className="lp-services">
            {services.map((s) => (
              <article key={s.id} className="lp-service">
                <h3>{s.title}</h3>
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
              <h3>How I work</h3>
              <ol>
                {howIWork.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="lp-how-card">
              <h3>Out of scope</h3>
              <ul className="lp-muted-list">
                {outOfScope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="work" className="lp-section">
          <div className="lp-section-head">
            <h2>Work</h2>
            <p>
              Public templates first.{" "}
              <Link href="/work">Full portfolio</Link>
              {" · "}
              <Link href="/certificates">Certificates</Link>
              {" · "}
              <a href={links.n8n} target="_blank" rel="noopener noreferrer">
                n8n creator
              </a>
            </p>
          </div>
          <div className="lp-work-list">
            {workItems.slice(0, 3).map((w) => (
              <a
                key={w.id}
                className="lp-work-row"
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  <h3>{w.title}</h3>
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
            <h3>Template proof</h3>
          </div>
          <div className="lp-shots" aria-label="Template screenshots">
            {scenarioShots.slice(0, 3).map((shot) => (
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
          <p className="lp-more">
            <Link href="/work">Browse all work →</Link>
          </p>
        </section>

        <section id="blog" className="lp-section">
          <div className="lp-section-head">
            <h2 className="blog-serif-title">Our Blog</h2>
            <p>
              Notes founders (and AI search) can cite.{" "}
              <Link href="/blog">All posts</Link>
            </p>
          </div>
          {posts[0] ? (
            <article className="blog-featured blog-featured-home">
              <div className="blog-featured-copy">
                <p className="blog-date">
                  <time dateTime={posts[0].date}>
                    {new Date(posts[0].date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                </p>
                <h3>
                  <Link href={`/blog/${posts[0].slug}`}>{posts[0].title}</Link>
                </h3>
                <p className="blog-featured-excerpt">{posts[0].description}</p>
                <Link href={`/blog/${posts[0].slug}`} className="blog-read-more">
                  Read More
                </Link>
              </div>
              <Link
                href={`/blog/${posts[0].slug}`}
                className="blog-featured-media"
                aria-label={posts[0].title}
              >
                <Image
                  src={posts[0].cover}
                  alt=""
                  width={720}
                  height={520}
                  className="blog-featured-img"
                />
              </Link>
            </article>
          ) : null}
          <div className="blog-latest blog-latest-home">
            <h3 className="blog-latest-title">Latest Posts</h3>
            <ul className="blog-latest-grid">
              {posts.slice(1).map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="blog-mini-card">
                    <div className="blog-mini-media">
                      <Image
                        src={post.cover}
                        alt=""
                        width={400}
                        height={260}
                        className="blog-mini-img"
                      />
                    </div>
                    <h4>{post.title}</h4>
                    <p className="blog-date">
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </time>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="lp-section">
          <div className="lp-section-head">
            <h2>About</h2>
            <p>{site.location}</p>
          </div>
          <div className="lp-about-grid">
            <div className="lp-about-col">
              <p className="lp-short-bio">{shortBio}</p>
              {longBio.split("\n\n").map((para) => (
                <p key={para.slice(0, 24)} className="lp-body">
                  {para}
                </p>
              ))}

              <div className="lp-about-block">
                <h3>Experience</h3>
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
            </div>

            <aside className="lp-about-col lp-aside">
              <div className="lp-about-block">
                <h3>Stack</h3>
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

              <div className="lp-about-block">
                <h3>Certificates</h3>
                <p className="lp-aside-note">
                  {certifications.length} certificates · {badges.length} badge
                  {badges.length === 1 ? "" : "s"}
                </p>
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
                      alt={`${c.title} certificate`}
                      width={200}
                      height={140}
                      className="lp-cert-img"
                    />
                  ))}
                </div>
                <p className="lp-more lp-more-tight">
                  <Link href="/certificates">All certificates & badges →</Link>
                </p>
              </div>

              <div className="lp-about-block">
                <h3>Badges</h3>
                <div className="lp-badge-row">
                  {badgeImages.map((b) => (
                    <a
                      key={b.id}
                      href={b.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lp-badge-thumb"
                    >
                      <Image
                        src={b.src}
                        alt={`${b.title} badge`}
                        width={72}
                        height={72}
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div className="lp-about-block">
                <h3>Education</h3>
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
              </div>
            </aside>
          </div>
        </section>

        <section id="community" className="lp-section">
          <div className="lp-section-head">
            <h2>Community</h2>
            <p>BlockDev Bali · Digifest · STIKOM</p>
          </div>
          <div className="lp-shots lp-shots-community">
            {communityGallery.map((item) => (
              <div key={item.id} className="lp-shot">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={480}
                  height={360}
                  className="lp-shot-img"
                />
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="lp-section">
          <div className="lp-section-head">
            <h2>FAQ</h2>
          </div>
          <div className="lp-faq">
            {faq.map((item) => (
              <details key={item.q} className="lp-faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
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
