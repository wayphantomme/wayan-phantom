import { getGoogleReviews } from "../lib/reviews";

function Stars({ count }: { count: number }) {
  return (
    <span className="lp-review-stars" aria-label={`${count} stars`}>
      {Array.from({ length: count }, (_, index) => (
        <span key={index} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

export default async function GoogleReviews() {
  const reviews = await getGoogleReviews();

  return (
    <section id="reviews" className="lp-section lp-section-reviews">
      <div className="lp-section-head">
        <h2>Google reviews</h2>
        <p className="lp-review-summary">
          <strong>{reviews.rating}</strong>
          <Stars count={5} />
          <span>{reviews.summary}</span>
        </p>
      </div>
      <ul className="lp-review-list">
        {reviews.items.map((review) => (
          <li key={`${review.name}-${review.text.slice(0, 24)}`} className="lp-review-card">
            <div className="lp-review-meta">
              <strong>{review.name}</strong>
              <Stars count={review.stars} />
            </div>
            {review.note ? <p className="lp-review-note">{review.note}</p> : null}
            <p>{review.text}</p>
          </li>
        ))}
      </ul>
      <a
        className="lp-btn lp-btn-ghost"
        href={reviews.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read reviews on Google
      </a>
    </section>
  );
}
