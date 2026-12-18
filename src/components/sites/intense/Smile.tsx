import { IS_NY } from "./edition";
import { SectionMark } from "./motion/SectionMark";
import { Garland } from "./season/Garland";
import { Decor } from "./motion/Decor";
import { rise, wordCount } from "./motion/Rise";
import { SmileCases } from "./SmileCases";

export function Smile() {
  return (
    <section id="section-smiles-gallery" className="smile">
      <div className="container">
        <div className="smile__inner">
          {IS_NY && <Decor zone="smile" />}
          <div className="section-label section-label-smile ismile__label" data-reveal>
            <SectionMark />
            <span>Галерея усмішок</span>
          </div>
          <h2 className="smile__title ismile__title" data-reveal>
            <span>{rise("Кожна усмішка —")}</span>{" "}
            <span className="ttl-accent">{rise("окремий проєкт.", wordCount("Кожна усмішка —"))}</span>
          </h2>
          <div className="ismile__lead">
            <p>
              Ми детально плануємо в цифровому протоколі, де пацієнт бачить готовий результат ще до початку
              лікування. Враховуємо естетичні та функціональні потреби кожного пацієнта. А як саме — розповідає
              історія кейсу.
            </p>
          </div>
          {IS_NY && <Garland className="ny-garland--smile" seed={11} />}
          <SmileCases />
        </div>
      </div>
    </section>
  );
}
