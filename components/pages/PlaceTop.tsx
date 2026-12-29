"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Scene } from "@/components/ui/Scene";
import { Torn } from "@/components/ui/Torn";
import { fit } from "@/lib/fit";
import { photos, src } from "@/lib/photos";
import type { Place } from "@/lib/places";
import { calm } from "@/lib/util";
import { useLang } from "@/components/ui/Lang";
gsap.registerPlugin(ScrollTrigger);
/** Two kinds of opening. With a layered photo the name stands inside the picture. Without one, the name is cut out of the same photo that rises below it. */
export function PlaceTop({ p }: { p: Place }) {
  const box = useRef<HTMLDivElement>(null), { c, lang } = useLang();
  useEffect(() => { const d = document.documentElement; d.dataset.top = p.layer && !p.layer.dark ? "light" : "dark"; return () => { delete d.dataset.top; }; }, [p]);
  useEffect(() => {
    if (calm()) return; const el = box.current!;
    const c = gsap.context(() => {
      if (p.layer) ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => el.style.setProperty("--p", s.progress.toFixed(4)) });
      else { gsap.from(".cut-rect", { "--cut": "100%", duration: 1.5, ease: "expo.out" }); gsap.from(".cut-name", { opacity: 0, yPercent: 12, duration: 1.3, ease: "expo.out", delay: 0.15 }); ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => el.style.setProperty("--p", s.progress.toFixed(4)) }); }
    }, box); return () => c.revert();
  }, [p]);
  if (p.layer) return <div ref={box} className="hero relative h-[150svh]"><div className="sticky top-0 h-svh min-h-[520px] overflow-hidden bg-deep"><Scene layer={{ ...p.layer, y: p.layer.y + 4 }} name={p.big} first className="first" /><div aria-hidden className="place-shade absolute inset-0" /></div></div>;
  // The colour of the page is laid over the top, so a white sky still gives readable letters.
  const bg = { backgroundImage: `linear-gradient(to bottom, ${p.tone}, ${p.tone}b0 26%, transparent 52%), url(${src(p.photo, 1600)})`, backgroundColor: photos[p.photo].tone };
  return <div ref={box} className="relative h-[150svh]"><div className="cutout sticky top-0 h-svh min-h-[520px] overflow-hidden bg-paper"><div aria-hidden className="cut-name fit" style={{ ...bg, ...(lang === "bn" ? fit(p.big, 15, 30) : fit(p.big, 22, 40)) }}>{p.big.split(" ").map((w, i) => <span key={i}>{w}</span>)}</div><div role="img" aria-label={c.alt(p.photo)} className="cut-rect" style={bg} /></div></div>;
}
export const Sheet = ({ tone, children }: { tone: string; children: React.ReactNode }) => <div className="relative z-10 -mt-[24svh] overflow-x-clip bg-paper"><Torn n={2} tone={tone} /><div className="relative -mt-4 sm:-mt-10">{children}</div></div>;
