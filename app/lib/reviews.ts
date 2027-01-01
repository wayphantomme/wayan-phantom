import { googleReviews } from "../data/site";

const REVIEWS_URL = "https://wayanphantom.pages.dev/api/reviews";
const REVALIDATE_SECONDS = 21600;
const MAX_REVIEWS = 4;
const TRANSLATED_NOTE = "Translated from Indonesian by Google";

export type DisplayReview = {
  name: string;
  stars: number;
  text: string;
  note?: string;
};

export type DisplayReviews = {
  rating: string;
  summary: string;
  href: string;
  items: DisplayReview[];
};

type ApiReview = {
  name?: unknown;
  rating?: unknown;
  textOriginal?: unknown;
  textEnglish?: unknown;
};

type ApiPayload = {
  averageRating?: unknown;
  totalReviewCount?: unknown;
  reviews?: unknown;
};

function formatRating(value: number) {
  return value.toFixed(1);
}

function fallbackReviews(): DisplayReviews {
  return {
    rating: googleReviews.rating,
    summary: googleReviews.summary,
    href: googleReviews.href,
    items: googleReviews.items.map((item) => ({
      name: item.name,
      stars: item.stars,
      text: item.text,
      note: "note" in item ? item.note : undefined,
    })),
  };
}

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function getGoogleReviews(): Promise<DisplayReviews> {
  try {
    const response = await fetch(REVIEWS_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return fallbackReviews();

    const payload = (await response.json()) as ApiPayload;
    const averageRating = Number(payload.averageRating);
    const totalReviewCount = Number(payload.totalReviewCount);
    if (!Number.isFinite(averageRating) || !Number.isFinite(totalReviewCount)) {
      return fallbackReviews();
    }
    if (!Array.isArray(payload.reviews)) return fallbackReviews();

    const items = payload.reviews
      .map((entry) => {
        const review = entry as ApiReview;
        const name = asTrimmedString(review.name);
        const textEnglish = asTrimmedString(review.textEnglish);
        const textOriginal = asTrimmedString(review.textOriginal);
        const stars = Number(review.rating);
        if (!name || !textEnglish || !Number.isFinite(stars)) return null;
        const item: DisplayReview = {
          name,
          stars,
          text: textEnglish,
        };
        if (textEnglish !== textOriginal) item.note = TRANSLATED_NOTE;
        return item;
      })
      .filter((item): item is DisplayReview => item !== null)
      .slice(0, MAX_REVIEWS);

    if (items.length === 0) return fallbackReviews();

    return {
      rating: formatRating(averageRating),
      summary: `from ${totalReviewCount} reviews on Google`,
      href: googleReviews.href,
      items,
    };
  } catch {
    return fallbackReviews();
  }
}
