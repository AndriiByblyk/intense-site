"use client";

import { useState } from "react";
import { DOCTORS } from "./staff";
import { PURPOSES } from "./purposes";
import { SEND_FAILED, sendBooking } from "./booking";
import { ArrowIcon } from "./ArrowIcon";

// The one booking form: the block before the footer AND the booking window
// (hero CTA, menu, footer, doctor cards) — 23 Nov 2026, so both look and
// behave the same. Labels above the fields, doctors with their
// specialisation, the same checks and thank-you state.
// A valid form goes to /api/booking → the reception chat in Telegram.
// The doctor select keeps name="doctor": site.js preselects it from a card.

type Errors = Partial<Record<"name" | "phone" | "purpose", string>>;

const PHONE_RE = /^\+?[\d\s()-]{9,18}$/;

export type BookingDefaults = { doctor?: string; purpose?: string };

export function BookingForm({ id, source, defaults }: { id: string; source: "block" | "modal"; defaults?: BookingDefaults }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const f = (k: string) => `${id}-${k}`;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("full-name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const purpose = String(data.get("purpose") ?? "");
    const next: Errors = {};
    if (name.length < 2) next.name = "Вкажіть, як до вас звертатися";
    if (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 9) next.phone = "Перевірте номер телефону";
    if (!purpose) next.purpose = "Оберіть мету візиту";
    setErrors(next);
    const firstBad = (["name", "phone", "purpose"] as const).find((k) => next[k]);
    if (firstBad) {
      document.getElementById(f(firstBad))?.focus();
      return;
    }
    setSending(true);
    setFailed(false);
    const ok = await sendBooking({
      kind: "booking",
      source,
      name,
      phone,
      purpose,
      doctor: String(data.get("doctor") ?? ""),
      website: String(data.get("website") ?? ""),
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

  if (sent)
    return (
      <div className="bk__done" role="status">
        <span className="bk__done-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
            <path pathLength={1} d="M5 12.5 10 17.5 19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="bk__done-title">Дякуємо, заявку прийнято</h3>
        <p className="bk__done-text">Адміністратор зателефонує вам у робочі години, щоб узгодити час візиту.</p>
        <button type="button" className="bk__again" onClick={() => setSent(false)}>
          Заповнити ще раз
        </button>
      </div>
    );

  return (
    <form className="bk__form" noValidate onSubmit={onSubmit} aria-label="Запис на прийом">
      <div className={`bk__field${errors.name ? " is-error" : ""}`}>
        <label htmlFor={f("name")}>Ім’я та прізвище</label>
        <input
          id={f("name")}
          name="full-name"
          type="text"
          autoComplete="name"
          placeholder="Як до вас звертатися"
          maxLength={120}
          aria-invalid={errors.name ? "true" : "false"}
          aria-describedby={errors.name ? f("name-err") : undefined}
          onInput={() => clear("name")}
        />
        {errors.name && (
          <span className="bk__err" id={f("name-err")}>
            {errors.name}
          </span>
        )}
      </div>
      <div className={`bk__field${errors.phone ? " is-error" : ""}`}>
        <label htmlFor={f("phone")}>Номер телефону</label>
        <input
          id={f("phone")}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+380 __ ___ __ __"
          maxLength={20}
          aria-invalid={errors.phone ? "true" : "false"}
          aria-describedby={errors.phone ? f("phone-err") : undefined}
          onInput={() => clear("phone")}
        />
        {errors.phone && (
          <span className="bk__err" id={f("phone-err")}>
            {errors.phone}
          </span>
        )}
      </div>
      <div className="bk__field bk__field--select">
        <label htmlFor={f("doctor")}>Лікар</label>
        <select id={f("doctor")} name="doctor" defaultValue={defaults?.doctor ?? ""}>
          <option value="" disabled hidden>
            Оберіть лікаря
          </option>
          <option value="Будь-який лікар">Будь-який — підберемо</option>
          {DOCTORS.map((d) => (
            <option key={d.id} value={d.name}>
              {`${d.name} — ${d.spec.toLowerCase()}`}
            </option>
          ))}
        </select>
      </div>
      <div className={`bk__field bk__field--select${errors.purpose ? " is-error" : ""}`}>
        <label htmlFor={f("purpose")}>Мета візиту</label>
        <select
          id={f("purpose")}
          name="purpose"
          required
          defaultValue={defaults?.purpose ?? ""}
          aria-invalid={errors.purpose ? "true" : "false"}
          aria-describedby={errors.purpose ? f("purpose-err") : undefined}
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
          <span className="bk__err" id={f("purpose-err")}>
            {errors.purpose}
          </span>
        )}
      </div>
      {/* honeypot: hidden from people, bots fill it */}
      <input className="bk__hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {failed && (
        <p className="bk__err bk__fail" role="alert">
          {SEND_FAILED}
        </p>
      )}
      <button type="submit" className="bk__submit" disabled={sending} aria-busy={sending}>
        <span>{sending ? "Надсилаємо…" : "Надіслати заявку"}</span>
        <ArrowIcon className="bk__submit-arrow" />
      </button>
    </form>
  );
}
