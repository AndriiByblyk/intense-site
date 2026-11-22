// Smile cases (before/after). case-01 kept from the first set; 02–04 are the
// pairs added on 13 Nov (their BEFORE / AFTER labels and the logo were baked in
// on 16 Nov to match case-01). Titles and captions of 01–05 describe what the
// photos show; the procedure names still need the clinic's confirmation.
//
// `story` is the text of the "Історія кейсу" window. Only cases with a story
// show the button (01–05 have no text from the clinic yet).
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
  },
  {
    id: "02",
    dir: "aesthetic",
    title: "Гармонія форми",
    caption: "Вирівняли контури й пропорції передніх зубів — природний блиск без «штучної» білизни.",
  },
  {
    id: "03",
    dir: "aesthetic",
    title: "Оновлення реставрацій",
    caption: "Замість старих реставрацій — рівна лінія різців і тон, що пасує до обличчя.",
  },
  {
    id: "04",
    dir: "aesthetic",
    title: "Світла природна усмішка",
    caption: "Колір і форма в гармонії: рівний ряд і світлий відтінок, що виглядає по-справжньому.",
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
