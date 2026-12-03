import Image from "next/image";
import Link from "next/link";
import { brandAssets } from "../data/assets";
import { site } from "../data/site";

export function formatCatalogDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function CatalogCard({
  href,
  title,
  excerpt,
  badge,
  date,
  image,
}: {
  href: string;
  title: string;
  excerpt: string;
  badge: string;
  date: string;
  image: { src: string; alt: string };
}) {
  return (
    <article className="catalog-card">
      <Link href={href} className="catalog-card-link">
        <div className="catalog-media">
          <Image
            src={image.src}
            alt={image.alt}
            width={960}
            height={540}
            className="catalog-img"
            sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 360px"
          />
          <span className="catalog-badge">{badge}</span>
        </div>
        <div className="catalog-body">
          <h2>{title}</h2>
          <p>{excerpt}</p>
          <div className="catalog-meta">
            <Image
              src={brandAssets.portraitAvatar}
              alt=""
              width={56}
              height={56}
              className="catalog-avatar"
            />
            <span>By {site.name}</span>
            <time dateTime={date}>{formatCatalogDate(date)}</time>
          </div>
          <span className="catalog-more">Read More &gt;</span>
        </div>
      </Link>
    </article>
  );
}
