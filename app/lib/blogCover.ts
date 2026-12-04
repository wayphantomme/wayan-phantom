import type { BlogPost } from "../data/posts";

/** #1d1d1f on these backgrounds is well above 4.5:1. Muted #515154 is as well. */
export function blogCoverModel(post: BlogPost) {
  const background = post.category === "speaking" ? "#f3f0ea" : "#f5f5f7";
  return {
    title: post.title,
    kicker: eventKicker(post),
    background,
    wordmark: "wayanphantom",
  };
}

export function postSocialImage(post: BlogPost, siteUrl: string) {
  if (post.cover) return post.cover;
  return `${siteUrl}/blog/${post.slug}/opengraph-image`;
}

function eventKicker(post: BlogPost) {
  const event = post.event;
  if (!event) return undefined;
  const date = new Date(event.startDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Makassar",
  });
  let when = date;
  if (event.startDate.includes("T") && event.endDate.includes("T")) {
    const time = (iso: string) =>
      new Date(iso).toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: "Asia/Makassar",
      });
    when = `${date}, ${time(event.startDate)}–${time(event.endDate)} WITA`;
  }
  const place = [event.locationName, event.addressLocality, event.addressRegion].join(", ");
  return `${when} · ${place}`;
}
