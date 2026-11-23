"use client";

import { IS_NY } from "./edition";
import { Ribbon } from "./season/Ornaments";
import { riseWords } from "./motion/Rise";
import { useState } from "react";
import { IntenseLogo } from "./IntenseLogo";
import { DOCTORS } from "./staff";
import { SEND_FAILED, sendBooking } from "./booking";

// Booking card before the footer (23 Nov 2026 redesign: new title and lead,
// three "what's next" steps + hours on the left, doctor chosen from cards
// that show each doctor's specialisation). Own markup (bk-*) instead of the theme's
// contact-form classes, so the theme's form rules don't fight it.
// A valid form goes to /api/booking → the reception chat in Telegram.
const PURPOSES = [
  "Консультація",
  "Профілактика та пародонтологічне лікування",
  "Ортопедичне лікування",
  "Терапевтичне лікування",
  "Ендодонтичне лікування",
  "Ортодонтичне лікування",
  "Хірургічне лікування",
  "Обстеження та діагностика",
  "Лікування м’язової та суглобової дисфункції",
  "Не впевнений/-а, що саме мені потрібно",
];

// What happens after the form: three short steps under the lead.
const STEPS = [
  { title: "Заявка", text: "Ім’я та телефон — це хвилина." },
  { title: "Дзвінок", text: "Узгодимо дату, час і лікаря." },
  { title: "Візит", text: "Огляд, сканування і чіткий план." },
];

type Errors = Partial<Record<"name" | "phone" | "purpose", string>>;

const PHONE_RE = /^\+?[\d\s()-]{9,18}$/;

