import { IS_NY } from "./edition";
import { Garland } from "./season/Garland";
import { Decor } from "./motion/Decor";
import { rise, wordCount } from "./motion/Rise";
import { CompareReveal } from "./CompareReveal";
import { Carousel } from "./Carousel";
import { CASES } from "./cases";

export function Smile() {
  return (
    <section id="section-smiles-gallery" className="smile">
      <div className="container">
        <div className="smile__inner">
          {IS_NY && <Decor zone="smile" />}
          <div className="section-label section-label-smile ismile__label" data-reveal>
            <span>Галерея усмішок</span>
            <img decoding="async" src="/sites/intense/theme/images/arrow-grey-bottom.svg" alt="" />
          </div>
          <h2 className="smile__title ismile__title" data-reveal>
            <span>{rise("Кожна усмішка —")}</span>{" "}
            <span>{rise("окремий проєкт.", wordCount("Кожна усмішка —"))}</span>
          </h2>
          <div className="ismile__lead">
            <p>
              Ми детально плануємо в цифровому протоколі, де пацієнт бачить готовий результат ще до початку
              лікування. Враховуємо естетичні та функціональні потреби кожного пацієнта. А як саме — розповідає
              історія кейсу.
            </p>
          </div>
          {IS_NY && <Garland className="ny-garland--smile" seed={11} />}
          <Carousel name="smile" centreStart={1} clickToFront ignore=".cmp__handle, .smile-slide__btn" label="Галерея усмішок">
            {CASES.map((c, i) => (
              <div className="smile-card" key={c.id}>
                {/* phones: number + service name above the photo (the caption
                    below then carries only the description) */}
                <div className="case-head" aria-hidden="true">
                  <span className="case-cap__num">{String(i + 1).padStart(2, "0")}</span>
                  <strong className="case-cap__title">{c.title}</strong>
                </div>
                <CompareReveal
                  before={`/sites/intense/cases/case-${c.id}-before.webp`}
                  after={`/sites/intense/cases/case-${c.id}-after.webp`}
                  alt={c.title}
                />
                {/* Case caption: over the photo's top-left on desktop, under it on phones */}
                <div className="smile-slide__text case-cap">
                  <span className="case-cap__num">{String(i + 1).padStart(2, "0")}</span>
                  <strong className="case-cap__title">{c.title}</strong>
                  <span className="case-cap__text">{c.caption}</span>
                </div>
                {/* "Story" pill: gold ≡ mark, label, arrow. Opens the case story.
                    Only for cases the clinic has written a story for. */}
                {c.story && <button type="button" className="smile-slide__btn case-btn" data-modal={`modal-history-${i + 1}`}>
                  <span className="case-btn__mark" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="case-btn__label">Історія кейсу</span>
                  <span className="case-btn__arrow" aria-hidden="true">→</span>
                </button>}
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
