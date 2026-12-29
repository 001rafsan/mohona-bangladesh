"use client";
import { base } from "@/lib/base";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { calm, cx } from "@/lib/util";
gsap.registerPlugin(ScrollTrigger);
const wave = (a: number, k: number) => { let s = `M0 ${a}`; for (let i = 0; i < k * 2; i++) s += `q${1200 / k / 4} ${i % 2 ? a * 0.9 : -a * 0.9} ${1200 / k / 2} 0`; return s + "V120H0Z"; };
/** A tiger wades through its own forest's name, in front of some letters and behind others. */
export function Tiger() {
  const { t, lang } = useLang(), word = lang === "bn" ? [["সু", "ন্দ", "র"], ["ব", "ন"]] : ["SUN", "DAR", "BAN"].map((g) => [...g]), box = useRef<HTMLElement>(null);
  useEffect(() => {
    const c = gsap.context(() => {
      const w = () => innerWidth, cat = box.current!.querySelector<HTMLElement>(".cat")!;
      if (calm()) { gsap.set(cat, { x: () => w() * 0.3 }); return; }
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: box.current, start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true } });
      tl.fromTo(cat, { x: () => -cat.offsetWidth * 0.94 }, { x: () => w() * 1.03, duration: 10 }, 0).fromTo(".tl", { yPercent: (i) => (i % 2 ? 14 : 26) }, { yPercent: (i) => (i % 2 ? -4 : -8), duration: 10 }, 0)
        .to(".t-one", { opacity: 0, y: -26, duration: 1.2 }, 4.1).fromTo(".t-two", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 1.4 }, 5.5);
      gsap.to(".cat img", { yPercent: 2.4, rotate: 0.7, duration: 1.15, ease: "sine.inOut", yoyo: true, repeat: -1, scrollTrigger: { trigger: box.current, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" } });
    }, box); return () => c.revert();
  }, []);
  return (
    <section ref={box} aria-label={t("The Sundarbans")} className="tiger relative mt-24 h-[270svh] text-white sm:mt-32 motion-reduce:h-auto">
      <div className="sticky top-0 h-svh min-h-[560px] overflow-hidden motion-reduce:relative">
        <div className="wrap absolute inset-x-0 top-[11svh] z-[5]"><div className="grid"><div className="t-one col-start-1 row-start-1">{lang === "en" && <p lang="bn" className="bn text-[2rem] sm:text-[2.6rem]">সুন্দরবন</p>}<h2 className="title-lg max-w-[17ch]">{t("You will not see a tiger. A tiger will see you.")}</h2></div>
          <div className="t-two col-start-1 row-start-1 motion-reduce:row-start-2 motion-reduce:mt-6"><p className="max-w-[34ch] text-[clamp(1.35rem,2.3vw,2rem)] leading-snug tracking-[-.02em]">{t("The last count, in 2024, found 125 of them on the Bangladesh side. They swim from island to island, and they are very good at not being found.")}</p><Link href="/places/sundarbans" className="btn btn-white mt-6">{t("Go into the forest")}<ArrowRight size={18} /></Link></div></div></div>
        <div className="t-letters big" aria-hidden>{word.map((g, a) => <span key={a} className="tg">{g.map((x, i) => <span key={i} className={cx("tl", (a * 3 + i) % 2 === 0 ? "fore" : "aft")}>{x}</span>)}</span>)}</div>
        <div className="cat">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`${base}/photos/tiger.webp`} alt={t("A Bengal tiger wading through shallow water")} width={1182} height={642} loading="lazy" /></div>
        <div aria-hidden className="water">{[0, 1, 2].map((i) => <svg key={i} viewBox="0 0 2400 120" preserveAspectRatio="none" style={{ "--k": i } as React.CSSProperties}><path d={wave(7 + i * 2, 6 - i)} /><path d={wave(7 + i * 2, 6 - i)} transform="translate(1200)" /></svg>)}</div>
      </div>
    </section>
  );
}
