import { IS_NY } from "./edition";
import { SITE } from "@/app/site";
import { Garland } from "./season/Garland";
import { HeroVideo } from "./HeroVideo";
import { MagneticButton } from "./MagneticButton";
import { HeroMessengers } from "./HeroMessengers";
import { GoldDust } from "./season/GoldDust";

// Hero copy condensed from the clinic's Instagram "Про нас" story.
const HEADLINE = "Естетична і функціональна стоматологія".split(" ");

export function Hero() {
  return (
    <>
      <section className="main ihero" id="top">
        <div className="container">
          <div className="main__inner">
            <div className="main-top">
              <div className="left ihero__left">
                {IS_NY && (
                  <p className="ihero__season">
                    <span className="ny-star" aria-hidden="true" />
                    З Різдвом і Новим роком
                  </p>
                )}
                <h1 className="ihero__title">
                  {HEADLINE.map((w, i) => (
                    <span
                      key={i}
                      className={`ihero__w${w === "і" ? " ihero__w--and" : ""}`}
                      style={{ "--i": i } as React.CSSProperties}
                    >
                      <span>{w}</span>
                    </span>
                  )).flatMap((el, i) => (i === 0 ? [el] : [" ", el]))}
                </h1>
              </div>
            </div>
            {/* bottom row: the grey line (left, at the very bottom) + CTA and the
                messengers button (right) — 23 Nov 2026 */}
            <div className="main-bottom ihero__bottom">
              <p className="ihero__sub">
                Комплексний підхід до здоров’я кожного пацієнта. Плануємо кожен етап наперед — щоб результат був
                передбачуваним і природним.
              </p>
              <div className="ihero__actions">
                {/* address above the CTA; steps aside while the messengers list is open */}
                <a className="ihero__addr" href={SITE.maps} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  м. Ужгород, вул. Закарпатська, 22
                </a>
                <div className="main__btns-container ihero__cta">
                  <MagneticButton>Запланувати консультацію</MagneticButton>
                  <HeroMessengers />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="hero">
        <HeroVideo />
        {IS_NY && (
          <>
            <GoldDust />
            <Garland className="ny-garland--hero" seed={3} />
          </>
        )}
      </div>
    </>
  );
}
