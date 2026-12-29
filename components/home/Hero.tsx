"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Photo } from "@/components/ui/Photo";
import { Scene } from "@/components/ui/Scene";
import type { Content } from "@/lib/content";
import { digits, type Lang, type T } from "@/lib/i18n";
import type { Layer } from "@/lib/places";
import { calm, cx } from "@/lib/util";

gsap.registerPlugin(ScrollTrigger);

type Slide = { big: string; name: string; bn: string; where: string; line: string; href: string; cta: string; photo: string; layer: Layer; tone: string };
const make = (c: Content, t: T, lang: Lang): Slide[] => {
  const of = (slug: string): Slide => { const p = c.place(slug)!; return { big: p.big, name: p.name, bn: p.bn, where: t("{name} division", { name: c.div(p.div) }), line: p.line, href: `/places/${slug}`, cta: t("See {name}", { name: p.name.replace("The ", "the ") }), photo: p.photo, layer: p.layer!, tone: p.tone }; }, cox = c.place("coxs-bazar")!;
  return [{ big: lang === "bn" ? "বাংলাদেশ" : "BANGLADESH", name: t("Bangladesh"), bn: lang === "bn" ? "" : "বাংলাদেশ", where: t("Inani beach, Cox's Bazar"), line: t("Six seasons, eight divisions, and a river around every corner. Come and see how it all fits together."), href: "/places", cta: t("Find a place to go"), photo: "inani", layer: cox.layer!, tone: cox.tone }, ...["sajek", "sundarbans", "paharpur", "sreemangal", "bandarban"].map(of)];
};
const N = 6, SECONDS = 7;

