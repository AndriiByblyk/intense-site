import { IS_NY } from "./edition";
import { ArrowIcon } from "./ArrowIcon";
import { Garland } from "./season/Garland";
import { Decor } from "./motion/Decor";
import { SectionMark } from "./motion/SectionMark";
import { ScrollWords } from "./ScrollWords";
import { Carousel } from "./Carousel";
import { DOCTORS, STAFF } from "./staff";

// One carousel: doctors first (tap opens details), then the staff
// (administrator, assistants) as plain cards without details.
// Card: colour portrait + name/role. Tap/click opens it: the photo changes to
// a second shot (another pose, B/W) and the facts slide up. Data in team.ts.
export function Team() {
  return (
    <section className="team" id="section-team">
      <div className="container">
        <div className="team__inner">
          <div className="team__top">
            {IS_NY && <Decor zone="team" />}
            <div className="section-label" data-reveal>
              <SectionMark />
              <span>Наші лікарі</span>
            </div>
            <ScrollWords
              className="team__title"
              text="Лікарі INTENSE працюють як одна команда: точність, естетика й відповідальність — на кожному етапі вашого лікування."
            />
          </div>
          {IS_NY && <Garland className="ny-garland--team" seed={19} />}
          <Carousel name="team" centreStart={1} morph clickToFront ignore=".dcard__book" label="Лікарі та команда INTENSE">
            {DOCTORS.map((d, i) => (
              <article
                key={d.id}
                className="team-card dcard"
                tabIndex={0}
                role="button"
                aria-expanded="false"
                aria-label={`${d.name}, ${d.role}: показати опис`}
              >
                {d.photo ? (
                  <>
                    <img
                      className="dcard__img dcard__img--main"
                      src={`/sites/intense/team/doc-${d.photo}.webp`}
                      alt={`${d.name}, ${d.role}`}
                      loading={i < 3 ? "eager" : "lazy"}
                      decoding="async"
                    />
                    <img
                      className="dcard__img dcard__img--alt"
                      src={`/sites/intense/team/doc-${d.photo}-alt.webp`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </>
                ) : (
                  <span className="dcard__mono" aria-hidden="true">
                    <span>{d.initials}</span>
                  </span>
                )}
                <span className="dcard__shade" aria-hidden="true" />
                <span className="dcard__toggle" aria-hidden="true">
                  <i />
                  <i />
                </span>
                <div className="dcard__body">
                  <p className="dcard__role">{d.role}</p>
                  <h4 className="dcard__name">{d.fullName}</h4>
                  <div className="dcard__more">
                    <div className="dcard__more-inner">
                      <ul className="dcard__facts">
                        {d.facts.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                      <button type="button" className="dcard__book" data-doctor={d.name}>
                        Записатися до лікаря <ArrowIcon className="dcard__book-arrow" size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
            {/* Staff after the doctors: same card, no details, not clickable */}
            {STAFF.map((m) => (
              <article key={m.name} className="team-card dcard dcard--staff" aria-label={`${m.name}, ${m.role}`}>
                {m.photo ? (
                  <img
                    className="dcard__img dcard__img--main"
                    src={`/sites/intense/team/${m.photo}`}
                    alt={`${m.name}, ${m.role}`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="dcard__mono" aria-hidden="true">
                    <span>{m.initials}</span>
                  </span>
                )}
                <span className="dcard__shade" aria-hidden="true" />
                <div className="dcard__body">
                  <p className="dcard__role">{m.role}</p>
                  <h4 className="dcard__name">{m.name}</h4>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
