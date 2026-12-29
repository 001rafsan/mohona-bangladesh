"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MapPin } from "lucide-react";
import { useLang } from "@/components/ui/Lang";
import { Bn } from "@/components/ui/Lines";
import Link from "@/components/ui/Link";
import { Plate } from "@/components/food/Plate";
import { calm } from "@/lib/util";
gsap.registerPlugin(ScrollTrigger);
const set = ["kacchi", "ilish", "fuchka", "kala-bhuna", "pitha", "seven-layer-tea", "bhorta", "doi"], N = set.length, TILT = 63;
/** A round table seen from your chair. It turns while you scroll, and the plate in front of you stands up to be looked at. */
export function Table() {
  const { t, c } = useLang(), box = useRef<HTMLElement>(null), [at, setAt] = useState(0), list = set.map((s) => c.dish(s)!), f = list[at], st = useRef<ScrollTrigger | null>(null), put = useRef<(x: number) => void>(() => {});
  useEffect(() => {
    const el = box.current!, plates = [...el.querySelectorAll<HTMLElement>("[data-plate]")], cloth = el.querySelector<HTMLElement>(".table-top")!; let old = -1;
    put.current = (x) => {
      plates.forEach((p, i) => { let d = i - x; d -= Math.round(d / N) * N; const a = (d / N) * Math.PI * 2, k = Math.max(0, 1 - Math.abs(d) * 1.35), e = k * k * (3 - 2 * k); p.style.transform = `translate(-50%,-50%) translate3d(calc(var(--R)*${(Math.sin(a) * 0.76).toFixed(4)}),calc(var(--R)*${(Math.cos(a) * (0.76 - e * 0.12)).toFixed(4)}),calc(var(--R)*${(0.02 + e * 0.46).toFixed(4)})) rotateX(${(-TILT * e).toFixed(2)}deg) scale(${(1 + e * 0.95).toFixed(4)})`; p.style.zIndex = String(Math.round(Math.cos(a) * 50) + 60); });
      cloth.style.transform = `rotate(${((-x / N) * 360).toFixed(2)}deg)`; const n = ((Math.round(x) % N) + N) % N; if (n !== old) { old = n; setAt(n); }
    };
    put.current(0); if (calm()) return;
    // Each plate rests for a moment in front of you before the table moves on.
    const rest = (p: number) => { const x = p * (N - 1), i = Math.min(N - 2, Math.floor(x)), r = Math.min(1, Math.max(0, (x - i - 0.22) / 0.56)); return i + r * r * (3 - 2 * r); };
    st.current = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => put.current(rest(s.progress)) });
    return () => { st.current?.kill(); st.current = null; };
  }, []);
  const go = (i: number) => { const s = st.current; if (!s) return put.current(i); const y = s.start + ((s.end - s.start) * i) / (N - 1), l = (window as unknown as { smooth?: { scrollTo: (y: number, o?: object) => void } }).smooth; if (l) l.scrollTo(y, { duration: 1.4 }); else scrollTo({ top: y }); };
  return (
    <section ref={box} aria-labelledby="table-title" className="relative h-[380svh] bg-[#f6efdf] motion-reduce:h-auto">
      <div className="table-stage sticky top-0 h-svh min-h-[600px] overflow-hidden motion-reduce:relative">
        <div className="table-world"><div className="table-disc"><div className="table-top" aria-hidden><span lang="bn">খাবার</span></div>{list.map((d, i) => <div key={d.slug} data-plate className="table-plate"><button type="button" aria-label={d.name} aria-pressed={i === at} onClick={() => go(i)}><Plate f={d} sizes="(max-width: 1023px) 90vw, 680px" className="size-full" /></button></div>)}</div></div>
        <div className="table-text wrap">
          <div><Bn>খাবার</Bn><h2 id="table-title" className="title-lg max-w-[13ch]">{t("Sit down. The table comes to you.")}</h2></div>
          <div key={f.slug} data-fly className="table-dish" aria-live="polite"><p className="rise flex items-center gap-2 text-muted"><MapPin size={17} />{f.home}</p><h3 className="rise title-md mt-1.5" style={{ "--i": 1 } as React.CSSProperties}>{f.name}</h3><p className="rise mt-2 max-w-[34ch] text-lg leading-snug" style={{ "--i": 2 } as React.CSSProperties}>{f.line}</p>
            <p className="rise mt-5 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}><Link href={`/food/${f.slug}`} className="btn btn-ink">{t("All about it")}<ArrowRight size={18} /></Link><Link href="/food" className="btn btn-line">{t("All {n} dishes", { n: c.food.length })}</Link></p></div>
        </div>
      </div>
    </section>
  );
}
