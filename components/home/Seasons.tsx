"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Photo } from "@/components/ui/Photo";
import { Scene } from "@/components/ui/Scene";
import { fit } from "@/lib/fit";
import { seasonOn, seasons as base } from "@/lib/seasons";
import { calm, cx } from "@/lib/util";
gsap.registerPlugin(ScrollTrigger);
const N = base.length;

/** Six seasons on one screen. Opening one makes its name sink behind the photo, the light go out, and four cards come up out of the dark. */
export function Seasons() {
  const { t: say, c, lang } = useLang(), seasons = c.seasons, [on, setOn] = useState(4), [now, setNow] = useState(4), [open, setOpen] = useState(false), [live, setLive] = useState<number[]>([4]);
  const box = useRef<HTMLElement>(null), busy = useRef(false), at = useRef(4), tl = useRef<gsap.core.Timeline | null>(null), closer = useRef<HTMLButtonElement>(null), opener = useRef<HTMLButtonElement>(null);
  const q = (k: number, sel = "") => box.current!.querySelector<HTMLElement>(`[data-season="${k}"] ${sel}`.trim());
  useEffect(() => { const k = seasonOn(new Date()); setNow(k); at.current = k; setOn(k); setLive([k]); }, []);
  const ready = useCallback(async (k: number) => { setLive((l) => (l.includes(k) ? l : [...l, k])); for (let i = 0; i < 40 && !q(k, "img"); i++) await new Promise((r) => setTimeout(r, 25)); const im = [...(q(k)?.querySelectorAll("img") ?? [])]; im.forEach((x) => { x.loading = "eager"; }); await Promise.race([Promise.all(im.map((x) => x.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 4000))]); }, []);

  /** Next season: the new photo wipes in from the side, its front part arriving a little later than its back. */
  const go = async (k: number) => {
    k = (k + N) % N; if (busy.current || k === at.current) return; busy.current = true; const old = at.current, dir = (k - old + N) % N <= N / 2 ? 1 : -1;
    await ready(k); const a = q(old), b = q(k); if (!a || !b) { busy.current = false; return; }
    at.current = k; setOn(k); const end = () => { gsap.set(a, { visibility: "hidden", zIndex: 0, clearProps: "clipPath" }); gsap.set(b, { zIndex: 1 }); busy.current = false; };
    gsap.set(b, { visibility: "visible", zIndex: 2 }); gsap.set(a, { zIndex: 1 }); if (calm()) return end();
    gsap.timeline({ onComplete: end }).fromTo(b, { clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, ease: "expo.inOut" }, 0)
      .fromTo(q(k, "[data-l=back]"), { xPercent: 9 * dir }, { xPercent: 0, duration: 1.3, ease: "expo.inOut" }, 0).fromTo(q(k, "[data-l=front]"), { xPercent: 22 * dir }, { xPercent: 0, duration: 1.45, ease: "expo.inOut" }, 0)
      .fromTo(q(k, "[data-l=name]"), { yPercent: 95, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: "expo.out" }, 0.75).to(q(old, "[data-l=front]"), { xPercent: -8 * dir, duration: 1.15, ease: "expo.inOut", clearProps: "transform" }, 0);
  };
  useEffect(() => {
    if (!open || !box.current) return; const k = at.current, b = box.current;
    const c = gsap.context(() => {
      const t = gsap.timeline({ defaults: { ease: "expo.out" } }); tl.current = t;
      t.to(q(k, "[data-l=name]"), { yPercent: 135, duration: 0.75, ease: "power3.in" }, 0).to(q(k, "[data-l=front]"), { scale: 1.12, transformOrigin: "50% 100%", duration: 1.3, ease: "power2.inOut" }, 0)
        .fromTo(".dusk", { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power2.inOut" }, 0.25).from(".ghost", { yPercent: 105, duration: 1.2 }, 0.7).from(".tab", { yPercent: -110, duration: 0.8 }, 0.75)
        .from(".say > *", { y: 34, opacity: 0, duration: 0.9, stagger: 0.07 }, 0.85).from(".s-card", { scale: 0.05, opacity: 0, duration: 1, stagger: 0.11, transformOrigin: "50% 100%" }, 0.95);
      if (calm()) t.progress(1);
    }, b);
    closer.current?.focus({ preventScroll: true }); return () => { c.revert(); };
  }, [open]);
  const shut = () => { const t = tl.current; if (!t || calm()) { setOpen(false); opener.current?.focus({ preventScroll: true }); return; } t.timeScale(2.1).reverse().eventCallback("onReverseComplete", () => { setOpen(false); opener.current?.focus({ preventScroll: true }); }); };
  useEffect(() => { if (calm()) return; const c = gsap.context(() => { gsap.fromTo(".s-stage", { clipPath: "inset(9% 5% 9% 5% round 34px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: box.current, start: "top 85%", end: "top 8%", scrub: 0.3 } }); }, box); return () => c.revert(); }, []);
  // Keeps the chosen season in view in the row at the bottom, on phones.
  useEffect(() => { const b = box.current?.querySelector<HTMLElement>(`.s-row li:nth-child(${on + 1})`), r = b?.closest<HTMLElement>(".s-row"); if (b && r) r.scrollTo({ left: b.offsetLeft - 16, behavior: calm() ? "auto" : "smooth" }); }, [on]);
  const s = seasons[on];
  return (
    <section ref={box} aria-label={say("Six seasons")} className="relative mt-12 h-[100svh] min-h-[600px] sm:mt-16" onKeyDown={(e) => { if (e.key === "Escape" && open) shut(); }}>
      <div className="s-stage absolute inset-0 overflow-hidden bg-deep text-white">
        {seasons.map((x, k) => <div key={x.id} data-season={k} aria-hidden={k !== on} className="absolute inset-0" style={{ visibility: k === on ? "visible" : "hidden", zIndex: k === on ? 1 : 0 }}>{live.includes(k) && <Scene layer={x.layer} name={x.big} want={22} />}</div>)}
        <div aria-hidden className="s-shade absolute inset-0 z-[3]" />
        <div inert={open} className="wrap absolute inset-x-0 bottom-0 z-[4] pb-6 lg:pb-9">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <div key={on} className="max-w-[34rem]">
              <h2 className="slide-up flex flex-wrap items-baseline gap-x-3">{s.bn && <span lang="bn" className="bn text-[2.4rem] sm:text-[3.2rem]">{s.bn}</span>}<span className={cx("tracking-[-.02em]", s.bn ? "text-xl" : "text-[2rem] sm:text-[2.6rem]")}>{s.name}{on === now && <span className="ml-3 rounded-full bg-red px-3 py-1 align-middle text-[15px] tracking-normal">{say("It is now")}</span>}</span></h2>
              <p className="slide-up mt-1 text-lg leading-snug" style={{ "--i": 1 } as React.CSSProperties}>{s.line}</p>
            </div>
            <div className="flex items-center gap-2.5"><button ref={opener} type="button" className="btn btn-white" onClick={() => { if (!busy.current) setOpen(true); }}>{say(`What to do in ${base[on].name.toLowerCase()}`)}</button><button type="button" aria-label={say("Season before")} className="hero-btn" onClick={() => go(at.current - 1)}><ArrowLeft size={19} /></button><button type="button" aria-label={say("Season after")} className="hero-btn" onClick={() => go(at.current + 1)}><ArrowRight size={19} /></button></div>
          </div>
          <div className="s-row noscroll relative -mx-4 mt-6 overflow-x-auto px-4"><ul className="flex min-w-max gap-1 border-t border-white/30 lg:min-w-0">{seasons.map((x, k) => <li key={x.id} className="flex-1"><button type="button" aria-pressed={k === on} onPointerEnter={() => ready(k)} onClick={() => go(k)} className="s-tab block w-full pr-6 pt-3 text-left"><span lang="bn" className="bn mr-2 text-lg">{base[k].bn}</span><span className="block text-[15px] text-white/85">{x.when}</span></button></li>)}</ul></div>
        </div>
        {open && <div role="dialog" aria-label={say("{name} in Bangladesh", { name: s.name })} className="absolute inset-0 z-[5] overflow-y-auto overflow-x-hidden overscroll-contain" data-lenis-prevent>
          <div className="dusk pointer-events-none fixed inset-0 bg-[#24363a]" style={{ position: "absolute", minHeight: "100%" }} />
          <div aria-hidden className="ghost pointer-events-none absolute inset-x-0 bottom-0 h-[42svh] overflow-hidden" style={{ containerType: "inline-size" }}><div className="fit text-[#15242a]" style={fit(s.big, 24, 26)}>{s.big}</div></div>
          <button ref={closer} type="button" onClick={shut} className="tab absolute right-4 top-[72px] z-10 flex items-center gap-8 rounded-b-2xl bg-ink px-6 pb-4 pt-5 font-medium sm:right-12 lg:top-0 lg:pt-7">{s.name}<X size={19} /><span className="sr-only">{say("Close")}</span></button>
          <div className="wrap relative flex min-h-full flex-col justify-end gap-8 pb-8 pt-36 lg:flex-row lg:items-end lg:gap-14 lg:pb-14">
            <div className="say lg:w-[22rem] lg:shrink-0 lg:pb-3"><p lang="bn" className="bn text-[2.6rem]">{base[on].bn}</p><p className="mt-1 text-lg text-white/80">{s.when}, {lang === "bn" ? `প্রায় ${s.temp} সে.` : `about ${s.temp}C`}</p><p className="mt-4 text-lg leading-relaxed">{s.text}</p></div>
            <ul className="grid min-w-0 flex-1 grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">{s.cards.map((c, i) => <li key={c.title} className={cx("s-card", i % 2 === 1 && "lg:-translate-y-8")}><Link href={c.href} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl lg:aspect-auto lg:h-[min(58svh,620px)]"><Photo name={c.photo} sizes="(max-width: 640px) 46vw, 230px" alt="" className="absolute inset-0" imgClass="transition-transform duration-1000 ease-out-soft group-hover:scale-110" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-16"><b className="block text-[17px] font-medium leading-tight sm:text-lg">{c.title}</b><span className="mt-1 block text-[15px] text-white/85">{c.text}</span></span></Link></li>)}</ul>
          </div>
        </div>}
      </div>
    </section>
  );
}
