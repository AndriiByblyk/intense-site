// Clinic staff, as given by the clinic on 22 Nov 2026.
// Photos: Сергій = 107A3406 (doc-3), Еліна = 107A9418/9953 (doc-5, her name
// tag reads «Еліна Вікторівна, лікар стоматолог»), Володимир = 107A3273,
// Олеся = 107A3390, Таїсія = 107A3285, Стас = 107A3584 (clinic, 7 Dec 2026).
// No confirmed photo yet for Олександр: his card shows initials. (doc-1 = an unnamed man with curly
// hair, doc-4 = «Іван, асистент» by his tag: both not on the clinic's list.)

export type Doctor = {
  id: string;
  /** Short name on the card and in the booking selects. */
  name: string;
  fullName: string;
  role: string;
  /** Specialisation, shown next to the name wherever a doctor is chosen
   *  (booking block cards, booking window select). From `facts`. */
  spec: string;
  facts: readonly string[];
  /** `team/doc-<photo>.webp` + `-alt`; no photo → initials card. */
  photo?: string;
  initials: string;
};

export const DOCTORS: readonly Doctor[] = [
  {
    id: "kolyadyuk",
    name: "Колядюк Еліна",
    fullName: "Колядюк Еліна Вікторівна",
    // 2 Dec 2026 (user): title is «Лікар-стоматолог»; periodontology only
    // inside the card, in the facts
    role: "Лікар-стоматолог",
    spec: "Стоматолог",
    facts: ["Пародонтологія", "Досвід — понад 5 років"],
    photo: "5",
    initials: "ЕК",
  },
  {
    id: "payonk",
    name: "Пайонк Сергій",
    fullName: "Пайонк Сергій Сергійович",
    role: "Головний лікар",
    spec: "Ортопед, хірург",
    facts: ["Ортопед, хірург", "Досвід — понад 10 років"],
    photo: "3",
    initials: "СП",
  },
  {
    id: "kostenko",
    name: "Костенко Олександр",
    fullName: "Костенко Олександр Євгенійович",
    role: "Лікар-ортодонт",
    spec: "Ортодонт",
    facts: ["Ортодонт", "Досвід — понад 10 років"],
    // 23 Nov 2026: the user confirmed the orthodontist's photos are the ones
    // already on the site — doc-1 (curly hair, 107A0904–0925, no name tag)
    photo: "1",
    initials: "ОК",
  },
];

export type StaffMember = {
  name: string;
  role: string;
  /** file in /sites/intense/team/; none → initials */
  photo?: string;
  initials: string;
};

export const STAFF: readonly StaffMember[] = [
  { name: "Медяник Олеся", role: "Адміністратор", photo: "staff-olesia.webp", initials: "ОМ" },
  { name: "Деяк Володимир", role: "Асистент стоматолога", photo: "staff-volodymyr.webp", initials: "ВД" },
  { name: "Лучка Таїсія", role: "Асистент стоматолога", photo: "staff-taisiia.webp", initials: "ТЛ" },
  { name: "Бондарчук Стас", role: "Асистент стоматолога", photo: "staff-stas.webp", initials: "СБ" },
];
