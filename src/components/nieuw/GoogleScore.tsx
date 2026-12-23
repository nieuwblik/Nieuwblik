import { REVIEWS } from "@/config/business";

/** De score op Google, klein: de G, de sterren en het aantal reviews, met een link naar het profiel. */
const GoogleScore = () => (
  <a href={REVIEWS.profielUrl} target="_blank" rel="noopener noreferrer" className="hn-google">
    <span className="review-g" aria-hidden="true" />
    <p>
      <strong>{REVIEWS.scoreLabel} op Google</strong>
      <span className="hn-review__sterren" aria-hidden="true" />
      <span className="hn-google__basis">op basis van {REVIEWS.aantalLabel}reviews</span>
    </p>
  </a>
);

export default GoogleScore;
