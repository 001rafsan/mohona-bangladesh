"use client";
import { LangSwitch } from "./LangSwitch";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Scene } from "@/components/ui/Scene";
import { calm } from "@/lib/util";
import { Logo } from "./Logo";
gsap.registerPlugin(ScrollTrigger);
/** Dusk on the Padma, with the name of the site between the sky and the boats. */
export function Footer() {
  const box = useRef<HTMLElement>(null), { t, c, lang } = useLang();
  useEffect(() => { if (calm()) return; const c = gsap.context(() => { gsap.fromTo("[data-l=name]", { yPercent: 100 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".f-scene", start: "top 80%", end: "bottom 96%", scrub: 0.6 } }); }, box); return () => c.revert(); }, []);
  return (
    <footer ref={box} className="noprint relative bg-deep text-white">
      <div className="f-scene relative h-[74svh] min-h-[440px] overflow-hidden"><Scene layer={{ key: "padma", y: 32, ym: 35, x: 0.5, v: 0.4 }} name={lang === "bn" ? "মোহনা" : "MOHONA"} want={19} /><div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-deep to-transparent" /></div>
      <div className="wrap relative grid gap-x-8 gap-y-10 pb-10 pt-4 sm:grid-cols-2 lg:grid-cols-[1.35fr_repeat(5,1fr)]">
        <div><Logo /><p className="mt-4 max-w-[30ch] leading-relaxed text-white/80">{t("Mohona means the mouth of a river, the place where it stops being a river and becomes the sea.")}</p><LangSwitch long className="mt-6 text-white" /></div>
        {c.menu.map((m) => <nav key={m.href} aria-label={m.name}><Link href={m.href} className="font-medium hover:underline">{m.name}</Link><ul className="mt-2.5">{m.items.slice(0, 5).map((x) => <li key={x.name}><Link href={x.href} className="block py-1.5 text-white/75 hover:text-white">{x.name}</Link></li>)}</ul></nav>)}
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/15 py-6 text-[15px] text-white/75"><p className="max-w-[62ch]">{t("Mohona is an independent guide. It is not the Bangladesh Tourism Board and does not speak for any government office.")}</p><p className="flex gap-6"><Link className="py-2 hover:text-white" href="/about">{t("About")}</Link><Link className="py-2 hover:text-white" href="/credits">{t("Photo credits")}</Link></p></div>
    </footer>
  );
}
