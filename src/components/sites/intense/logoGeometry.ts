// INTENSE wordmark geometry, redrawn 25 Nov 2026 from the clinic's own logo
// (the round Instagram avatar): measured in px with the cap height = 36.
// Letters = Manrope 500 outlines, each stretched to the width it has in the
// original (the logo is a wide grotesk); the two E's are the gold bars:
//   first E  — short · full · short  (bars centred)
//   last E   — full · short · full
// Bars are 6 high (1/6 of the cap), 15 apart.
export const CAP = 36;

/** Letters with their x / width in the 434 × 36 wordmark box. */
export const LETTERS = [
  { ch: "I", x: 0, w: 8, d: "M0 36V0H8V36Z" },
  { ch: "N", x: 41, w: 41, d: "M41 36V0H47.64L75.36 28.12V0H82V36H75.36L47.64 7.85V36Z" },
  { ch: "T", x: 111, w: 44, d: "M129.62 36V4.22H111V0H155V4.22H136.38V36Z" },
  { ch: "N", x: 251, w: 40, d: "M251 36V0H257.48L284.52 28.12V0H291V36H284.52L257.48 7.85V36Z" },
  { ch: "S", x: 321, w: 44, d: "M343.82 36.75Q337.81 36.75 333 35.45Q328.19 34.15 325.07 31.74Q321.94 29.32 321 26.02L328.23 25.3Q329.6 28.7 333.94 30.61Q338.29 32.52 344.18 32.52Q347.99 32.52 351.07 31.76Q354.16 31 355.96 29.57Q357.77 28.15 357.77 26.2Q357.77 25 357.12 24.14Q356.48 23.27 355.36 22.66Q354.24 22.05 352.82 21.62Q351.41 21.2 349.88 20.92L335.46 18.2Q333.1 17.75 330.9 17.06Q328.7 16.38 326.97 15.34Q325.24 14.3 324.22 12.84Q323.2 11.38 323.2 9.38Q323.2 6.17 325.81 3.91Q328.43 1.65 332.9 0.45Q337.38 -0.75 343 -0.73Q348.7 -0.7 353.19 0.56Q357.69 1.82 360.66 4.17Q363.62 6.52 364.65 9.8L357.22 10.62Q356.63 8.42 354.61 6.84Q352.59 5.25 349.56 4.39Q346.54 3.52 342.92 3.5Q339.46 3.48 336.68 4.2Q333.89 4.92 332.24 6.21Q330.59 7.5 330.59 9.17Q330.59 10.82 332.08 11.84Q333.57 12.85 335.75 13.44Q337.93 14.02 340.01 14.4L350.78 16.38Q352.62 16.7 355.04 17.27Q357.46 17.85 359.74 18.89Q362.01 19.93 363.51 21.64Q365 23.35 365 25.95Q365 28.55 363.37 30.58Q361.74 32.6 358.83 33.96Q355.93 35.33 352.08 36.04Q348.23 36.75 343.82 36.75Z" },
] as const;

/** The two E's: x, width 42, and each bar as [left offset, width]. */
export const ES = [
  { x: 180, w: 42, bars: [[8, 27], [0, 42], [8, 27]] },
  { x: 392, w: 42, bars: [[0, 42], [8, 26], [0, 42]] },
] as const;

/** Order of the glyphs in the word: letters by index, E's by index. */
export const ORDER = [
  { l: 0 }, { l: 1 }, { l: 2 }, { e: 0 }, { l: 3 }, { l: 4 }, { e: 1 },
] as const;

export const WIDTH = 434;
