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

export type SmileCase = {
  id: string;
  title: string;
  caption: string;
  story?: CaseStory;
};

export const CASES: readonly SmileCase[] = [
  {
    id: "01",
    title: "Повна реабілітація усмішки",
    caption: "Нова форма, колір і висота прикусу на обох щелепах — усмішка знову повна та рівна.",
  },
  {
    id: "02",
    title: "Гармонія форми",
    caption: "Вирівняли контури й пропорції передніх зубів — природний блиск без «штучної» білизни.",
  },
  {
    id: "03",
    title: "Оновлення реставрацій",
    caption: "Замість старих реставрацій — рівна лінія різців і тон, що пасує до обличчя.",
  },
  {
    id: "04",
    title: "Світла природна усмішка",
    caption: "Колір і форма в гармонії: рівний ряд і світлий відтінок, що виглядає по-справжньому.",
  },
  // Added 20 Nov from IMG_1430 (before) / IMG_1432 (after); before is aligned
  // onto the after photo so the slider lines up.
  {
    id: "05",
    title: "Рівний ряд і світлий тон",
    caption: "Вирівняли довжину й контури передніх зубів і висвітлили тон — лінія усмішки повторює лінію губ.",
  },
  // Added 22 Nov from the clinic's material. 06 = IMG_3879 (stacked
  // before/after, from Сергій Пайонк), halves aligned on the lips. 07 = the
  // frontal «CASE · Профілактична гігієна» card. Stories = the clinic's texts.
  {
    id: "06",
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
  {
    id: "07",
    title: "Професійна гігієна",
    caption: "Прибрали наліт і зубний камінь — чисті зуби, здорові ясна й відчуття «нових зубів».",
    story: {
      lead: "Професійну гігієну варто робити кожні 6 місяців, щоб попередити карієс і запалення ясен.",
      result: "Свіже дихання та приємне відчуття «нових зубів» після процедури.",
    },
  },
];
