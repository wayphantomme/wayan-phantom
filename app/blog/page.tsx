import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import CatalogCard, { formatCatalogDate } from "../components/CatalogCard";
import FilterChips from "../components/FilterChips";
import IndexPager from "../components/IndexPager";
import { getAllPosts, getPostPage, postFacets, readingMinutes } from "../data/posts";
import { POST_CATEGORIES, findCategory, tagSlug } from "../data/taxonomy";
import { postSocialImage } from "../lib/blogCover";
import { BLOG_DESCRIPTION, BLOG_TITLE, SITE_NAME, SITE_URL, buildMetadata } from "../lib/seo";

type Props = { searchParams: Promise<{ page?: string; category?: string; tag?: string }> };

function listHref(filters: { category?: string; tag?: string }, page = 1) {
  const query = new URLSearchParams();
  if (filters.category) query.set("category", filters.category);
  if (filters.tag) query.set("tag", filters.tag);
  if (page > 1) query.set("page", String(page));
  const value = query.toString();
  return value ? `/blog?${value}` : "/blog";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await searchParams;
  const category = findCategory(POST_CATEGORIES, query.category ?? "");
  if (query.category && !category) return {};
  const requested = query.page ? Number(query.page) : 1;
  const result = getPostPage(requested, { category: query.category, tag: query.tag });
  const page = result?.page ?? 1;
  const title =
    category?.slug === "speaking"
      ? "Talks and community"
      : category?.slug === "guides"
        ? "Guides for founders"
        : page > 1
          ? `Automation notes, page ${page}`
          : BLOG_TITLE;
  const description =
    category?.slug === "speaking"
      ? "Talks and community notes from Wayan Phantom Megaditha, including INFINITY 2026 at ITB STIKOM Bali and Build Next AI Workflows with MCP in Ubud."
      : category?.slug === "guides"
        ? "Plain guides to AI automation for founders: what the work includes, which tools show up, and how a workflow is mapped, tested, and handed over."
        : BLOG_DESCRIPTION;
  return buildMetadata({
    title,
    description,
    path: listHref({ category: query.category, tag: query.tag }, page),
    index: !query.tag,
  });
}

export default async function BlogIndexPage({ searchParams }: Props) {
  const query = await searchParams;
  if (query.category && !findCategory(POST_CATEGORIES, query.category)) notFound();
  const knownTags = new Set(getAllPosts().flatMap((post) => post.tags.map(tagSlug)));
  if (query.tag && !knownTags.has(query.tag)) notFound();
  const requested = query.page ? Number(query.page) : 1;
  if (query.page && !Number.isFinite(requested)) notFound();
  const filters = { category: query.category, tag: query.tag };
  const result = getPostPage(requested, filters);
  if (!result) notFound();

  const facets = postFacets({ category: query.category });
  const category = query.category ? findCategory(POST_CATEGORIES, query.category) : undefined;
  const posts = getAllPosts();
  const noun = result.total === 1 ? "article" : "articles";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_NAME} Blog`,
    url: `${SITE_URL}/blog`,
    description:
      "Practical AI automation writing for founders: n8n, CRM, reporting, and agents.",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      datePublished: post.date,
      url: `${SITE_URL}/blog/${post.slug}`,
      description: post.description,
      image: postSocialImage(post, SITE_URL),
      articleSection: findCategory(POST_CATEGORIES, post.category)?.label,
      keywords: post.tags.join(", "),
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
            {result.total} {noun}
            {result.totalPages > 1 ? ` · Page ${result.page} of ${result.totalPages}` : ""}
          </p>
          {category ? <p className="catalog-count">Showing {category.label}</p> : null}
        </header>

        <FilterChips
          label="Filter by category"
          allHref={listHref({ tag: query.tag })}
          allCount={facets.total}
          chips={facets.categories}
          active={query.category}
          hrefFor={(slug) => listHref({ category: slug, tag: query.tag })}
        />
        {facets.tags.length > 0 ? (
          <>
            <div className="chip-row-desktop">
              <FilterChips
                label="Filter by tag"
                allHref={listHref({ category: query.category })}
                allCount={query.category ? result.total : facets.total}
                chips={facets.tags}
                active={query.tag}
                hrefFor={(slug) => listHref({ category: query.category, tag: slug })}
              />
            </div>
            <details className="more-filters">
              <summary>More filters</summary>
              <FilterChips
                label="Filter by tag"
                allHref={listHref({ category: query.category })}
                allCount={query.category ? result.total : facets.total}
                chips={facets.tags}
                active={query.tag}
                hrefFor={(slug) => listHref({ category: query.category, tag: slug })}
              />
            </details>
          </>
        ) : null}

        <ul className="catalog-grid">
          {result.items.map((post) => (
            <li key={post.slug}>
              <CatalogCard
                href={`/blog/${post.slug}`}
                title={post.title}
                excerpt={post.description}
                badge={findCategory(POST_CATEGORIES, post.category)?.label ?? post.category}
                image={post.cover ? { src: post.cover, alt: post.title } : undefined}
                titleCover={post.cover ? undefined : post}
                meta={`${formatCatalogDate(post.date)} · ${readingMinutes(post)} min read`}
                chips={post.tags.slice(0, 2).map((tag) => ({
                  label: tag,
                  href: listHref({ tag: tagSlug(tag) }),
                }))}
              />
            </li>
          ))}
        </ul>

        {result.totalPages > 1 ? (
          <IndexPager
            page={result.page}
            totalPages={result.totalPages}
            hrefFor={(page) => listHref(filters, page)}
          />
        ) : null}
      </main>
      <SiteFooter />
    </div>
  );
}
