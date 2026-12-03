import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import { getAllPosts } from "../data/posts";
import { SITE_URL, SITE_NAME } from "../lib/seo";

export const metadata: Metadata = {
  title: "Blog — AI Automation for founders",
  description:
    "Practical notes on n8n, Make, Zapier, CRM automation, and AI agents from Wayan Phantom, AI Automation Specialist in Bali.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Blog — Wayan Phantom",
    description:
      "Practical notes on n8n, CRM automation, and AI agents for founders.",
    url: `${SITE_URL}/blog`,
    type: "website",
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 7.5V12l3 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const featured = posts[0];
  const latest = posts.slice(1);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_NAME} Blog`,
    url: `${SITE_URL}/blog`,
    description:
      "Practical AI automation writing for founders: n8n, CRM, reporting, and agents.",
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      datePublished: p.date,
      url: `${SITE_URL}/blog/${p.slug}`,
      description: p.description,
      image: p.cover,
    })),
  };

  return (
    <div className="lp">
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="content" className="blog-index">
        <h1 className="blog-index-title">AI automation notes for founders</h1>

        {featured ? (
          <article className="blog-featured">
            <div className="blog-featured-copy">
              <p className="blog-date">
                <ClockIcon />
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              </p>
              <h2>
                <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
              </h2>
              <p className="blog-featured-excerpt">{featured.description}</p>
              <Link href={`/blog/${featured.slug}`} className="blog-read-more">
                Read More
              </Link>
            </div>
            <Link
              href={`/blog/${featured.slug}`}
              className="blog-featured-media"
              aria-label={featured.title}
            >
              <Image
                src={featured.cover}
                alt={featured.title}
                width={720}
                height={520}
                className="blog-featured-img"
                priority
              />
            </Link>
          </article>
        ) : null}

        <section className="blog-latest" aria-labelledby="latest-posts">
          <h2 id="latest-posts" className="blog-latest-title">
            Latest Posts
          </h2>
          <ul className="blog-latest-grid">
            {(latest.length ? latest : posts).map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="blog-mini-card">
                  <div className="blog-mini-media">
                    <Image
                      src={post.cover}
                      alt={post.title}
                      width={400}
                      height={260}
                      className="blog-mini-img"
                    />
                  </div>
                  <h3>{post.title}</h3>
                  <p className="blog-date">
                    <ClockIcon />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
