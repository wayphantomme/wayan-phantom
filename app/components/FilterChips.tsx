import Link from "next/link";

export type Chip = {
  slug: string;
  label: string;
  count: number;
};

export default function FilterChips({
  label,
  allHref,
  allCount,
  chips,
  active,
  hrefFor,
}: {
  label: string;
  allHref: string;
  allCount: number;
  chips: Chip[];
  active?: string;
  hrefFor: (slug: string) => string;
}) {
  return (
    <nav className="chip-row" aria-label={label}>
      <p className="chip-row-label">{label}</p>
      <ul>
        <li>
          <Link href={allHref} aria-current={active ? undefined : "true"} className="chip">
            All <span>{allCount}</span>
          </Link>
        </li>
        {chips.map((chip) => (
          <li key={chip.slug}>
            <Link
              href={hrefFor(chip.slug)}
              aria-current={active === chip.slug ? "true" : undefined}
              className="chip"
            >
              {chip.label} <span>{chip.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
