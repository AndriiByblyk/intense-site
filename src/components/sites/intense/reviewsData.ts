// Patient reviews from the clinic's Google Maps listing, read on 22 Nov 2026
// (link from the user: maps.app.goo.gl/sL3G7GnJxHhVkrXz9). Google shows only
// five reviews without a signed-in account. 23 Nov 2026: the 1-star review
// was replaced by Vita's (screenshot from the user). Names are shortened
// to first name + initial.
// 23 Nov 2026 (user): texts SHORTENED to 2–3 sentences so every card in the
// mosaic has the same rhythm and nothing needs "read more" — sentences are
// taken from the originals, lightly joined; the full reviews are on Google.
// Order: as on Google (Vita in the slot of the replaced 1-star review)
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
  /** 2 Dec 2026: full review shown in a dialog behind "Читати повністю" */
  full?: readonly string[];
  /** patient photo: round thumb on the card, full photo in the dialog */
  photo?: { thumb: string; src: string; alt: string };
};

export const REVIEWS: readonly Review[] = [
  {
    name: "Natalia C.",
    stars: 5,
    doctor: "Сергій Пайонк",
    text: "Я дуже приємно здивована рівнем цієї клініки. Сергій Сергійович — справжній професіонал своєї справи: все чітко пояснює, складає зрозумілий план лікування та викликає повну впевненість.",
  },
  // 2 Dec 2026 (user): replaces Vita's wisdom-tooth review. Card = 3 sentences
  // from the review; the whole text (emoji dropped) opens in a dialog with the
  // patient's photo (car plate behind the glass blurred).
  {
    name: "Алена Заровная",
    stars: 5,
    doctor: "Сергій Пайонк",
    text: "У клініці «Інтенс» я здійснила свою мрію! Проходила тут лікування та протезування — обсяг роботи був справді великим. Я пройшла онлайн-консультації у 6 клініках Ужгорода і серцем обрала «Інтенс».",
    full: [
      "У клініці «Інтенс» я здійснила свою мрію! Проходила тут лікування та протезування — обсяг роботи був справді великим, тож я довго шукала людину, якій зможу довірити себе. Ще й живу за кордоном і можу приїжджати лише на 2–3 дні, тому мені потрібен був справжній інтенсив і максимально гнучкий графік саме під мої дати.",
      "Я пройшла онлайн-консультації у 6 клініках Ужгорода і серцем обрала «Інтенс»! Тут зійшлося все: і конкурентна ціна порівняно з іншими клініками, і набагато гнучкіший графік під мої короткі поїздки. Починати було страшно після невдалого досвіду за кордоном, та й сумнівалася, чи може одна людина бути одночасно і хірургом, і ортопедом. Але клініка перевершила всі очікування! Усе було настільки чітко, впевнено і професійно, що я безмежно рада, що довірилася саме Сергію Сергійовичу. Відчувається, що він працює на результат і якість, а не аби швидше зробити й закрити питання. Шлях був не найшвидшим, зате я просто мегащаслива — часом хочеться плакати від радості, адже я знову почуваюся красивою та здоровою!",
      "Окреме захоплення — найсучасніше цифрове та точне обладнання й сама клініка: вона така сучасна і водночас по-домашньому затишна, що весь страх розвіюється ще на порозі. А ще тут настільки все продумано для комфорту пацієнта, що за час лікування я передивилася купу фільмів просто в кріслі стоматолога! До чого дійшов прогрес — наче дрібниця, а дуже приємно: і час летить непомітно, і зовсім не нудно лежати.",
      "Я безмежно пишаюся тим, що наші українські лікарі — такі неймовірні професіонали! Дякую від усього серця всій команді й дівчині на рецепції за такий теплий прийом, поради щодо оренди житла, смачну каву та гнучкість у всьому. Лише світлі емоції — за цей час ви стали для мене майже рідними! А головне — я спокійно довіряю своє здоров’я й не маю жодного сумніву в лікарі.",
      "Загалом клініка просто топ! З величезною гордістю рекомендую! Усмішка мені дійсно личить — дякуючи вам!",
    ],
    photo: {
      thumb: "/sites/intense/reviews/alena-face.webp",
      src: "/sites/intense/reviews/alena-full.webp",
      alt: "Пацієнтка з букетом квітів поруч із лікарем на рецепції INTENSE",
    },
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
