import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import CatalogCard from "../components/CatalogCard";
import FilterChips from "../components/FilterChips";
import IndexPager from "../components/IndexPager";
import { getAllWork, getWorkPage, workFacets } from "../data/work";
import { WORK_CATEGORIES, findCategory, tagSlug } from "../data/taxonomy";
import { SITE_URL, SITE_NAME } from "../lib/seo";

const PLATFORMS = ["n8n", "Make", "Zapier"] as const;

type Props = {
  searchParams: Promise<{ page?: string; category?: string; tag?: string; platform?: string }>;
};

function listHref(
  filters: { category?: string; tag?: string; platform?: string },
  page = 1
) {
  const query = new URLSearchParams();
  if (filters.category) query.set("category", filters.category);
  if (filters.platform) query.set("platform", filters.platform);
  if (filters.tag) query.set("tag", filters.tag);
  if (page > 1) query.set("page", String(page));
  const value = query.toString();
  return value ? `/work?${value}` : "/work";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = await searchParams;
  const category = findCategory(WORK_CATEGORIES, query.category ?? "");
  if (query.category && !category) return {};
  const requested = query.page ? Number(query.page) : 1;
  const result = getWorkPage(requested, query);
  const page = result?.page ?? 1;
  const title = category
    ? `Work — ${category.label}`
    : page > 1
      ? `Work — page ${page}`
      : "Work — Automation portfolio";
  const description = category
    ? category.description
    : "Public n8n, Make, and Zapier automation by Wayan Phantom Megaditha: lead scoring, meeting follow-up, briefings, and Google Workspace zaps.";
  const url = `${SITE_URL}${listHref(query, page)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: query.tag ? { index: false, follow: true } : undefined,
    openGraph: {
      title: `${title} — ${SITE_NAME}`,
      description,
      url,
    },
  };
}

export default async function WorkPage({ searchParams }: Props) {
  const query = await searchParams;
  if (query.category && !findCategory(WORK_CATEGORIES, query.category)) notFound();
  if (query.platform && !PLATFORMS.includes(query.platform as (typeof PLATFORMS)[number])) notFound();
  const knownTags = new Set(getAllWork().flatMap((item) => item.tags.map(tagSlug)));
  if (query.tag && !knownTags.has(query.tag)) notFound();
  const requested = query.page ? Number(query.page) : 1;
  if (query.page && !Number.isFinite(requested)) notFound();
  const filters = { category: query.category, tag: query.tag, platform: query.platform };
  const result = getWorkPage(requested, filters);
  if (!result) notFound();

  const facets = workFacets({ category: query.category, platform: query.platform });
  const category = query.category ? findCategory(WORK_CATEGORIES, query.category) : undefined;
  const all = getAllWork();
  const noun = result.total === 1 ? "workflow" : "workflows";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Automation portfolio — ${SITE_NAME}`,
    url: `${SITE_URL}/work`,
    description: "n8n, Make, and Zapier automation templates and case studies for founders.",
    hasPart: all.map((item) => ({
      "@type": "CreativeWork",
      name: item.title,
      description: item.description,
      url: `${SITE_URL}/work/${item.slug}`,
      datePublished: item.publishedAt,
      image: item.cover.src,
      keywords: [item.platform, ...item.tags].join(", "),
    })),
  };

  return (
    <div className="lp">
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="content" className="blog-index">
        <header className="catalog-head">
          <h1 className="blog-index-title">Work</h1>
          <p className="catalog-count">
            {result.total} {noun}
            {result.totalPages > 1 ? ` · Page ${result.page} of ${result.totalPages}` : ""}
          </p>
          {category ? <p className="catalog-count">Showing {category.label}</p> : null}
        </header>

        <FilterChips
          label="Filter by category"
          allHref={listHref({ tag: query.tag, platform: query.platform })}
          allCount={facets.total}
          chips={facets.categories}
          active={query.category}
          hrefFor={(slug) => listHref({ category: slug, tag: query.tag, platform: query.platform })}
        />
        <FilterChips
          label="Filter by platform"
          allHref={listHref({ category: query.category, tag: query.tag })}
          allCount={facets.total}
          chips={facets.platforms.map((item) => ({
            slug: item.platform,
            label: item.platform,
            count: item.count,
          }))}
          active={query.platform}
          hrefFor={(slug) => listHref({ category: query.category, tag: query.tag, platform: slug })}
        />
        {facets.tags.length > 0 ? (
          <>
            <div className="chip-row-desktop">
              <FilterChips
                label="Filter by tag"
                allHref={listHref({ category: query.category, platform: query.platform })}
                allCount={facets.total}
                chips={facets.tags}
                active={query.tag}
                hrefFor={(slug) =>
                  listHref({ category: query.category, platform: query.platform, tag: slug })
                }
              />
            </div>
            <details className="more-filters">
              <summary>More filters</summary>
              <FilterChips
                label="Filter by tag"
                allHref={listHref({ category: query.category, platform: query.platform })}
                allCount={facets.total}
                chips={facets.tags}
                active={query.tag}
                hrefFor={(slug) =>
                  listHref({ category: query.category, platform: query.platform, tag: slug })
                }
              />
            </details>
          </>
        ) : null}

        <ul className="catalog-grid">
          {result.items.map((item) => {
            const extra = Math.max(0, item.tags.length - 2);
            const chips = [
              { label: item.platform, href: listHref({ platform: item.platform }) },
              ...item.tags.slice(0, 2).map((tag) => ({ label: tag, href: listHref({ tag: tagSlug(tag) }) })),
              ...(extra > 0 ? [{ label: `+${extra}` }] : []),
            ];
            return (
              <li key={item.slug}>
                <CatalogCard
                  href={`/work/${item.slug}`}
                  title={item.title}
                  excerpt={item.description}
                  badge={findCategory(WORK_CATEGORIES, item.category)?.label ?? item.category}
                  image={item.cover}
                  chips={chips}
                />
              </li>
            );
          })}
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