/** Full screen photos. The first small card grows until it fills the screen, the others move up, and the new name comes out from behind the front of the photo. */
export function Hero() {
  const { t: say, c: all, lang } = useLang(), slides = useMemo(() => make(all, say, lang), [all, say, lang]);
  const [on, setOn] = useState(0), [play, setPlay] = useState(true), [back, setBack] = useState(false);
  const [live, setLive] = useState<number[]>([0]);
  const wrap = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null), bar = useRef<HTMLSpanElement>(null), cards = useRef<HTMLDivElement>(null);
  const busy = useRef(false), at = useRef(0), clock = useRef<gsap.core.Tween | null>(null), seen = useRef(true), wish = useRef(true);
  const slot = (k: number) => stage.current?.querySelector<HTMLElement>(`[data-slide="${k}"]`) ?? null;

  /** Waits until a slide is in the page and its photos are ready to draw. */
  const prepare = useCallback(async (k: number) => {
    setLive((l) => (l.includes(k) ? l : [...l, k]));
    for (let i = 0; i < 40 && !slot(k)?.firstElementChild; i++) await new Promise((r) => setTimeout(r, 25));
    const imgs = [...(slot(k)?.querySelectorAll("img") ?? [])]; imgs.forEach((i) => { i.loading = "eager"; });
    await Promise.race([Promise.all(imgs.map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 4000))]);
  }, []);

  const go = useCallback(async (k: number, dir: 1 | -1 = 1) => {
    k = (k + N) % N; if (busy.current || k === at.current || !stage.current) return;
    busy.current = true; clock.current?.pause();
    await prepare(k);
    const from = slot(at.current), to = slot(k), box = stage.current?.getBoundingClientRect(); if (!from || !to || !box) { busy.current = false; return; }
    const old = at.current; at.current = k;
    const name = to.querySelector("[data-l=name]"), gone = from.querySelector("[data-l=name]");
    const done = () => { gsap.set(from, { visibility: "hidden", zIndex: 0, clearProps: "transform,clipPath" }); gsap.set(gone, { clearProps: "all" }); gsap.set(to, { zIndex: 1 }); busy.current = false; prepare((k + 1) % N); restart(); };
    if (calm()) { gsap.set(to, { visibility: "visible", zIndex: 1 }); setBack(dir < 0); setOn(k); done(); return; }
    // The card we grow out of, or shrink back into, in the pixels of the stage.
    const first = cards.current!.getBoundingClientRect(), one = cards.current!.querySelector<HTMLElement>(`[data-card="${dir > 0 ? k : old}"]`)!, w = one.offsetWidth, h = one.offsetHeight;
    const left = dir > 0 ? one.getBoundingClientRect().left - box.left : first.left - box.left, top = first.top - box.top;
    const s = Math.max(w / box.width, h / box.height), small = { x: left + w / 2 - box.width / 2, y: top + h / 2 - box.height / 2, scale: s, clipPath: `inset(${Math.max(0, (box.height - h / s) / 2)}px ${Math.max(0, (box.width - w / s) / 2)}px round ${16 / s}px)` }, full = { x: 0, y: 0, scale: 1, clipPath: "inset(0px 0px round 0px)" };
    setBack(dir < 0); setOn(k);
    const t = gsap.timeline({ onComplete: done });
    gsap.set([from, to], { visibility: "visible" });
    if (dir > 0) { gsap.set(from, { zIndex: 1 }); gsap.set(to, { zIndex: 2 }); t.fromTo(to, small, { ...full, duration: 1.25, ease: "expo.inOut" }, 0).to(gone, { yPercent: 90, opacity: 0, duration: 0.7, ease: "power2.in" }, 0); }
    else { gsap.set(from, { zIndex: 2 }); gsap.set(to, { zIndex: 1 }); t.fromTo(from, full, { ...small, duration: 1.15, ease: "expo.inOut" }, 0); }
    t.fromTo(name, { yPercent: 95, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.15, ease: "expo.out" }, dir > 0 ? 0.78 : 0.5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prepare]);

  const restart = useCallback(() => {
    clock.current?.kill();
    clock.current = gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: SECONDS, ease: "none", paused: !(wish.current && seen.current), onComplete: () => { go(at.current + 1); } });
  }, [go]);

  useEffect(() => {
    if (calm()) { wish.current = false; setPlay(false); }
    restart(); const later = setTimeout(() => prepare(1), 900);
    const sync = () => { if (busy.current) return; if (wish.current && seen.current) clock.current?.play(); else clock.current?.pause(); };
    const vis = () => { seen.current = !document.hidden && scrollY < innerHeight * 0.5; sync(); };
    document.addEventListener("visibilitychange", vis);
    const c = gsap.context(() => { ScrollTrigger.create({ trigger: wrap.current, start: "top top", end: "bottom bottom", onUpdate: (s) => { stage.current?.style.setProperty("--p", s.progress.toFixed(4)); vis(); } }); });
    // The three depths follow the mouse a little.
    const m = { x: 0, y: 0 }, put = () => { stage.current?.style.setProperty("--mx", m.x.toFixed(3)); stage.current?.style.setProperty("--my", m.y.toFixed(3)); };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse" && scrollY < innerHeight) gsap.to(m, { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1, duration: 1.1, ease: "power2.out", overwrite: true, onUpdate: put }); };
    if (!calm()) addEventListener("pointermove", move, { passive: true });
    return () => { clearTimeout(later); clock.current?.kill(); c.revert(); document.removeEventListener("visibilitychange", vis); removeEventListener("pointermove", move); };
  }, [restart, prepare]);

  const s = slides[on];
  useEffect(() => { const d = document.documentElement; d.dataset.top = s.layer.dark ? "dark" : "light"; d.style.setProperty("--hero", s.tone); return () => { delete d.dataset.top; }; }, [s]);

  const flip = () => { wish.current = !play; setPlay(!play); if (!busy.current) { if (!play) clock.current?.play(); else clock.current?.pause(); } };
  const touch = useRef<{ x: number; y: number } | null>(null);
  return (
    <section ref={wrap} aria-label={say("Bangladesh, place by place")} className="hero relative h-[180svh]">
      <h1 className="sr-only">{say("Travel in Bangladesh: places, food, seasons and routes")}</h1>
      <div ref={stage} className="sticky top-0 h-svh min-h-[560px] touch-pan-y overflow-hidden bg-deep text-white"
        onPointerDown={(e) => { touch.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY }; }}
        onPointerUp={(e) => { const t = touch.current; touch.current = null; if (!t) return; const dx = e.clientX - t.x; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - t.y) * 1.4) go(at.current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); }}>
        {slides.map((x, k) => (
          <div key={x.photo + k} data-slide={k} aria-hidden={k !== on} className="absolute inset-0 will-change-transform" style={{ visibility: k === 0 ? "visible" : "hidden", zIndex: k === 0 ? 1 : 0 }}>
            {live.includes(k) && <Scene layer={x.layer} name={x.big} first={k === 0} className={k === 0 ? "first" : ""} />}
          </div>
        ))}
        <div aria-hidden className="hero-shade pointer-events-none absolute inset-0 z-[3]" />

        <div className="wrap absolute inset-x-0 bottom-0 z-[4] flex flex-col gap-5 pb-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:pb-10">
          <div key={on} className="max-w-[30rem] lg:w-[30rem] lg:shrink-0">
            <p className="flex flex-wrap items-baseline gap-x-3 overflow-clip">{s.bn && <span lang="bn" className="bn slide-up text-[2rem] sm:text-[2.6rem]">{s.bn}</span>}<span className="slide-up text-white/85" style={{ "--i": 1 } as React.CSSProperties}>{s.where}</span></p>
            <p className="slide-up mt-1.5 text-[17px] leading-snug sm:text-lg" style={{ "--i": 2 } as React.CSSProperties}>{s.line}</p>
            <div className="slide-up mt-4 sm:mt-5" style={{ "--i": 3 } as React.CSSProperties}><Link href={s.href} className="btn btn-white">{s.cta}<ArrowRight size={18} /></Link></div>
          </div>
          <div className="min-w-0 lg:w-[min(56vw,760px)]">
            <div ref={cards} className="hero-cards relative">
              {slides.map((x, k) => { const pos = (k - on - 1 + N) % N, hide = k === on; return (
                <button key={x.photo + k} type="button" data-card={k} disabled={hide} tabIndex={hide || pos > 3 ? -1 : 0} onPointerEnter={() => { if (!hide) prepare(k); }} onClick={() => go(k)} aria-label={say("Show {name}", { name: x.name })}
                  className="hero-card group text-left" style={{ transform: `translate3d(calc(${pos} * (var(--cw) + var(--gap))), 0, 0)`, opacity: hide ? 0 : 1, transitionDelay: `${pos * 35}ms, ${back && pos === 0 ? 950 : 0}ms`, zIndex: N - pos }}>
                  <Photo name={x.photo} sizes="180px" className="absolute inset-0" imgClass="transition-transform duration-700 group-hover:scale-105" alt="" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-2.5 pt-8 text-[14px] font-medium leading-tight max-sm:text-[13px] max-sm:tracking-[-.02em] sm:p-3.5 sm:pt-10 sm:text-base">{x.name.replace("The ", "")}</span>
                </button>); })}
            </div>
            <div className="mt-3.5 flex items-center gap-2.5 sm:mt-5">
              <button type="button" className="hero-btn" aria-label={say("Previous place")} onClick={() => go(at.current - 1, -1)}><ArrowLeft size={19} /></button>
              <button type="button" className="hero-btn" aria-label={say("Next place")} onClick={() => go(at.current + 1)}><ArrowRight size={19} /></button>
              <span aria-hidden className="relative mx-2 h-0.5 flex-1 overflow-hidden rounded-full bg-white/35"><span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-white" /></span>
              <span className="num w-12 text-center font-medium" aria-live="off">{digits(lang, `${on + 1} / ${N}`)}</span>
              <button type="button" className="hero-btn" aria-label={say(play ? "Stop the slides" : "Play the slides")} onClick={flip}>{play ? <Pause size={17} /> : <Play size={17} className={cx("translate-x-px")} />}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
