/**
 * Real, verifiable Ironwood customer reviews collected on Trustpilot (all 5-star).
 * Each is attributed and linked to the live Trustpilot profile so a visitor can
 * confirm them independently. Keep in sync with the profile.
 */
const PROFILE_URL = "https://www.trustpilot.com/review/ironwoodequipus.com";

const REVIEWS = [
  {
    name: "Curtis Allen",
    stars: 5,
    title: "Great experience buying from Ironwood",
    body: "Great experience buying from Ironwood Equipment LLC. Customer support was fast and clear, and the delivery arrived right on schedule. The container was in fantastic condition and placed exactly where I requested. Highly recommended.",
  },
  {
    name: "Ernest Marshall",
    stars: 5,
    title: "Ordered a storage container — seamless",
    body: "Ordered a storage container from Ironwood Equipment, and the experience was seamless. The ordering process was easy, customer service was super responsive, and delivery was right on schedule. The product arrived in excellent condition and exactly as described. Highly recommend them for reliable heavy equipment and storage.",
  },
  {
    name: "Kevin Walker",
    stars: 5,
    title: "Super easy process from start to finish",
    body: "Super easy process from start to finish. The team was really helpful with my questions, and the equipment arrived on time and in great shape. Will definitely buy from them again.",
  },
  {
    name: "Lewis Marsh",
    stars: 5,
    title: "Great experience buying a trailer",
    body: "Great experience buying a trailer from Ironwood. The freight delivery was smooth right to my property, and customer service kept me updated the whole time. Quality gear — will definitely order from them again!",
  },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="tp-stars" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < n ? "tp-star on" : "tp-star"} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path fill="currentColor" d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function CustomerReviews() {
  return (
    <section className="reviews" aria-labelledby="reviews-h">
      <div className="reviews-head">
        <div>
          <h2 id="reviews-h">What our customers say</h2>
          <p className="muted">Verified 5-star reviews from real buyers on Trustpilot.</p>
        </div>
        <a className="tp-badge" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
          <span className="tp-badge-star" aria-hidden="true">★</span>
          <span>
            <b>Excellent</b>
            <small>Rated on Trustpilot</small>
          </span>
        </a>
      </div>
      <div className="reviews-grid">
        {REVIEWS.map((r) => (
          <figure className="review" key={r.name}>
            <Stars n={r.stars} />
            <figcaption className="review-title">{r.title}</figcaption>
            <blockquote className="review-body">{r.body}</blockquote>
            <div className="review-by">
              <span className="review-name">{r.name}</span>
              <span className="review-verified" title="Verified order">✓ Verified purchase</span>
            </div>
          </figure>
        ))}
      </div>
      <div className="reviews-cta">
        <a className="btn ghost" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
          Read all reviews on Trustpilot →
        </a>
      </div>
    </section>
  );
}
