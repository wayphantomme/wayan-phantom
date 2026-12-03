import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import JsonLd from "../components/JsonLd";
import CatalogCard from "../components/CatalogCard";
import IndexPager from "../components/IndexPager";
import { getAllWork, getWorkPage } from "../data/work";
import { SITE_URL, SITE_NAME } from "../lib/seo";

type Props = { searchParams: Promise<{ page?: string }> };

function pageHref(page: number) {
  return page <= 1 ? "/work" : `/work?page=${page}`;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page: raw } = await searchParams;
  const requested = raw ? Number(raw) : 1;
  const result = getWorkPage(requested);
  const page = result?.page ?? 1;
  const title = page > 1 ? `Work — page ${page}` : "Work — Automation portfolio";
  const description =
    "Public n8n, Make, and Zapier automation by Wayan Phantom Megaditha: lead scoring, meeting follow-up, briefings, and Google Workspace zaps.";
  const url = `${SITE_URL}${pageHref(page)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — ${SITE_NAME}`,
      description,
      url,
    },
  };
}

export default async function WorkPage({ searchParams }: Props) {
  const { page: raw } = await searchParams;
  const requested = raw ? Number(raw) : 1;
  if (raw && !Number.isFinite(requested)) notFound();
  const result = getWorkPage(requested);
  if (!result) notFound();

  const all = getAllWork();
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
            {result.total} {result.total === 1 ? "workflow" : "workflows"} · Page {result.page} of{" "}
            {result.totalPages}
          </p>
        </header>

        <ul className={`catalog-grid${result.items.length < 3 ? " catalog-grid-center" : ""}`}>
          {result.items.map((item) => (
            <li key={item.slug}>
              <CatalogCard
                href={`/work/${item.slug}`}
                title={item.title}
                excerpt={item.description}
                badge={item.platform}
                date={item.publishedAt}
                image={item.cover}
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
