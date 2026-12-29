"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { calm, cx } from "@/lib/util";
import { useLang } from "./Lang";
gsap.registerPlugin(ScrollTrigger);

/** The Bangla word in red above an English heading. In Bangla the heading says it already. */
export function Bn({ children, className }: { children: ReactNode; className?: string }) { const { lang } = useLang(); return lang === "en" ? <p lang="bn" className={cx("bn text-red", className ?? "text-[2rem] sm:text-[2.6rem]")}>{children}</p> : null; }
/** Section heading: the Bangla word on top, the English line rising out of its own edge the first time you see it. */
export function Title({ bn, children, text, className, light }: { bn?: string; children: ReactNode; text?: ReactNode; className?: string; light?: boolean }) {
  const ref = useRef<HTMLDivElement>(null), { lang } = useLang();
  useEffect(() => {
    if (calm()) return;
    const c = gsap.context(() => { gsap.from("[data-up]", { yPercent: 110, rotate: 2, duration: 1.1, stagger: 0.09, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 86%", once: true } }); }, ref);
    return () => c.revert();
  }, []);
  return (
    <div ref={ref} className={cx("max-w-[46rem]", className)}>
      {bn && lang === "en" && <p lang="bn" className={cx("bn overflow-clip pt-[.12em] text-[1.7rem] sm:text-[2.1rem]", light ? "text-white/90" : "text-red")}><span data-up className="inline-block">{bn}</span></p>}
      <h2 className="title-lg title-line overflow-clip pb-[.12em]"><span data-up className="inline-block origin-bottom-left">{children}</span></h2>
      {text && <p className={cx("mt-3 max-w-[56ch] text-lg", light ? "text-white/85" : "text-muted")}>{text}</p>}
    </div>
  );
}

/** Text that lights up word by word as you scroll past it. */
export function Words({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (calm()) return;
    const c = gsap.context(() => { gsap.fromTo("span", { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 48%", scrub: 0.4 } }); }, ref);
    return () => c.revert();
  }, []);
  return <p ref={ref} className={className}>{text.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>;
}
