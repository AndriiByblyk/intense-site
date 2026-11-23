import { IS_NY } from "./edition";
import { GoldDust } from "./season/GoldDust";
import { Garland } from "./season/Garland";
import { rise } from "./motion/Rise";
import { IntenseLogo } from "./IntenseLogo";
import { MagneticButton } from "./MagneticButton";
import { ContactButton } from "./ContactButton";
import { NAV } from "./nav";

// Intense footer. Address and the facade photo link to the clinic's Google Maps
// place; hours are from that place. TODO: phone, email, Telegram, legal links — the user will
// supply them.
const MAPS = "https://maps.app.goo.gl/ChBApg1Pt53UEsAU9";
const INSTAGRAM = "https://www.instagram.com/intense.dental.clinic";

// Contact icons. Only Instagram is known; the rest get their href when the
// clinic sends the number / email (tel:, mailto:, viber://chat?number=,
// https://t.me/…, https://wa.me/…).
type ContactId = "instagram" | "phone" | "email" | "viber" | "telegram" | "whatsapp";
const CONTACTS: { id: ContactId; label: string; href?: string }[] = [
  { id: "phone", label: "Телефон" },
  { id: "instagram", label: "Instagram", href: INSTAGRAM },
  { id: "telegram", label: "Telegram" },
  { id: "viber", label: "Viber" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "email", label: "Email" },
];

function ContactIcon({ id }: { id: ContactId }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (id) {
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M5.5 3.8h3l1.5 4-2 1.3a10.5 10.5 0 0 0 6.9 6.9l1.3-2 4 1.5v3A1.7 1.7 0 0 1 18.4 20 15.6 15.6 0 0 1 4 5.6a1.7 1.7 0 0 1 1.5-1.8Z" />
        </svg>
      );
    case "email":
      return (
        <svg {...common}>
          <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
          <path d="m3.8 7 8.2 6 8.2-6" />
        </svg>
      );
    case "telegram":
      return (
        <svg {...common}>
          <path d="M20.6 4.2 3.4 10.9c-.8.3-.8 1.4 0 1.7l4.1 1.4 1.6 5c.2.7 1.1.9 1.6.4l2.3-2.2 4.2 3.1c.6.4 1.4.1 1.6-.6l2.9-14.3c.2-.8-.5-1.5-1.1-1.2Z" />
          <path d="m7.5 14 9.3-6.3-6.6 7.6" />
        </svg>
      );
    case "viber":
      return (
        <svg {...common}>
          <path d="M12 2.8c-4.7 0-8.3 1.3-8.3 7.6 0 3.3 1 5.5 3.3 6.6v3.6c0 .5.6.7.9.4l2.9-3.2c.4 0 .8.1 1.2.1 4.7 0 8.3-1.3 8.3-7.5S16.7 2.8 12 2.8Z" />
          <path d="M9.3 7.4c.4-.2.8-.1 1 .3l.6 1.2c.2.4.1.7-.2 1l-.4.3c.4 1.1 1.3 2 2.4 2.4l.3-.4c.3-.3.6-.4 1-.2l1.2.6c.4.2.5.6.3 1-.4.8-1.2 1.2-2 1-2.4-.6-4.2-2.4-4.8-4.8-.2-.8.2-1.6.6-1.4Z" />
          <path d="M12.6 6.6a3.4 3.4 0 0 1 3 3M12.8 8.4a1.5 1.5 0 0 1 1.1 1.1" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M3.8 20.2 5 16a8.4 8.4 0 1 1 3.2 3.1Z" />
          <path d="M9 8.3c.3-.3.7-.3.9 0l.8 1.3c.2.3.1.6-.1.9l-.4.4c.5 1 1.3 1.8 2.3 2.3l.4-.4c.3-.2.6-.3.9-.1l1.3.8c.3.2.3.6 0 .9-.6.7-1.5 1-2.4.7a7 7 0 0 1-4.4-4.4c-.3-.9 0-1.8.7-2.4Z" />
        </svg>
      );
  }
}

