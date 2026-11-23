// Patient reviews from the clinic's Google Maps listing, read on 22 Nov 2026
// (link from the user: maps.app.goo.gl/sL3G7GnJxHhVkrXz9). Google shows only
// five reviews without a signed-in account; all five are here (the user's
// call, 1-star included, with the clinic's public reply). Names are shortened
// to first name + initial.
// 23 Nov 2026 (user): texts SHORTENED to 2–3 sentences so every card in the
// mosaic has the same rhythm and nothing needs "read more" — sentences are
// taken from the originals, lightly joined; the full reviews are on Google.
// Order: the one with the clinic's reply sits in the first mosaic row (beside
// the tall photo), so the second row stays even.
// Rating / count are a snapshot too: update by hand (no API key yet).

export const GOOGLE_REVIEWS = {
  rating: "4,9",
  count: 55,
  url: "https://maps.app.goo.gl/sL3G7GnJxHhVkrXz9",
} as const;

export type Review = {
  name: string;
  stars: number;
  /** the clinic's public reply on Google */
  reply?: string;
  /** doctor the review names, shown as a small tag */
  doctor?: string;
  text: string;
};

export const REVIEWS: readonly Review[] = [
  {
    name: "Natalia C.",
    stars: 5,
    doctor: "Сергій Пайонк",
    text: "Я дуже приємно здивована рівнем цієї клініки. Сергій Сергійович — справжній професіонал своєї справи: все чітко пояснює, складає зрозумілий план лікування та викликає повну впевненість.",
  },
  {
    name: "Влад С.",
    stars: 1,
    text: "Записувалися на професійну чистку за погодженою вартістю 2000 грн, а після прийому назвали 2800 грн: про те, що карта — окрема платна послуга, не попередили. Сама чистка виконана, але про додаткові платежі варто казати заздалегідь.",
    reply: "Дякуємо за відгук. Ви праві: пацієнт має знати вартість усіх послуг до початку їх надання — саме таких принципів прозорості ми дотримуємося.",
  },
  {
    name: "Orsolya B.",
    stars: 5,
    doctor: "Сергій Пайонк",
    text: "Повертаюся додому з-за кордону саме заради візиту до Intense — до Сергія Сергійовича я ходжу вже 6 років. Завжди професійний підхід, уважність, турбота та чудовий результат.",
  },
  {
    name: "Dariia R.",
    stars: 5,
    text: "Видаляла тут усі 4 зуби мудрості за один раз, а також встановлювала коронки. Усе пройшло безболісно, а під час загоєння персонал постійно цікавився моїм самопочуттям. Однозначно рекомендую!",
  },
  {
    name: "Крістіна Ш.",
    stars: 5,
    doctor: "Сергій Пайонк",
    text: "Сергій Сергійович, низький поклін за Вашу роботу. Професіоналізм та людяність в одній людині — лікар, якому довіряєш з першої зустрічі. Результат змінив моє життя на краще.",
  },
];
