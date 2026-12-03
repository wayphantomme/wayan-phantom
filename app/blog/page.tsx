import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import CatalogCard from "../components/CatalogCard";
import IndexPager from "../components/IndexPager";
import { getAllPosts, getPostPage } from "../data/posts";
import { SITE_URL, SITE_NAME } from "../lib/seo";

type Props = { searchParams: Promise<{ page?: string }> };

function pageHref(page: number) {
  return page <= 1 ? "/blog" : `/blog?page=${page}`;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page: raw } = await searchParams;
  const requested = raw ? Number(raw) : 1;
  const result = getPostPage(requested);
  const page = result?.page ?? 1;
  const title = page > 1 ? `Blog — page ${page}` : "Blog — AI Automation for founders";
  const description =
    "Practical notes on n8n, Make, Zapier, CRM automation, and AI agents from Wayan Phantom Megaditha, AI Automation Specialist in Bali.";
  const url = `${SITE_URL}${pageHref(page)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — ${SITE_NAME}`,
      description,
      url,
      type: "website",
    },
  };
}

export default async function BlogIndexPage({ searchParams }: Props) {
  const { page: raw } = await searchParams;
  const requested = raw ? Number(raw) : 1;
  if (raw && !Number.isFinite(requested)) notFound();
  const result = getPostPage(requested);
  if (!result) notFound();

  const posts = getAllPosts();
  const noun = result.total === 1 ? "article" : "articles";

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
        <header className="catalog-head">
          <h1 className="blog-index-title">Blog</h1>
          <p className="catalog-count">
            {result.total} {noun} · Page {result.page} of {result.totalPages}
          </p>
        </header>

        <ul className={`catalog-grid${result.items.length < 3 ? " catalog-grid-center" : ""}`}>
          {result.items.map((post) => (
            <li key={post.slug}>
              <CatalogCard
                href={`/blog/${post.slug}`}
                title={post.title}
                excerpt={post.description}
                badge={post.tags[0] ?? "Note"}
                date={post.date}
                image={{ src: post.cover, alt: post.title }}
              />
            </li>
          ))}
        </ul>

        <IndexPager page={result.page} totalPages={result.totalPages} hrefFor={pageHref} />
      </main>
      <SiteFooter />
    </div>
  );
}
