"use client";

import { useEffect } from "react";
import { SEND_FAILED, sendBooking } from "./booking";

const BASE = "/sites/intense/theme";

// Forked theme scripts: modals, form helpers, card toggles (no sliders).
const SCRIPTS = [
  `${BASE}/js/site.js`,
  `${BASE}/js/theme.js`,
];

function load(src: string) {
  return new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.async = false;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(el);
  });
}

export function SiteScripts({ version }: { version: string }) {
  // The booking modal keeps the theme's Contact Form 7 markup; we validate
  // it here and send it to /api/booking (→ reception chat in Telegram).
  // Own effect: the script-loading one below runs once per page and returns
  // early on React's dev double-run, which would drop this listener.
  useEffect(() => {
    const onSubmit = (e: Event) => {
      const form = e.target as HTMLFormElement;
      if (!form.closest(".wpcf7")) return;
      e.preventDefault();
      void sendModal(form);
    };
    document.addEventListener("submit", onSubmit);
    return () => document.removeEventListener("submit", onSubmit);
  }, []);

  useEffect(() => {
    if ((window as unknown as { __intenseInit?: boolean }).__intenseInit) return;
    (window as unknown as { __intenseInit?: boolean }).__intenseInit = true;

    (async () => {
      for (const src of SCRIPTS) await load(`${src}?v=${version}`);
      // The theme scripts bootstrap on DOMContentLoaded, which has already
      // fired by the time React hydrates — replay it once.
      window.dispatchEvent(new Event("DOMContentLoaded"));
    })().catch(console.error);
  }, [version]);

  return null;
}

const MODAL_PHONE = /^(\s*)?(\+)?([- _():=+]?\d[- _():=+]?){9,14}(\s*)?$/;

async function sendModal(form: HTMLFormElement) {
  if (form.dataset.busy) return;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement | HTMLSelectElement | null;
  const rowOf = (el: Element) => (el.tagName === "SELECT" ? el.parentElement?.parentElement : el.parentElement);

  form.querySelectorAll(".row-data--error").forEach((el) => el.classList.remove("row-data--error"));
  form.querySelectorAll(".field-error-tip").forEach((el) => el.remove());
  const flag = (el: Element | null, message: string) => {
    if (!el) return;
    rowOf(el)?.classList.add("row-data--error");
    const tip = document.createElement("span");
    tip.className = "field-error-tip";
    tip.textContent = message;
    el.insertAdjacentElement("afterend", tip);
  };

  const name = field("full-name")?.value.trim() ?? "";
  const phone = field("phone")?.value.trim() ?? "";
  const purpose = field("purpose")?.value ?? "";
  const bad: [Element | null, string][] = [];
  if (name.length < 2) bad.push([field("full-name"), "Вкажіть, як до вас звертатися"]);
  if (!MODAL_PHONE.test(phone)) bad.push([field("phone"), "Перевірте номер телефону"]);
  if (!purpose) bad.push([field("purpose"), "Оберіть мету візиту"]);
  if (bad.length) {
    bad.forEach(([el, m]) => flag(el, m));
    (bad[0][0] as HTMLElement | null)?.focus();
    return;
  }

  const buttons = form.querySelectorAll<HTMLButtonElement>("button[type=submit]");
  form.dataset.busy = "1";
  buttons.forEach((b) => (b.disabled = true));
  const ok = await sendBooking({
    kind: "booking",
    source: "modal",
    name,
    phone,
    purpose,
    doctor: field("doctor")?.value ?? "",
  });
  delete form.dataset.busy;
  buttons.forEach((b) => (b.disabled = false));

  if (!ok) {
    flag(form.querySelector(".form__btns .group-btns"), SEND_FAILED);
    return;
  }
  form.reset();
  (window as unknown as { intenseBookingSent?: () => void }).intenseBookingSent?.();
}
