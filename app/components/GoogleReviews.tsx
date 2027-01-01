import { googleReviews } from "../data/site";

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

export default function GoogleReviews() {
  return (
    <section id="reviews" className="lp-section lp-section-reviews">
      <div className="lp-section-head">
        <h2>Google reviews</h2>
        <p className="lp-review-summary">
          <strong>{googleReviews.rating}</strong>
          <Stars count={5} />
          <span>{googleReviews.summary}</span>
        </p>
      </div>
      <ul className="lp-review-list">
        {googleReviews.items.map((review) => (
          <li key={review.name} className="lp-review-card">
            <div className="lp-review-meta">
              <strong>{review.name}</strong>
              <Stars count={review.stars} />
            </div>
            {"note" in review && review.note ? (
              <p className="lp-review-note">{review.note}</p>
            ) : null}
            <p>{review.text}</p>
          </li>
        ))}
      </ul>
      <a
        className="lp-btn lp-btn-ghost"
        href={googleReviews.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read reviews on Google
      </a>
    </section>
  );
}
