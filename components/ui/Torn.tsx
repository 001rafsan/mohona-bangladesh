import type { CSSProperties } from "react";
import { base } from "@/lib/base";
/** Torn paper edge that sits on top of a section. `tone` colours the watercolour above it. */
export const Torn = ({ n = 1, tone }: { n?: 1 | 2 | 3; tone?: string }) => (
  <div aria-hidden className="torn" style={{ "--wash": `url(${base}/ink/wash-${n}.webp)`, "--tone": tone } as CSSProperties}>
    {tone && <i />}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`${base}/ink/edge-${n}.webp`} alt="" loading="lazy" />
  </div>
);
/** A photo inside a brush mark. */
export const blot = (n: number) => ({ "--blot": `url(${base}/ink/blot-${n}.webp)` }) as CSSProperties;
