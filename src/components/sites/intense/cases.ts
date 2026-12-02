// Smile cases (before/after). case-01 kept from the first set; 02–04 are the
// pairs added on 13 Nov (their BEFORE / AFTER labels and the logo were baked in
// on 16 Nov to match case-01). Titles and captions of 01–05 describe what the
// photos show; the procedure names still need the clinic's confirmation.
//
// `story` is the text of the "Історія кейсу" window. Only cases with a story
// show the button (05 has no text from the clinic yet).
export type CaseStory = {
  lead: string;
  steps?: readonly string[];
  result: string;
};

// Gallery filter. Labels follow the service names (03 Терапевтичне лікування,
// 04 Керамічні реставрації, 02 Профілактика): smile makeovers → aesthetics.
export const CASE_DIRS = [
  { id: "aesthetic", label: "Естетика усмішки" },
  { id: "restoration", label: "Терапія та реставрації" },
  { id: "hygiene", label: "Гігієна" },
] as const;
export type CaseDir = (typeof CASE_DIRS)[number]["id"];

export type SmileCase = {
  id: string;
  dir: CaseDir;
  title: string;
  caption: string;
  story?: CaseStory;
};

export const CASES: readonly SmileCase[] = [
  {
    id: "01",
    dir: "aesthetic",
    title: "Повна реабілітація усмішки",
    caption: "Нова форма, колір і висота прикусу на обох щелепах — усмішка знову повна та рівна.",
    // the clinic's story (user, 2 Dec 2026), typos fixed
    story: {
      lead: "Пацієнт звернувся зі скаргами на незадовільну естетику зубів, а саме колір та форму.",
      steps: [
        "Після консультації виявили значну кількість старих реставрацій із вторинним карієсом, непропорційність зубів, а також проблеми з жуванням.",
        "Провели тотальну реабілітацію керамічними вінірами. Колір вінірів — Bleach.",
      ],
      result: "Вдалося повернути зубам яскравий білий колір, вирівняти естетику усмішки, а також підняти висоту прикусу та покращити жувальну функцію.",
    },
  },
  {
    id: "02",
    dir: "aesthetic",
    title: "Гармонія форми",
    caption: "Вирівняли контури й пропорції передніх зубів — природний блиск без «штучної» білизни.",
    // the clinic's story (user, 2 Dec 2026), typos fixed
    story: {
      lead: "Пацієнтка, яка пройшла ортодонтичне лікування, скаржилася на нерівномірну форму зубів, а також на їх нахили.",
      steps: [
        "Було прийнято рішення виготовити шість керамічних вінірів із польовошпатної кераміки для гармонізації усмішки та симетрії форми зубів.",
        "Колір реставрації — A1.",
      ],
      result: "Гармонійна усмішка й симетрична форма передніх зубів.",
    },
  },
  {
    id: "03",
    dir: "aesthetic",
    title: "Оновлення реставрацій",
    caption: "Замість старих реставрацій — рівна лінія різців і тон, що пасує до обличчя.",
    // the clinic's story (user, 2 Dec 2026), typos fixed
    story: {
      lead: "Пацієнтка звернулася до нас зі скаргою на незадовільний колір зубів, естетично нерівну лінію усмішки та втрачені задні зуби.",
      steps: [
        "Встановили дентальні імпланти.",
        "Провели тотальну реабілітацію керамічними вінірами. Колір реставрації — Bleach 4.",
      ],
      result: "Вдалося змінити гармонію усмішки та колір зубів.",
    },
  },
  {
    id: "04",
    dir: "aesthetic",
    title: "Світла природна усмішка",
    caption: "Колір і форма в гармонії: рівний ряд і світлий відтінок, що виглядає по-справжньому.",
    // the clinic's story (user, 2 Dec 2026), typos fixed
    story: {
      lead: "Пацієнтка звернулася до нас зі скаргою на вроджену адентію латеральних різців на верхній щелепі.",
      steps: [
        "За допомогою керамічних вінірів ми трансформували ікла у двійки.",
        "Колір реставрації — Bleach 3.",
      ],
      result: "Усмішка отримала природні та гармонійні форми всіх зубів.",
    },
  },
  // Added 20 Nov from IMG_1430 (before) / IMG_1432 (after); before is aligned
  // onto the after photo so the slider lines up.
  {
    id: "05",
    dir: "aesthetic",
    title: "Рівний ряд і світлий тон",
    caption: "Вирівняли довжину й контури передніх зубів і висвітлили тон — лінія усмішки повторює лінію губ.",
  },
  // Added 22 Nov from the clinic's material. 06 = IMG_3879 (stacked
  // before/after, from Сергій Пайонк), halves aligned on the lips. 07 = the
  // frontal «CASE · Профілактична гігієна» card. Stories = the clinic's texts.
  // `id` names the image files; the number on the card is the position in
  // this list, so cases can be grouped (smiles → restorations → hygiene)
  // without renaming files that browsers keep cached for 30 days.
  {
    id: "06",
    dir: "aesthetic",
    title: "Керамічні вініри",
    caption: "Відновили естетику й функцію зубів натуральною керамікою — усмішка виглядає природно.",
    story: {
      lead: "Відновлення естетики та функціональності зубів за допомогою керамічних реставрацій.",
      steps: [
        "Точна діагностика та планування.",
        "Сканування й створення 3D-моделі зубів.",
        "Виготовлення реставрацій з натуральної кераміки.",
        "Мінімальне втручання та максимальна увага до деталей.",
      ],
      result: "Бездоганна усмішка, яка виглядає абсолютно природно та додає впевненості.",
    },
  },
  // Added 22 Nov (second batch). Titles/captions are my wording from what the
  // photos show, except «Реставрація зуба» (the clinic's label on the card).
  // 08 = IMG_4229 / IMG_4240, 09 = IMG_3391 (upper arch, stacked),
  // 10 = після-2.png (stacked), 11 = IMG_2736 (rubber dam), 12 = Кейс 1.jpg
  // (first and last of its three stages).
  {
    id: "08",
    dir: "aesthetic",
    title: "Нова форма і колір",
    caption: "Рівні краї замість сколів і світлий тон — усмішка стала ширшою та яскравішою.",
  },
  {
    id: "09",
    dir: "aesthetic",
    title: "Відновлення передніх зубів",
    caption: "Повернули різцям довжину й контури, прибрали плями — однорідний колір і природний блиск.",
  },
  {
    id: "10",
    dir: "aesthetic",
    title: "Рівний світлий ряд",
    caption: "Вирівняли контури й колір передніх зубів — усмішка рівна від ікла до ікла.",
  },
  {
    id: "11",
    dir: "restoration",
    title: "Реставрація зуба",
    caption: "Пролікували карієс під кофердамом і відновили жувальну поверхню — форма й колір як у власного зуба.",
  },
  {
    id: "12",
    dir: "restoration",
    title: "Реставрація жувальних зубів",
    caption: "Замінили старі пломби й пролікували карієс — відтворили природний рельєф жувальних зубів.",
  },
  // Added 25 Nov from the clinic's Instagram posts (full-size slides, the
  // post's text overlays cropped out; before aligned onto after with ECC).
  // 13 = DIBQJPMI4le «Реставрація зуба» (rotated: the tooth row runs across),
  // 14 = DEEtS7OIq0n «Лікування карієсу», 15 = DQmOvqwiNGX slide 4 (three
  // teeth, first and last stage), 16 = the same post's slide 2 = IMG_2733.
  // The post's first slide is case 11 (IMG_2736), so it is not repeated.
  // Stories = the clinic's captions; titles of 13, 15, 16 and all captions are
  // my wording (13 is the clinic's «Реставрація зуба», renamed — 11 has that title).
  {
    id: "13",
    dir: "restoration",
    title: "Форма, колір і функція",
    caption: "Відновили форму, колір і функцію жувальних зубів — реставрації не відрізнити від власної емалі.",
    story: {
      lead: "Один із наших кейсів реставрації: ми відновили форму, колір і функціональність зуба.",
      result: "Природний вигляд, міцність і комфорт для пацієнта.",
    },
  },
  {
    id: "14",
    dir: "restoration",
    title: "Лікування карієсу",
    caption: "Пролікували глибокий карієс на 6 і 7 зубах і відновили їх фотополімером — чутливість минула.",
    story: {
      lead: "Пацієнтка звернулася зі скаргами на чутливість зубів від холодного та солодкого. Під час огляду ми виявили карієс на 6 та 7 зубах, який утворив глибокі порожнини.",
      steps: [
        "Ретельна діагностика: визначили ступінь ураження та спланували лікування.",
        "Видалення каріозних тканин на сучасному обладнанні — точно й комфортно для пацієнтки.",
        "Відновлення зубів фотополімерним матеріалом, який повністю повторює природну форму та колір.",
      ],
      result: "Здорові зуби, відсутність чутливості та задоволена пацієнтка.",
    },
  },
  {
    id: "15",
    dir: "restoration",
    title: "Анатомічна реставрація",
    caption: "Замінили стару пломбу реставрацією, що повторює рельєф і контури природного зуба.",
    story: {
      lead: "Ми не робимо «звичайні пломби», а повністю відновлюємо анатомію зуба.",
      steps: [
        "Правильна анатомія дає комфорт під час жування й не перевантажує інші зуби та щелепу.",
        "Натуральна форма подовжує термін служби реставрації — вона не лише естетична, а й функціональна.",
      ],
      result: "Реставрація точно повторює форму та контури вашого зуба і непомітна серед інших зубів.",
    },
  },
  {
    id: "16",
    dir: "restoration",
    title: "Відновлення жувальної поверхні",
    caption: "Пролікували карієс і відтворили природні горбики й фісури — зуб знову жує як власний.",
    story: {
      lead: "Ми не робимо «звичайні пломби», а повністю відновлюємо анатомію зуба.",
      steps: [
        "Правильна анатомія дає комфорт під час жування й не перевантажує інші зуби та щелепу.",
        "Натуральна форма подовжує термін служби реставрації — вона не лише естетична, а й функціональна.",
      ],
      result: "Реставрація точно повторює форму та контури вашого зуба і непомітна серед інших зубів.",
    },
  },
  {
    id: "07",
    dir: "hygiene",
    title: "Професійна гігієна",
    caption: "Прибрали наліт і зубний камінь — чисті зуби, здорові ясна й відчуття «нових зубів».",
    story: {
      lead: "Професійну гігієну варто робити кожні 6 місяців, щоб попередити карієс і запалення ясен.",
      result: "Свіже дихання та приємне відчуття «нових зубів» після процедури.",
    },
  },
];
