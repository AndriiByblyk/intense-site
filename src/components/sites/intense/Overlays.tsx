import { BookingForm } from "./BookingForm";
import { CASES } from "./cases";

export function Overlays() {
  return (
    <>
<div className="modal-bg" id="modal">
    {/* Booking window (hero CTA, menu, footer, doctor cards): the same form
        and look as the booking block — BookingForm, 23 Nov 2026. Open/close,
        Esc and doctor preselect stay in theme/js/site.js. */}
    <div className="modal modal--bk" role="dialog" aria-modal="true" aria-labelledby="bm-title">
      <div className="bk__label">
        <span className="bk__mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        Запис на прийом
      </div>
      <h3 className="bk__title bk__title--modal" id="bm-title">
        Скажіть зручний час для візиту
      </h3>
      <p className="bk__lead">Залиште контакти — адміністратор передзвонить, узгодить дату й підбере лікаря під ваш запит.</p>
      <BookingForm id="bm" source="modal" />
      <div className="modal-close" id="modal-close" aria-label="Закрити" role="button" tabIndex={0} />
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
    <div className="modal-bg" id={`modal-history-${i + 1}`} key={c.id}>
      <div className="modal history-modal">
        <div className="modal-close modal-history-close" />
        <div className="history-modal__content">
          <h3 className="history-modal__title">{c.title}</h3>
          {c.story.facts && (
            <dl className="history-modal__facts">
              {c.story.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="history-modal__scroll-wrapper">
            <div className="history-modal__text">
              {(c.story.complaint ?? c.story.lead) && (
                <div className="history-modal__block">
                  <div className="history-modal__block-label">
                    <span>{c.story.complaint ? "скарга" : "історія кейсу"}</span>
                  </div>
                  <p>{c.story.complaint ?? c.story.lead}</p>
                </div>
              )}
              {c.story.findings && (
                <div className="history-modal__block">
                  <div className="history-modal__block-label">
                    <span>що виявили</span>
                  </div>
                  <p>{c.story.findings}</p>
                </div>
              )}
              {(c.story.treatment ?? c.story.steps) && (
                <div className="history-modal__block">
                  <div className="history-modal__block-label">
                    <span>{c.story.treatment ? "лікування" : "етапи"}</span>
                  </div>
                  <ol className="history-modal__steps">
                    {(c.story.treatment ?? c.story.steps)!.map((s) => <li key={s}>{s}</li>)}
                  </ol>
                </div>
              )}
              <div className="history-modal__block history-modal__block--result">
                <div className="history-modal__block-label">
                  <span>результат</span>
                </div>
                <p>{c.story.result}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ))}
  </>
  );
}