export function Footer() {
  return (
    <footer id="section-contacts" className="ifoot">
      {IS_NY && (
        <div className="ny-dust-wrap">
          <GoldDust />
        </div>
      )}
      <div className="container">
        {/* An invitation with a big photo of the clinic's corner on top of the
            columns: side by side on desktop, stacked on phones/tablets */}
        <div className="ifoot__hero">
          <div className="ifoot__invite">
            <div className="ifoot__label">Приходьте знайомитися</div>
            <h2 className="ifoot__title" data-reveal>
              {/* desktop names the street; phones/tablets invite to INTENSE (the address sits on the photo below) */}
              <span className="ifoot__t-desk">
                {rise("Чекаємо вас на")} <span className="ifoot__nb">{rise("Закарпатській, 22", 3)}</span>
              </span>
              <span className="ifoot__t-dev">
                {rise("Чекаємо вас")} <span className="ifoot__nb">{rise("в INTENSE", 2)}</span>
              </span>
            </h2>
            <p className="ifoot__lead">
              Запишіться заздалегідь — і лікар матиме час саме для вас: огляд, сканування та зрозумілий план лікування
              за один візит.
            </p>
            <div className="ifoot__actions">
              <MagneticButton>Запланувати візит</MagneticButton>
              <ContactButton />
              <a className="ifoot__social" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                @intense.dental.clinic <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <a className="ifoot__photo" href={MAPS} target="_blank" rel="noopener noreferrer">
            <img
              src="/sites/intense/clinic/facade-foot-wide.webp"
              alt="Фасад клініки INTENSE на вул. Закарпатській, 22"
              loading="lazy"
              decoding="async"
              width={1200}
              height={900}
            />
            <span className="ifoot__photo-cap">
              <span>
                вул. Закарпатська, 22
                <small>Ужгород</small>
              </span>
              <span className="ifoot__photo-cta">
                <span className="ifoot__t-desk">Прокласти маршрут</span>
                <span className="ifoot__t-dev">Де нас знайти</span> <span aria-hidden="true">↗</span>
              </span>
            </span>
          </a>
        </div>

        <div className="ifoot__grid">
          <div className="ifoot__col">
            <div className="ifoot__label">Навігація</div>
            <ul className="ifoot__nav">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="ifoot__col">
            <div className="ifoot__label">Адреса</div>
            <p>
              <a href={MAPS} target="_blank" rel="noopener noreferrer">
                вул. Закарпатська, 22
                <br />
                Ужгород, 88000
              </a>
            </p>
            <dl className="ifoot__hours">
              <div>
                <dt>Пн–Пт</dt>
                <dd>9:00–19:00</dd>
              </div>
              <div>
                <dt>Сб</dt>
                <dd>9:00–17:00</dd>
              </div>
              <div>
                <dt>Нд</dt>
                <dd>вихідний</dd>
              </div>
            </dl>
          </div>
          <div className="ifoot__col">
            <div className="ifoot__label">Контакти</div>
            <ul className="ifoot__icons">
              {CONTACTS.map((c) => (
                <li key={c.id}>
                  {c.href ? (
                    <a className="ifoot__icon" href={c.href} aria-label={c.label} title={c.label} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      <ContactIcon id={c.id} />
                    </a>
                  ) : (
                    // no number / address from the clinic yet: shown, but not a link
                    <span className="ifoot__icon is-todo" aria-label={`${c.label} — незабаром`} title={`${c.label} — незабаром`}>
                      <ContactIcon id={c.id} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          {/* The clinic's corner: a compact photo that opens the place in Google Maps */}
          <a className="ifoot__place" href={MAPS} target="_blank" rel="noopener noreferrer">
            <img src="/sites/intense/clinic/facade-foot.webp" alt="Фасад клініки INTENSE на вул. Закарпатській, 22" loading="lazy" decoding="async" width={560} height={700} />
            <span className="ifoot__place-cta">
              Прокласти маршрут <span aria-hidden="true">↗</span>
            </span>
          </a>
        </div>

        {IS_NY && <Garland className="ny-garland--foot" seed={29} />}
        <a className="ifoot__mark" href="#top" aria-label="INTENSE — на початок" data-reveal>
          <IntenseLogo intro={false} tagline />
        </a>

        <div className="ifoot__bottom">
          <span>© {new Date().getFullYear()} INTENSE Dental Clinic</span>
          <span className="ifoot__todo">Політика конфіденційності</span>
        </div>
      </div>
    </footer>
  );
}
