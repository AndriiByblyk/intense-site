import { IS_NY } from "./edition";
import { GoldDust } from "./season/GoldDust";
import { Garland } from "./season/Garland";
import { rise } from "./motion/Rise";
import { IntenseLogo } from "./IntenseLogo";
import { MagneticButton } from "./MagneticButton";
import { ContactButton } from "./ContactButton";
import { OnlineConsultButton } from "./OnlineConsultButton";
import { NAV } from "./nav";
import { SectionMark } from "./motion/SectionMark";
import { CONTACTS, ContactIcon, PHONE_E164, PHONE_LABEL } from "./contacts";

// Intense footer. Address and the facade photo link to the clinic's Google Maps
// place; hours are from that place. TODO: email, legal links — the user will
// supply them.
const MAPS = "https://maps.app.goo.gl/ChBApg1Pt53UEsAU9";
const INSTAGRAM = "https://www.instagram.com/intense.dental.clinic";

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
            <div className="ifoot__label">
              <SectionMark />
              Приходьте знайомитися
            </div>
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
            {/* two main actions side by side, then the quiet ways to reach us */}
            <div className="ifoot__actions">
              <div className="ifoot__main">
                <MagneticButton>Запланувати візит</MagneticButton>
                <OnlineConsultButton />
              </div>
              <div className="ifoot__links">
                <ContactButton />
                <a className="ifoot__social" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                  <span className="ifoot__social-ico" aria-hidden="true">
                    <ContactIcon id="instagram" />
                  </span>
                  @intense.dental.clinic <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
          <a className="ifoot__photo" href={MAPS} target="_blank" rel="noopener noreferrer">
            <img
              src="/sites/intense/clinic/facade-3694-wide.webp"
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
            <div className="ifoot__label">
              <SectionMark />
              Навігація
            </div>
            <ul className="ifoot__nav">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="ifoot__col">
            <div className="ifoot__label">
              <SectionMark />
              Адреса
            </div>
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
            <div className="ifoot__label">
              <SectionMark />
              Контакти
            </div>
            <p className="ifoot__phone">
              <a href={`tel:${PHONE_E164}`}>{PHONE_LABEL}</a>
            </p>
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
            <img src="/sites/intense/clinic/facade-3694.webp" alt="Фасад клініки INTENSE на вул. Закарпатській, 22" loading="lazy" decoding="async" width={560} height={700} />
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
