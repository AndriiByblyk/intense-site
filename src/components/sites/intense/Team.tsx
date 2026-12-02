import { IS_NY } from "./edition";
import { ArrowIcon } from "./ArrowIcon";
import { Garland } from "./season/Garland";
import { Decor } from "./motion/Decor";
import { SectionMark } from "./motion/SectionMark";
import { ScrollWords } from "./ScrollWords";
import { Carousel } from "./Carousel";
import { DOCTORS, STAFF, type Doctor, type StaffMember } from "./staff";

// One carousel: doctors first (tap opens details), then the staff
// (administrator, assistants) as plain cards without details.
// Card: colour portrait + name/role. Tap/click opens it: the photo changes to
// a second shot (another pose, B/W) and the facts slide up. Data in team.ts.
// Order (23 Nov 2026, user): administrator on the left, the head doctor in
// the centre (the start card), then the other doctors and the team.
const ORDER: readonly ({ doc: string } | { staff: string })[] = [
  { staff: "Медяник Олеся" },
  { doc: "payonk" },
  { doc: "kostenko" },
  { doc: "kolyadyuk" },
  { staff: "Деяк Володимир" },
  { staff: "Лучка Таїсія" },
  { staff: "Бондарчук Стас" },
];

function DoctorCard({ d }: { d: Doctor }) {
  return (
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
            loading="lazy"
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
  );
}

function StaffCard({ m }: { m: StaffMember }) {
  return (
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
  );
}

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
            {ORDER.map((o) => {
              if ("doc" in o) {
                const d = DOCTORS.find((x) => x.id === o.doc);
                return d ? <DoctorCard key={d.id} d={d} /> : null;
              }
              const m = STAFF.find((x) => x.name === o.staff);
              return m ? <StaffCard key={m.name} m={m} /> : null;
            })}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
