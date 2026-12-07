// Smile cases (before/after). case-01 kept from the first set; 02–04 are the
// pairs added on 13 Nov (their BEFORE / AFTER labels and the logo were baked in
// on 16 Nov to match case-01). Titles and captions of 01–05 describe what the
// photos show; the procedure names still need the clinic's confirmation.
//
// `story` is the text of the "Історія кейсу" window. Only cases with a story
// show the button. Cases 05, 08 and 09 removed from the gallery (user, 2 Dec 2026).
export type CaseStory = {
  /** what the patient came with (clinic stories) */
  complaint?: string;
  /** what the examination found */
  findings?: string;
  /** treatment steps (clinic stories) */
  treatment?: readonly string[];
  /** short key facts shown as a row on top: material, count, shade */
  facts?: readonly { label: string; value: string }[];
  /** older, generic stories (restorations, hygiene) */
  lead?: string;
  steps?: readonly string[];
  result: string;
};

// Gallery filter. Labels follow the service names (03 Терапевтичне лікування,
// 04 Керамічні реставрації, 02 Профілактика): smile makeovers → aesthetics.
export const CASE_DIRS = [
  { id: "aesthetic", label: "Естетика усмішки" },
  { id: "restoration", label: "Терапія та реставрації" },
  { id: "hygiene", label: "Гігієна та пародонтологія" },
  { id: "ortho", label: "Ортодонтія" },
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
    caption: "Старі реставрації з вторинним карієсом замінили керамічними вінірами: білий колір, правильні пропорції та вища висота прикусу.",
    // the clinic's story (user, 2 Dec 2026)
    story: {
      facts: [
        { label: "Лікування", value: "Тотальна реабілітація" },
        { label: "Матеріал", value: "Керамічні вініри" },
        { label: "Колір", value: "Bleach 3" },
      ],
      complaint: "Пацієнт звернувся зі скаргами на незадовільну естетику зубів, а саме колір та форму.",
      findings: "Значна кількість старих реставрацій із вторинним карієсом, непропорційність зубів, а також проблеми з жуванням.",
      treatment: ["Тотальна реабілітація керамічними вінірами."],
      result: "Вдалося повернути зубам яскравий білий колір, вирівняти естетику усмішки, а також підняти висоту прикусу та покращити жувальну функцію.",
    },
  },
  {
    id: "02",
    dir: "aesthetic",
    title: "Гармонія форми після ортодонтії",
    caption: "Після ортодонтичного лікування — шість вінірів із польовошпатної кераміки: симетрична форма й рівні нахили передніх зубів.",
    // the clinic's story (user, 2 Dec 2026); the result line is my wording
    story: {
      facts: [
        { label: "Матеріал", value: "Польовошпатна кераміка" },
        { label: "Кількість", value: "6 вінірів" },
        { label: "Колір", value: "A1" },
      ],
      complaint: "Пацієнтка, яка пройшла ортодонтичне лікування, скаржилася на нерівномірну форму зубів, а також на їх нахили.",
      treatment: ["Виготовили шість керамічних вінірів із польовошпатної кераміки для гармонізації усмішки та симетрії форми зубів."],
      result: "Гармонійна усмішка й симетрична форма передніх зубів.",
    },
  },
  {
    id: "03",
    dir: "aesthetic",
    title: "Імпланти та керамічні вініри",
    caption: "Втрачені задні зуби відновили імплантами, а усмішку — керамічними вінірами: рівна лінія та світлий колір.",
    // the clinic's story (user, 2 Dec 2026)
    story: {
      facts: [
        { label: "Лікування", value: "Імплантація та реабілітація" },
        { label: "Матеріал", value: "Керамічні вініри" },
        { label: "Колір", value: "Bleach 4" },
      ],
      complaint: "Пацієнтка звернулася до нас зі скаргою на незадовільний колір зубів, естетично нерівну лінію усмішки та втрачені задні зуби.",
      treatment: ["Встановили дентальні імпланти.", "Провели тотальну реабілітацію керамічними вінірами."],
      result: "Вдалося змінити гармонію усмішки та колір зубів.",
    },
  },
  {
    id: "04",
    dir: "aesthetic",
    title: "Ікла у формі різців",
    caption: "Вроджена відсутність бічних різців: керамічними вінірами ікла перетворили на двійки — усмішка стала цілісною.",
    // the clinic's story (user, 2 Dec 2026)
    story: {
      facts: [
        { label: "Діагноз", value: "Адентія латеральних різців" },
        { label: "Матеріал", value: "Керамічні вініри" },
        { label: "Колір", value: "Bleach 3" },
      ],
      complaint: "Пацієнтка звернулася до нас зі скаргою на вроджену адентію латеральних різців на верхній щелепі.",
      treatment: ["За допомогою керамічних вінірів ми трансформували ікла у двійки."],
      result: "Усмішка отримала природні та гармонійні форми всіх зубів.",
    },
  },
  // Added 22 Nov from the clinic's material. 06 = IMG_3879 (stacked
  // before/after, from Сергій Пайонк), each half used whole and centred (2 Dec). 07 = the
  // frontal «CASE · Профілактична гігієна» card. Stories = the clinic's texts.
  // `id` names the image files; the number on the card is the position in
  // this list, so cases can be grouped (smiles → restorations → hygiene)
  // without renaming files that browsers keep cached for 30 days.
  {
    id: "06",
    dir: "aesthetic",
    title: "20 керамічних вінірів",
    caption: "Масивні старі композитні реставрації замінили двадцятьма керамічними вінірами після лікування ясен.",
    // the clinic's story (user, 2 Dec 2026)
    story: {
      facts: [
        { label: "Матеріал", value: "Керамічні вініри" },
        { label: "Кількість", value: "20 вінірів" },
        { label: "Колір", value: "Bleach 4" },
      ],
      complaint: "Пацієнтка звернулася до нас зі скаргою на неестетичний вигляд передніх зубів.",
      findings: "Значні масивні старі композитні реставрації з поганим крайовим приляганням та проблеми ясен навколо цих зубів.",
      treatment: ["Пародонтологічне лікування.", "Заміна композитних реставрацій на керамічні вініри — двадцять штук."],
      result: "Ми змінили всю видиму естетику зубів, надавши їм правильних гармонійних форм та яскравого світлого кольору.",
    },
  },
  // Added 22 Nov (second batch). Titles/captions are my wording from what the
  // photos show, except «Реставрація зуба» (the clinic's label on the card).
  // 08 = IMG_4229 / IMG_4240, 09 = IMG_3391 (upper arch, stacked),
  // 10 = DSC_5197 (before) / DSC_4484 (after) since 2 Dec, levelled, below the nose, before toned to after; 11 = IMG_2736 (rubber dam), 12 = Кейс 1.jpg
  // (first and last of its three stages).
  {
    id: "10",
    dir: "aesthetic",
    title: "Сколи ріжучих країв",
    caption: "Чотирнадцять вінірів із польовошпатної кераміки: рівна лінія усмішки, захист від нових сколів і природний білий колір.",
    // the clinic's story (user, 2 Dec 2026); case 09 removed the same day
    story: {
      facts: [
        { label: "Матеріал", value: "Польовошпатна кераміка" },
        { label: "Кількість", value: "14 вінірів" },
        { label: "Колір", value: "Bleach 4" },
      ],
      complaint: "Пацієнтка звернулася зі скаргою на сколи ріжучих країв передніх зубів на верхній щелепі, а також на незадовільну форму.",
      treatment: ["Виготовили чотирнадцять керамічних вінірів із польовошпатної кераміки."],
      result: "Нам вдалося повернути естетичну лінію усмішки, зміцнити зуби від подальших сколів, а також надати їм натурального білого кольору.",
    },
  },
  // Added 2 Dec: DSC_2637 (before) / DSC_0385 (after); both levelled so the
  // mouth corners sit on one line, cropped below the nose and above the chin.
  // Title = the user's words; caption is my wording from the clinic's story.
  {
    id: "17",
    dir: "aesthetic",
    title: "Реабілітація керамічними вінірами",
    caption: "Після ортодонтії: закрили щілину між центральними різцями та вирівняли змикання — тотальна реабілітація керамічними вінірами.",
    // the clinic's story (user, 2 Dec 2026), typos fixed
    story: {
      facts: [
        { label: "Лікування", value: "Тотальна реабілітація" },
        { label: "Матеріал", value: "Керамічні вініри" },
        { label: "Колір", value: "Bleach 4" },
      ],
      complaint: "Пацієнтка після ортодонтичного та суглобового лікування скаржилася на щілину між двома передніми зубами, а також на нерівномірне змикання зубів.",
      treatment: ["Тотальна реабілітація керамічними вінірами: покращення змикання зубів і закриття щілини між передніми зубами."],
      result: "Відновили та покращили естетику усмішки пацієнтки.",
    },
  },
  // Added 2 Dec: DSC_0647 (before) / DSC_2577 (after), processed like case 17.
  // Story = the clinic's text (typos fixed); title, caption and result are my wording.
  {
    id: "18",
    dir: "aesthetic",
    title: "Симетрія форми й кольору",
    caption: "Десять керамічних вінірів на верхній щелепі вирівняли форму й симетрію зубів і змінили їх колір.",
    story: {
      facts: [
        { label: "Щелепа", value: "Верхня" },
        { label: "Матеріал", value: "Керамічні вініри" },
        { label: "Кількість", value: "10 вінірів" },
      ],
      complaint: "Пацієнт звернувся зі скаргою на асиметрію зубів та їх колір на верхній щелепі.",
      treatment: ["Встановили десять керамічних вінірів для гармонізації форми та симетрії зубів, а також зміни кольору."],
      result: "Симетричні, гармонійні за формою зуби верхньої щелепи та новий рівний колір.",
    },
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
  // Added 2 Dec (old generic hygiene case 07 removed, user): IMG_2244/2246,
  // IMG_4737/4738, DSC_8765/9478, each before aligned onto its after by the teeth
  // (the third by hand-read landmarks: the occlusal views differ in angle).
  // Titles and captions are my wording from the user's labels and the photos.
  {
    id: "20",
    dir: "hygiene",
    title: "Професійна гігієна",
    caption: "Прибрали наліт і пігментацію з обох щелеп — зуби чисті та на тон світліші.",
  },
  {
    id: "21",
    dir: "hygiene",
    title: "Гігієна під час ортодонтичного лікування",
    caption: "Брекети затримують наліт, тому під час лікування чистимо зуби навколо кожного замка.",
  },
  {
    id: "22",
    dir: "hygiene",
    title: "Видалення зубного каменю",
    caption: "Зняли щільний камінь з внутрішньої поверхні нижніх зубів — ясна більше не подразнюються.",
  },
  // Added 2 Dec: DSC_1887 (before) / DSC_2510 (after). Blood at the gum margins
  // of the after photo retouched away (user); before aligned onto after by the
  // teeth. Title = the user's words; caption is my wording from the photos.
  {
    id: "19",
    dir: "hygiene",
    title: "Пародонтологічне лікування",
    caption: "Прибрали зубні відкладення й зняли запалення — ясна стали щільними та блідо-рожевими.",
  },
  // Image files for 23–25 were committed on 2 Dec (02db6ed) but the entries
  // were missing, so the gallery never showed them; added 7 Dec. 23 = IMG_3279/3280,
  // 24 = 14.jpg (periodontal), 25 = IMG_7406/7411 (Еліна). Captions are my wording.
  {
    id: "23",
    dir: "hygiene",
    title: "Професійна гігієна",
    caption: "Зняли наліт і пігментацію біля ясен — зуби чисті, ясна спокійні.",
  },
  {
    id: "25",
    dir: "hygiene",
    title: "Гігієна нижніх зубів",
    caption: "Прибрали камінь і темний наліт з нижніх різців — зуби світліші, ясна не кровлять.",
  },
  {
    id: "24",
    dir: "hygiene",
    title: "Пародонтологічна терапія",
    caption: "Очистили пародонтальні кишені та зняли запалення — ясна стали щільнішими.",
  },
  // Added 7 Dec from the clinic's chat (Анна, «Гігієна», 5 Dec):
  // photo_2026-12-07 10.07.08 = before, 10.07.05 = after, framed on the upper teeth.
  {
    id: "29",
    dir: "hygiene",
    title: "Гігієна при скупченні зубів",
    caption: "Між зубами, що стоять тісно, наліт накопичується найшвидше — очистили кожен проміжок.",
  },
  // Orthodontics, added 7 Dec (Сергій Пайонк via Анна, 4 Dec): 26 = IMG_5493 → 5497,
  // 27 = IMG_5499 → 5501, 28 = IMG_7174 → 7175. Mouth levelled, cropped below the
  // nose and above the chin, framed on the upper centrals. Captions are my wording.
  {
    id: "26",
    dir: "ortho",
    title: "Вирівнювання зубного ряду",
    caption: "Ікла, що росли поза дугою, стали на своє місце — рівний ряд і правильне змикання.",
  },
  {
    id: "27",
    dir: "ortho",
    title: "Скупченість і прикус",
    caption: "Розставили скупчені зуби обох щелеп і вирівняли прикус — усмішка стала ширшою.",
  },
  {
    id: "28",
    dir: "ortho",
    title: "Ортодонтичне лікування",
    caption: "Повернули зуби, що виступали з ряду, і закрили проміжки — дуга рівна й симетрична.",
  },
];
