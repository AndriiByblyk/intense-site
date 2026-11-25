import { CAP, ES, LETTERS, ORDER } from "./logoGeometry";

type Props = {
  /** Collapse the wordmark into the ≡ monogram (used when the header shrinks). */
  compact?: boolean;
  /** Play the build-in animation on mount. */
  intro?: boolean;
  /** Show the "DENTAL CLINIC" line under the wordmark (full lockup). */
  tagline?: boolean;
  className?: string;
};

// INT≡NS≡ wordmark, drawn to the clinic's own logo (logoGeometry.ts).
// Every glyph is its own element, so the motion stays per letter:
//  - intro: letters rise out of a mask, bars draw in from the left, staggered
//  - hover: bars run a short wave
//  - compact: everything but the first ≡ folds away, leaving the monogram
// Sizes are in em: 1 unit of the 36-high drawing = 0.02em (cap = 0.72em).
const U = 0.72 / CAP;
const em = (n: number) => `${+(n * U).toFixed(4)}em`;
const pct = (n: number, of: number) => `${+((n / of) * 100).toFixed(3)}%`;

export function IntenseLogo({ compact = false, intro = true, tagline = false, className = "" }: Props) {
  let prevEnd = 0;
  return (
    <span
      className={`ilogo${compact ? " is-compact" : ""}${intro ? " is-intro" : ""}${tagline ? " has-tag" : ""} ${className}`}
      aria-label={tagline ? "INTENSE Dental Clinic" : "INTENSE"}
      role="img"
    >
      {ORDER.map((o, i) => {
        const g = "l" in o ? LETTERS[o.l] : ES[o.e];
        const style = {
          "--i": i,
          width: em(g.w),
          marginLeft: i === 0 ? 0 : em(g.x - prevEnd),
        } as React.CSSProperties;
        prevEnd = g.x + g.w;
        if ("e" in o) {
          const e = ES[o.e];
          return (
            <span key={i} className={`ilogo__e${o.e === 0 ? " ilogo__e--mark" : ""}`} style={style} aria-hidden="true">
              {e.bars.map(([bx, bw], k) => (
                <i key={k} style={{ marginLeft: pct(bx, e.w), width: pct(bw, e.w) }} />
              ))}
            </span>
          );
        }
        const l = LETTERS[o.l];
        return (
          <span key={i} className="ilogo__l" style={style} aria-hidden="true">
            <span>
              <svg viewBox={`${l.x} 0 ${l.w} ${CAP}`} preserveAspectRatio="none" focusable="false">
                <path d={l.d} />
              </svg>
            </span>
          </span>
        );
      })}
      {tagline && (
        <span className="ilogo__tag" aria-hidden="true">
          DENTAL CLINIC
        </span>
      )}
    </span>
  );
}
