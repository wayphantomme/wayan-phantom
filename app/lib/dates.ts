const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const LONG_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

/** Calendar date from the ISO string itself, so server and client never disagree. */
export function formatDisplayDate(iso: string, style: "short" | "long" = "short") {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!match) return iso;
  const months = style === "long" ? LONG_MONTHS : SHORT_MONTHS;
  const monthIndex = Number(match[2]) - 1;
  if (monthIndex < 0 || monthIndex > 11) return iso;
  return `${Number(match[3])} ${months[monthIndex]} ${match[1]}`;
}

export function clockTime(iso: string) {
  const match = /T(\d{2}):(\d{2})/.exec(iso);
  return match ? `${match[1]}:${match[2]}` : "";
}

/** Stable sitemap date. Date-only values stay on that UTC day. */
export function contentDate(iso: string) {
  const day = iso.slice(0, 10);
  return new Date(`${day}T00:00:00.000Z`);
}

export function latestContentDate(dates: string[]) {
  const newest = dates.reduce((best, value) => (value > best ? value : best));
  return contentDate(newest);
}
