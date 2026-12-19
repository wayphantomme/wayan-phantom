import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "../data/posts";
import { formatDisplayDate } from "../lib/dates";
import TitleCover from "./TitleCover";

export function formatCatalogDate(iso: string) {
  return formatDisplayDate(iso, "short");
}

export default function CatalogCard({
  href,
  title,
  excerpt,
  badge,
  image,
  titleCover,
  meta,
  chips = [],
  priority = false,
  imageFit = "cover",
}: {
  href: string;
  title: string;
  excerpt: string;
  badge: string;
  image?: { src: string; alt: string };
  titleCover?: BlogPost;
  meta?: string;
  chips?: { label: string; href?: string }[];
  priority?: boolean;
  imageFit?: "cover" | "contain";
}) {
  return (
    <article className="catalog-card">
      <div className="catalog-media">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={960}
            height={540}
            className={imageFit === "contain" ? "catalog-img catalog-img-contain" : "catalog-img"}
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
            priority={priority}
          />
        ) : titleCover ? (
          <TitleCover post={titleCover} />
        ) : null}
        <span className="catalog-badge">{badge}</span>
      </div>
      <div className="catalog-body">
        <h2>
          <Link href={href} className="catalog-title">
            {title}
          </Link>
        </h2>
        <p>{excerpt}</p>
        {chips.length > 0 ? (
          <ul className="catalog-chips">
            {chips.map((chip) => (
              <li key={chip.label}>
                {chip.href ? (
                  <Link href={chip.href} className="chip chip-mini">
                    {chip.label}
                  </Link>
                ) : (
                  <span className="chip chip-mini">{chip.label}</span>
                )}
              </li>
            ))}
          </ul>
        ) : null}
        {meta ? <p className="catalog-meta">{meta}</p> : null}
      </div>
    </article>
  );
}
