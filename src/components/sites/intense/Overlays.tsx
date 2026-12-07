import { BookingForm } from "./BookingForm";
import { CASES } from "./cases";
import { IntenseLogo } from "./IntenseLogo";
import { ADDRESS_LINE, PHONE_E164, PHONE_LABEL } from "./contacts";
import { WindowFit } from "./WindowFit";

// Full-screen windows (7 Dec 2026, user): the booking window and the case-story
// window cover the whole screen, never scroll (WindowFit scales the type down
// when a screen is too short), and carry the INTENSE wordmark as a faint
// watermark. Open/close, Esc and the doctor preselect stay in theme/js/site.js,
// so the ids and the .modal-bg / .modal / .modal-close classes are kept.
function Watermark() {
  return (
    <div className="fwin__ghost" aria-hidden="true">
      <IntenseLogo intro={false} />
    </div>
  );
}

export function Overlays() {
  return (
    <>
  <WindowFit />
  <div className="modal-bg fwin-bg" id="modal">
    <div className="modal fwin fwin--bk" role="dialog" aria-modal="true" aria-labelledby="bm-title" data-fit>
      <Watermark />
      <div className="fwin__bar">
        <span className="fwin__brand" aria-hidden="true"><IntenseLogo intro={false} /></span>
        <div className="modal-close fwin__close" id="modal-close" aria-label="Закрити" role="button" tabIndex={0}>
          <span className="fwin__close-label">Закрити</span>
        </div>
      </div>
      <div className="fwin__body fwin-bk">
        <div className="fwin-bk__intro">
          <div className="bk__label">
            <span className="bk__mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            Запис на прийом
          </div>
          <h3 className="fwin-bk__title" id="bm-title">
            Скажіть зручний час для&nbsp;візиту
          </h3>
          <p className="fwin-bk__lead">Залиште контакти — адміністратор передзвонить, узгодить дату й підбере лікаря під ваш запит.</p>
          <dl className="fwin-bk__facts">
            <div>
              <dt>Телефон</dt>
              <dd><a href={`tel:${PHONE_E164}`}>{PHONE_LABEL}</a></dd>
            </div>
            <div>
              <dt>Адреса</dt>
              <dd>{ADDRESS_LINE}</dd>
            </div>
          </dl>
        </div>
        <div className="fwin-bk__panel">
          <BookingForm id="bm" source="modal" />
        </div>
      </div>
    </div>
  </div><div className="modal-bg" id="modal-success">
    <div className="modal success-modal">
      <div className="modal-close" id="modal-success-close" />
      <div className="success-modal__content">
        <h3 className="success-modal__title">
          <span>Дякуємо</span>
          <span>за довіру</span>
        </h3>
        <div className="success-modal__text">
          <b className="sl-bars" aria-hidden="true"><i /><i /><i /></b>
          <span>Наш Менеджер зв’яжеться з вами,</span>
          <span className="text-opacity">щоб підібрати зручний час консультації.</span>
        </div>
      </div>
    </div>
  </div>
  {CASES.map((c, i) => c.story && (
    <div className="modal-bg fwin-bg" id={`modal-history-${i + 1}`} key={c.id}>
      <div className="modal fwin fwin--story history-modal" role="dialog" aria-modal="true" aria-labelledby={`hm-${c.id}`} data-fit>
        <Watermark />
        <div className="fwin__bar">
          <span className="fwin__brand" aria-hidden="true"><IntenseLogo intro={false} /></span>
          <div className="modal-close modal-history-close fwin__close" aria-label="Закрити" role="button" tabIndex={0}>
            <span className="fwin__close-label">Закрити</span>
          </div>
        </div>
        <div className="fwin__body fst">
          <figure className="fst__media">
            <img src={`/sites/intense/cases/case-${c.id}-before.webp?v=1207a`} alt={`${c.title}: до лікування`} loading="lazy" decoding="async" />
            <img src={`/sites/intense/cases/case-${c.id}-after.webp?v=1207a`} alt={`${c.title}: після лікування`} loading="lazy" decoding="async" />
          </figure>
          <div className="fst__text">
            <div className="fst__head">
              <span className="fst__num">Кейс {String(i + 1).padStart(2, "0")}</span>
              <h3 className="fst__title" id={`hm-${c.id}`}>{c.title}</h3>
            </div>
            {c.story.facts && (
              <dl className="fst__facts">
                {c.story.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="fst__blocks">
              {(c.story.complaint ?? c.story.lead) && (
                <div className="fst__block">
                  <div className="fst__label">{c.story.complaint ? "Скарга" : "Історія кейсу"}</div>
                  <p>{c.story.complaint ?? c.story.lead}</p>
                </div>
              )}
              {c.story.findings && (
                <div className="fst__block">
                  <div className="fst__label">Що виявили</div>
                  <p>{c.story.findings}</p>
                </div>
              )}
              {(c.story.treatment ?? c.story.steps) && (
                <div className="fst__block fst__block--wide">
                  <div className="fst__label">{c.story.treatment ? "Лікування" : "Етапи"}</div>
                  <ol className="fst__steps">
                    {(c.story.treatment ?? c.story.steps)!.map((s) => <li key={s}>{s}</li>)}
                  </ol>
                </div>
              )}
            </div>
            <div className="fst__result">
              <div className="fst__label">Результат</div>
              <p>{c.story.result}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  ))}
  </>
  );
}
