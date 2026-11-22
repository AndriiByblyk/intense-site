import { SectionMark } from "./motion/SectionMark";
import { rise } from "./motion/Rise";
import { Carousel } from "./Carousel";
import { ReviewText } from "./ReviewText";
import { GOOGLE_REVIEWS, REVIEWS } from "./reviewsData";

// Patient reviews (between the smile gallery and the doctors).
// Head: section label + title on the left, the Google rating on the right.
// Below: review cards in the native Carousel; long texts are clamped and open
// in place ("Читати повністю").
function Stars({ value = 5, className = "" }: { value?: number; className?: string }) {
  return (
    <span className={`rv-stars ${className}`} role="img" aria-label={`${value} з 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" className={i < value ? undefined : "is-off"}>
          <path d="M10 1.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.8l5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}

export function Reviews() {
  return (
    <section className="reviews" id="section-reviews">
      <div className="container">
        <div className="rv-head">
          <div className="rv-head__text">
            <div className="section-label" data-reveal>
              <SectionMark />
              <span>Відгуки пацієнтів</span>
            </div>
            <h2 className="rv-head__title" data-reveal>
              {rise("Довіра, яку чути в кожному відгуку")}
            </h2>
          </div>
          <a className="rv-score" href={GOOGLE_REVIEWS.url} target="_blank" rel="noopener noreferrer">
            <span className="rv-score__num">{GOOGLE_REVIEWS.rating}</span>
            <span className="rv-score__side">
              <Stars />
              <span className="rv-score__count">{GOOGLE_REVIEWS.count} відгуків у Google</span>
              <span className="rv-score__link">
                Усі відгуки <span aria-hidden="true">↗</span>
              </span>
            </span>
          </a>
        </div>
        <Carousel name="reviews" label="Відгуки пацієнтів">
          {REVIEWS.map((r) => (
            <figure className="rv-card" key={r.name}>
              <div className="rv-card__top">
                <Stars value={r.stars} className="rv-stars--sm" />
                <span className="rv-card__src">Google</span>
              </div>
              <blockquote className="rv-card__quote">
                <ReviewText text={r.text} />
              </blockquote>
              {r.reply && (
                <div className="rv-card__reply">
                  <span className="rv-card__reply-label">Відповідь клініки</span>
                  <p>{r.reply}</p>
                </div>
              )}
              <figcaption className="rv-card__who">
                <span className="rv-card__avatar" aria-hidden="true">
                  {r.name.charAt(0)}
                </span>
                <span className="rv-card__name">{r.name}</span>
                {r.doctor && <span className="rv-card__doc">Лікар: {r.doctor}</span>}
              </figcaption>
            </figure>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