export function Advice() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("full-name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const purpose = String(f.get("purpose") ?? "");
    const next: Errors = {};
    if (name.length < 2) next.name = "Вкажіть, як до вас звертатися";
    if (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 9) next.phone = "Перевірте номер телефону";
    if (!purpose) next.purpose = "Оберіть мету візиту";
    setErrors(next);
    const firstBad = (["name", "phone", "purpose"] as const).find((k) => next[k]);
    if (firstBad) {
      document.getElementById(`bk-${firstBad}`)?.focus();
      return;
    }
    setSending(true);
    setFailed(false);
    const ok = await sendBooking({
      kind: "booking",
      source: "block",
      name,
      phone,
      purpose,
      doctor: String(f.get("doctor") ?? ""),
      website: String(f.get("website") ?? ""),
    });
    setSending(false);
    if (!ok) {
      setFailed(true);
      return;
    }
    form.reset();
    setSent(true);
  };

  const clear = (k: keyof Errors) => errors[k] && setErrors((x) => ({ ...x, [k]: undefined }));

  return (
    <section className="iadvice bk" id="section-booking">
      <div className="iadvice__ghost" aria-hidden="true">
        <IntenseLogo intro={false} />
      </div>
      <div className="container">
        <div className="bk__card" data-reveal>
          {IS_NY && <Ribbon className="ny-ribbon--bk" />}
          <div className="bk__intro">
            <div className="bk__label">
              <span className="bk__mark" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              Запис на прийом
            </div>
            <h2 className="bk__title">{riseWords("Оберіть зручний час для візиту")}</h2>
            <p className="bk__lead">
              Залиште контакти — адміністратор передзвонить, узгодить дату й підбере лікаря під ваш запит.
            </p>
            <ol className="bk__steps">
              {STEPS.map((st, i) => (
                <li key={st.title}>
                  <span className="bk__step-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="bk__step-title">{st.title}</span>
                  <span className="bk__step-text">{st.text}</span>
                </li>
              ))}
            </ol>
            <p className="bk__hours">Пн–Пт 9:00–19:00 · Сб 9:00–17:00 · Нд вихідний</p>
          </div>

          <div className="bk__panel">
            {sent ? (
              <div className="bk__done" role="status">
                <span className="bk__done-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
                    <path
                      pathLength={1}
                      d="M5 12.5 10 17.5 19 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3 className="bk__done-title">Дякуємо, заявку прийнято</h3>
                <p className="bk__done-text">Адміністратор зателефонує вам у робочі години, щоб узгодити час візиту.</p>
                <button type="button" className="bk__again" onClick={() => setSent(false)}>
                  Заповнити ще раз
                </button>
              </div>
            ) : (
              <form className="bk__form" noValidate onSubmit={onSubmit} aria-label="Запис на прийом">
                <div className="bk__row">
                  <div className={`bk__field${errors.name ? " is-error" : ""}`}>
                    <label htmlFor="bk-name">Ім’я та прізвище</label>
                    <input
                      id="bk-name"
                      name="full-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Як до вас звертатися"
                      maxLength={120}
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={errors.name ? "bk-name-err" : undefined}
                      onInput={() => clear("name")}
                    />
                    {errors.name && (
                      <span className="bk__err" id="bk-name-err">
                        {errors.name}
                      </span>
                    )}
                  </div>
                  <div className={`bk__field${errors.phone ? " is-error" : ""}`}>
                    <label htmlFor="bk-phone">Номер телефону</label>
                    <input
                      id="bk-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+380 __ ___ __ __"
                      maxLength={20}
                      aria-invalid={errors.phone ? "true" : "false"}
                      aria-describedby={errors.phone ? "bk-phone-err" : undefined}
                      onInput={() => clear("phone")}
                    />
                    {errors.phone && (
                      <span className="bk__err" id="bk-phone-err">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>
                <fieldset className="bk__field bk__doctors">
                  <legend>Лікар</legend>
                  <div className="bk__doc-grid">
                    {[
                      {
                        id: "any",
                        name: "",
                        label: "Будь-який лікар",
                        spec: "Підберемо під ваш запит",
                        initials: "",
                        photo: undefined as string | undefined,
                      },
                      ...DOCTORS.map((d) => ({
                        id: d.id,
                        name: d.name,
                        label: d.name,
                        spec: d.spec,
                        initials: d.initials,
                        photo: d.photo,
                      })),
                    ].map((d) => (
                      <label key={d.id} className="bk__doc">
                        <input type="radio" name="doctor" value={d.name} defaultChecked={d.id === "any"} />
                        <span className="bk__doc-ava" aria-hidden="true">
                          {d.photo ? (
                            <img
                              src={`/sites/intense/team/doc-${d.photo}.webp`}
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                          ) : d.initials ? (
                            d.initials
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              width="18"
                              height="18"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            >
                              <path d="M4 7h16M4 12h11M4 17h7" />
                            </svg>
                          )}
                        </span>
                        <span className="bk__doc-text">
                          <span className="bk__doc-name">{d.label}</span>
                          <span className="bk__doc-spec">{d.spec}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className={`bk__field bk__field--select${errors.purpose ? " is-error" : ""}`}>
                  <label htmlFor="bk-purpose">Мета візиту</label>
                  <select
                    id="bk-purpose"
                    name="purpose"
                    required
                    defaultValue=""
                    aria-invalid={errors.purpose ? "true" : "false"}
                    aria-describedby={errors.purpose ? "bk-purpose-err" : undefined}
                    onChange={() => clear("purpose")}
                  >
                    <option value="" disabled>
                      Оберіть напрям
                    </option>
                    {PURPOSES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  {errors.purpose && (
                    <span className="bk__err" id="bk-purpose-err">
                      {errors.purpose}
                    </span>
                  )}
                </div>
                {/* honeypot: hidden from people, bots fill it */}
                <input
                  className="bk__hp"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                {failed && (
                  <p className="bk__err bk__fail" role="alert">
                    {SEND_FAILED}
                  </p>
                )}
                <button type="submit" className="bk__submit" disabled={sending} aria-busy={sending}>
                  <span>{sending ? "Надсилаємо…" : "Надіслати заявку"}</span>
                  <span className="bk__submit-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
