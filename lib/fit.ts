import type { CSSProperties } from "react";
import latin from "./widths.json";
import bangla from "./widths-bn.json";
const L = latin as Record<string, number[]>, B = bangla as Record<string, number[]>, isBn = (t: string) => /[\u0980-\u09ff]/.test(t);
/** Width of a word in em, for each measured width of the typeface (scripts/widths.mjs). Bangla is measured by the word, because its letters join. */
const ems = (t: string, at: number[]) => at.map((_, i) => (isBn(t) ? B[t]?.[i] ?? [...t].length * 480 : [...t.toUpperCase()].reduce((s, c) => s + (L[c]?.[i] ?? 700), 0)) / 1000);
/** Finds the letter width that fills `fill` percent of the box at the size we want, and shrinks the size when even the narrowest letters are too wide. */
function solve(em: number[], at: number[], want: number, fill: number) {
  const need = fill / want, z = at.length - 1;
  if (need <= em[0]) return [fill / em[0], at[0]];
  for (let i = 1; i <= z; i++) if (need <= em[i]) return [want, at[i - 1] + ((need - em[i - 1]) / (em[i] - em[i - 1])) * (at[i] - at[i - 1])];
  return [Math.min(want * 1.25, fill / em[z]), at[z]];
}
/** `want` is the letter size in percent of the box width, on wide boxes and on upright ones, where every word gets its own line. */
export function fit(text: string, want = 21, wantUp = 44, fill = 95, fillUp = 95): CSSProperties {
  const bn = isBn(text), at = bn ? [75, 100, 125] : [62, 80, 100, 125], k = bn ? 1.18 : 1;
  const words = text.split(" "), each = words.map((w) => ems(w, at)), all = at.map((_, i) => each.reduce((s, w) => s + w[i], 0.2 * (words.length - 1))), long = at.map((_, i) => Math.max(...each.map((w) => w[i])));
  const [fs, fw] = solve(all, at, want * k, fill), [ms, mw] = solve(long, at, wantUp * k, fillUp), n = (x: number) => Math.round(x * 100) / 100;
  return { "--fs": n(fs), "--fw": n(fw), "--ms": n(ms), "--mw": n(mw) } as CSSProperties;
}
