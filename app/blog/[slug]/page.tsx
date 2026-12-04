import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import JsonLd from "../../components/JsonLd";
import { getAllPosts, getPost, postsInCategory, readingMinutes } from "../../data/posts";
import { POST_CATEGORIES, findCategory, tagSlug } from "../../data/taxonomy";
import CatalogCard, { formatCatalogDate } from "../../components/CatalogCard";
import MobileBackBar from "../../components/MobileBackBar";
import TitleCover from "../../components/TitleCover";
import { postSocialImage } from "../../lib/blogCover";
import { SITE_URL, SITE_NAME } from "../../lib/seo";
import { links, site } from "../../data/site";
import { brandAssets } from "../../data/assets";

type Props = { params: Promise<{ slug: string }> };

function headingId(heading: string, index: number) {
  return `section-${index}-${heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [SITE_NAME],
      ...(post.cover
        ? {
            images: [
              {
                url: post.cover,
                width: 1200,
                height: 675,
                alt: post.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      ...(post.cover ? { images: [post.cover] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const toc = post.content
    .map((block, i) =>
      block.heading
        ? { id: headingId(block.heading, i), label: block.heading }
        : null
    )
    .filter(Boolean) as { id: string; label: string }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: {
      "@type": "Person",
      name: "Wayan Phantom Megaditha",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: url,
    keywords: post.tags.join(", "),
    articleSection: findCategory(POST_CATEGORIES, post.category)?.label,
    image: postSocialImage(post, SITE_URL),
  };

  const eventLd = post.event
    ? {
        "@context": "https://schema.org",
        "@type": "Event",
        name: post.event.name,
        startDate: post.event.startDate,
        endDate: post.event.endDate,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        url: post.event.url,
        image: postSocialImage(post, SITE_URL),
        description: post.description,
        location: {
          "@type": "Place",
          name: post.event.locationName,
          address: {
            "@type": "PostalAddress",
            addressLocality: post.event.addressLocality,
            addressRegion: post.event.addressRegion,
            addressCountry: "ID",
          },
        },
        performer: {
          "@type": "Person",
          name: site.name,
          jobTitle: site.role,
          url: SITE_URL,
        },
      }
    : null;

  const dateLabel = new Date(post.date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="lp">
      <JsonLd data={eventLd ? [jsonLd, eventLd] : jsonLd} />
      <SiteHeader />
      <main id="content" className="blog-post">
        <MobileBackBar
          href={`/blog?category=${post.category}`}
          label="Back to Blog"
          toc
        />
        <section className="blog-hero" aria-labelledby="blog-title">
          <div className="blog-hero-inner lp-split">
            <div>
              <p className="blog-crumb">
                <Link href="/blog">Blog</Link>
                <span aria-hidden> / </span>
                <Link href={`/blog?category=${post.category}`}>
                  {findCategory(POST_CATEGORIES, post.category)?.label}
                </Link>
              </p>
              <h1 id="blog-title">{post.title}</h1>
              <p className="blog-lede">{post.description}</p>
              <div className="blog-meta">
                <span className="catalog-badge catalog-badge-inline">
                  {findCategory(POST_CATEGORIES, post.category)?.label}
                </span>
                <time dateTime={post.date}>{dateLabel}</time>
                <span>
                  {readingMinutes(post)} min read
                </span>
              </div>
              <ul className="tag-list">
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <Link href={`/blog?tag=${tagSlug(tag)}`} className="chip">
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {post.cover ? (
              <Image
                src={post.cover}
                alt={post.title}
                width={960}
                height={540}
                className="blog-hero-cover"
                priority
              />
            ) : (
              <TitleCover post={post} size="hero" />
            )}
          </div>
        </section>

        <div className="blog-body">
          <article className="blog-prose">
            {post.content.map((block, i) => {
              const isLead = i === 0 && !block.heading;
              return (
                <section
                  key={i}
                  id={block.heading ? headingId(block.heading, i) : undefined}
                >
                  {block.heading ? <h2>{block.heading}</h2> : null}
                  <p
                    className={isLead ? "blog-dropcap" : undefined}
                    dangerouslySetInnerHTML={{ __html: block.body }}
                  />
                </section>
              );
            })}

            <div className="blog-inline-cta">
              <p>Need this built for your stack?</p>
              <a
                className="lp-btn"
                href={links.calendly}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a call
              </a>
            </div>
          </article>

          <aside className="blog-aside" aria-label="Article sidebar">
            {toc.length > 0 ? (
              <nav id="on-this-page" className="blog-toc" aria-label="On this page">
                <p className="blog-aside-label">On this page</p>
                <ol>
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.label}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}

            <div className="blog-author">
              <Image
                src={brandAssets.portraitAvatar}
                alt={site.name}
                width={104}
                height={104}
                className="blog-author-img"
              />
              <div>
                <p className="blog-author-name">{site.name}</p>
                <p className="blog-author-role">{site.role}</p>
              </div>
            </div>

            <div className="blog-aside-card">
              <p className="blog-aside-label">Next step</p>
              <p>Map the painful weekly work in a short call, then decide what to automate first.</p>
              <a
                className="blog-aside-btn"
                href={links.calendly}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a call
              </a>
            </div>
          </aside>
        </div>
        {(() => {
          const more = postsInCategory(post.category, post.slug).slice(0, 3);
          const label = findCategory(POST_CATEGORIES, post.category)?.label ?? "this category";
          if (!more.length) return null;
          return (
            <section className="more-in" aria-labelledby="more-in-heading">
              <h2 id="more-in-heading">More in {label}</h2>
              <ul className="catalog-grid">
                {more.map((item) => (
                  <li key={item.slug}>
                    <CatalogCard
                      href={`/blog/${item.slug}`}
                      title={item.title}
                      excerpt={item.description}
                      badge={label}
                      image={item.cover ? { src: item.cover, alt: item.title } : undefined}
                      titleCover={item.cover ? undefined : item}
                      meta={`${formatCatalogDate(item.date)} · ${readingMinutes(item)} min read`}
                    />
                  </li>
                ))}
              </ul>
            </section>
          );
        })()}
      </main>
      <SiteFooter />
    </div>
  );
}
