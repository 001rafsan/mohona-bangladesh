"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plate } from "./Plate";
import { useLang } from "@/components/ui/Lang";
import { fit } from "@/lib/fit";
import type { Food } from "@/lib/food";
import { calm } from "@/lib/util";
gsap.registerPlugin(ScrollTrigger);
/** The dish on a round plate in front of its own name. Scrolling lays the plate down on the table. */
export function DishTop({ f }: { f: Food }) {
  const box = useRef<HTMLDivElement>(null), bn = useLang().lang === "bn", size = fit(f.big, bn ? 15 : 30, bn ? 30 : 40, 96, 94);
  /* A Bangla name of several words stays on one line, also on a phone. */ const one = bn && f.big.includes(" ");
  useEffect(() => {
    if (calm()) return; const el = box.current!;
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => el.style.setProperty("--p", s.progress.toFixed(4)) });
    const x = gsap.quickTo(el, "--mx", { duration: 0.9, ease: "power3" }), y = gsap.quickTo(el, "--my", { duration: 0.9, ease: "power3" }), move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; x((e.clientX / innerWidth) * 2 - 1); y((e.clientY / innerHeight) * 2 - 1); };
    gsap.set(el, { "--mx": 0, "--my": 0 }); addEventListener("pointermove", move, { passive: true }); return () => { st.kill(); removeEventListener("pointermove", move); };
  }, [f.slug]);
  return (
    <div ref={box} className="relative h-[150svh] motion-reduce:h-svh">
      <div className="dish-top sticky top-0 h-svh min-h-[520px] overflow-hidden">
        <div aria-hidden className="dish-name fit first" data-line={one || undefined} style={one ? ({ ...size, "--ms": size["--fs" as keyof typeof size], "--mw": size["--fw" as keyof typeof size] } as React.CSSProperties) : size}>{f.big.split(" ").map((w, i) => <span key={i} data-l="name">{w}</span>)}</div>
        <div className="dish-tilt"><Plate f={f} first sizes="(max-aspect-ratio: 1/1) 120vw, 110vh" className="dish-round" /></div>
      </div>
    </div>
  );
}
