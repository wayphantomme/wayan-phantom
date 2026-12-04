import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import MobileBackBar from "../../components/MobileBackBar";
import SiteFooter from "../../components/SiteFooter";
import JsonLd from "../../components/JsonLd";
import { getAllWork, getWork, publicHref, workNeighbors } from "../../data/work";
import { WORK_CATEGORIES, findCategory, tagSlug } from "../../data/taxonomy";
import { site } from "../../data/site";
import { SITE_URL, SITE_NAME } from "../../lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllWork().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) return {};
  const url = `${SITE_URL}/work/${item.slug}`;
  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: url },
    openGraph: {
      title: item.title,
      description: item.description,
      url,
      type: "article",
      publishedTime: item.publishedAt,
      images: [
        {
          url: item.cover.src,
          width: 1200,
          height: 675,
          alt: item.cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.description,
      images: [item.cover.src],
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) notFound();

  const href = publicHref(item);
  const { previous, next } = workNeighbors(item.slug);
  const url = `${SITE_URL}/work/${item.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: item.title,
    headline: item.title,
    description: item.description,
    datePublished: item.publishedAt,
    url,
    image: item.cover.src,
      keywords: [item.platform, ...item.tags].join(", "),
    creator: {
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(href ? { sameAs: href } : {}),
    ...(item.templateId ? { identifier: item.templateId } : {}),
  };

  return (
    <div className="lp">
      <JsonLd data={jsonLd} />
      <SiteHeader />
      <main id="content" className="lp-page">
        <MobileBackBar href={`/work?category=${item.category}`} label="Back to Work" />
        <div className="balanced-article">
        <article className="work-detail">
          <p className="blog-crumb">
            <Link href="/work">Work</Link>
            <span aria-hidden> / </span>
            <Link href={`/work?category=${item.category}`}>
              {findCategory(WORK_CATEGORIES, item.category)?.label}
            </Link>
          </p>
          <h1>{item.title}</h1>
          <p className="work-detail-meta">
            <Link href={`/work?platform=${item.platform}`} className="chip chip-mini">
              {item.platform}
            </Link>
            {item.templateId ? <span>Template {item.templateId}</span> : null}
          </p>
          <ul className="tag-list">
            {item.tags.map((tag) => (
              <li key={tag}>
                <Link href={`/work?tag=${tagSlug(tag)}`} className="chip">
                  {tag}
                </Link>
              </li>
            ))}
          </ul>
          <p className="work-problem">{item.problem}</p>
          <p className="work-lede">{item.description}</p>

          {item.screenshots.length > 0 ? (
            <div className="work-gallery">
              {item.screenshots.map((shot) => (
                <figure key={shot.src}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1400}
                    height={788}
                    className="work-shot"
                    sizes="(max-width: 860px) 100vw, 820px"
                    priority
                  />
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="work-cover-fallback" role="img" aria-label={`${item.platform} case study`}>
              {item.platform}
            </p>
          )}

          {item.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}

        </article>
        <aside className="work-aside" aria-label="About this workflow">
          <p className="work-credits">
            Built by {site.name} · n8n Verified Creator · {item.platform}
          </p>
          <p className="work-card-meta">{item.tools.join(" · ")}</p>
          {href ? (
            <a className="lp-btn" href={href} target="_blank" rel="noopener noreferrer">
              Open the public template
            </a>
          ) : (
            <p className="work-card-meta">Shown here as a case study. No public template link.</p>
          )}
        </aside>
        </div>

        <nav className="work-pager" aria-label="More work">
          {previous ? (
            <Link href={`/work/${previous.slug}`} rel="prev">
              Previous
              <span>{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/work/${next.slug}`} rel="next">
              Next
              <span>{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
