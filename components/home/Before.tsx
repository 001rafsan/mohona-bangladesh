"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Photo } from "@/components/ui/Photo";
import { Title } from "@/components/ui/Lines";
import { AddTrip } from "@/components/ui/AddTrip";
import { calm, cx } from "@/lib/util";
gsap.registerPlugin(ScrollTrigger);
/** Pick a month and see where it is good to be. */
export function WhenToCome() {
  const { t, c, lang } = useLang(), { places, festivals, months, short } = c, [m, setM] = useState(0); useEffect(() => setM(new Date().getMonth()), []);
  const good = places.filter((p) => p.best.includes(m)), on = festivals.filter((f) => +f.date.slice(5, 7) - 1 === m), top = Math.max(...months.map((_, i) => places.filter((p) => p.best.includes(i)).length));
  const show = [...good].sort((a, b) => a.best.length - b.best.length).slice(0, 4);
  return (
    <section aria-label={t("When to come")} className="wrap mt-24 sm:mt-32">
      <Title bn="কখন আসবেন" text={t("Taller means more places are at their best. Pick the month you have.")}>{t("When are you coming?")}</Title>
      <div className="mt-8"><div role="group" aria-label={t("Month")} className="flex items-end gap-1 sm:gap-1.5">{months.map((x, i) => { const n = places.filter((p) => p.best.includes(i)).length; return <button key={x} type="button" aria-pressed={i === m} aria-label={t("{month}: {n} places at their best", { month: x, n })} onClick={() => setM(i)} className="month group flex-1 text-center"><span className="flex h-28 items-end sm:h-36"><span className="block w-full rounded-xl transition-[background-color,height] duration-500" style={{ height: `${Math.max(7, Math.round((n / top) * 100))}%` }} /></span><span className="mt-2.5 block text-[15px] font-medium">{lang === "bn" ? <><span className="sm:hidden">{[...new Intl.Segmenter("bn").segment(x)][0].segment}</span><span className="max-sm:hidden">{short[i]}</span></> : <>{x[0]}<span className="max-sm:hidden">{x.slice(1, 3)}</span></>}</span></button>; })}</div></div>
      <div key={m} className="mt-8"><p className="rise text-lg" aria-live="polite">{t("{month} suits {n} of our {all} places.", { month: months[m], n: good.length, all: places.length })}{on.length > 0 && <> {t("Also on:")} {on.map((f, i) => <span key={f.id}>{i > 0 && ", "}<Link className="link" href={`/festivals#${f.id}`}>{f.name}</Link></span>)}{lang === "bn" ? "।" : "."}</>}</p>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">{show.map((p, i) => <li key={p.slug} className="rise relative" style={{ "--i": i * 2 } as React.CSSProperties}><Link href={`/places/${p.slug}`} className="group block"><span className="tilt relative block overflow-hidden rounded-2xl"><Photo name={p.photo} sizes="(max-width: 1024px) 46vw, 310px" alt="" className="aspect-[4/3]" imgClass="transition-transform duration-1000 ease-out-soft group-hover:scale-105" /></span><b className="mt-3 block text-lg font-medium leading-tight tracking-[-.02em]">{p.name}</b><span className="block text-[15px] text-muted">{c.div(p.div)}</span></Link><AddTrip small slug={p.slug} name={p.name} className="absolute right-2.5 top-2.5" /></li>)}</ul>
        <Link href={`/places?month=${m + 1}`} className="link mt-6 inline-flex items-center gap-2 py-2 font-medium">{t("All {n} for {month}", { n: good.length, month: months[m] })}<ArrowRight size={18} /></Link></div>
    </section>
  );
}
const blocks = [
  { photo: "boatsair", bn: "আসা", title: "Getting in", text: "Many nationalities can get a visa when they land at Dhaka, Chattogram or Sylhet airport. It costs around 51 US dollars and covers up to 30 days. Not at land borders, though, and the list changes, so ask the nearest embassy first.", href: "/plan#visa", cta: "Visa and entry", tone: "#b5301b" },
  { photo: "rail", bn: "চলা", title: "Getting around", text: "Trains are slow and lovely, night launches are better than hotels, and a flight across the country takes under an hour. In town, take the metro when there is one and a rickshaw when there is not.", href: "/plan#around", cta: "Trains, launches, planes", tone: "#0b4a41" },
];
/** Two big photos with a block of colour laid over the corner of each. */
export function Before() {
  const box = useRef<HTMLElement>(null), { t, lang } = useLang();
  useEffect(() => { if (calm()) return; const c = gsap.context(() => { gsap.utils.toArray<HTMLElement>(".b-row").forEach((r) => { gsap.fromTo(r.querySelector(".b-panel"), { y: 90 }, { y: -40, ease: "none", scrollTrigger: { trigger: r, start: "top bottom", end: "bottom top", scrub: 0.5 } }); gsap.fromTo(r.querySelector("img"), { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: "none", scrollTrigger: { trigger: r, start: "top bottom", end: "bottom top", scrub: true } }); }); }, box); return () => c.revert(); }, []);
  return (
    <section ref={box} aria-label={t("Before you come")} className="mt-24 overflow-x-clip pb-28 sm:mt-32 sm:pb-40">
      <div className="wrap"><Title bn="আসার আগে">{t("Before you come")}</Title></div>
      {blocks.map((b, i) => <div key={b.title} data-fly className={cx("b-row relative mx-auto max-w-[1560px]", i ? "mt-24 lg:-mt-10" : "mt-10")}>
        <div className={cx("relative overflow-hidden", i ? "lg:ml-auto lg:w-[58%] lg:rounded-l-[28px]" : "lg:w-[62%] lg:rounded-r-[28px]")}><Photo name={b.photo} sizes="(max-width: 1024px) 100vw, 900px" className="aspect-[4/3] lg:aspect-[16/10.4]" /></div>
        <div className={cx("b-panel relative z-[2] mx-4 -mt-16 p-7 text-white sm:mx-10 sm:p-10 lg:absolute lg:top-[24%] lg:m-0 lg:w-[31rem] lg:p-12", i ? "lg:left-[max(4vw,calc((100%-1264px)/2))]" : "lg:right-[max(4vw,calc((100%-1264px)/2))]")} style={{ background: b.tone }}>{lang === "en" && <p lang="bn" className="bn text-[2rem]">{b.bn}</p>}<h3 className="title-md">{t(b.title)}</h3><p className="mt-4 text-lg leading-relaxed">{t(b.text)}</p><Link href={b.href} className="btn btn-white mt-7">{t(b.cta)}<ArrowRight size={18} /></Link></div>
      </div>)}
    </section>
  );
}
