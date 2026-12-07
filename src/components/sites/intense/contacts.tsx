const INSTAGRAM = "https://www.instagram.com/intense.dental.clinic";
// Clinic number (user, 2 Dec 2026): the same for calls, Viber, WhatsApp, Telegram.
export const PHONE_E164 = "+380961680000";
export const PHONE_LABEL = "+380 96 168 00 00";
export const ADDRESS_LINE = "м. Ужгород, вул. Закарпатська, 22";
// Clinic email (user, 2 Dec 2026).
export const EMAIL = "intensedentalclinic@gmail.com";

// Shared by the footer icon row and the hero messengers button.
// Contact icons.
export type ContactId = "instagram" | "phone" | "email" | "viber" | "telegram" | "whatsapp";
export const CONTACTS: { id: ContactId; label: string; href?: string }[] = [
  { id: "phone", label: "Телефон", href: `tel:${PHONE_E164}` },
  { id: "instagram", label: "Instagram", href: INSTAGRAM },
  { id: "telegram", label: "Telegram", href: `https://t.me/${PHONE_E164}` },
  { id: "viber", label: "Viber", href: `viber://chat?number=${encodeURIComponent(PHONE_E164)}` },
  { id: "whatsapp", label: "WhatsApp", href: `https://wa.me/${PHONE_E164.slice(1)}` },
  { id: "email", label: "Email", href: `mailto:${EMAIL}` },
];

export function ContactIcon({ id }: { id: ContactId }) {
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

