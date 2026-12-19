import type { BlogPost } from "../data/posts";
import { clockTime, formatDisplayDate } from "./dates";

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
  const date = formatDisplayDate(event.startDate, "short");
  let when = date;
  const start = clockTime(event.startDate);
  const end = clockTime(event.endDate);
  if (start && end) {
    when = `${date}, ${start}–${end} WITA`;
  }
  const place = [event.locationName, event.addressLocality, event.addressRegion].join(", ");
  return `${when} · ${place}`;
}
