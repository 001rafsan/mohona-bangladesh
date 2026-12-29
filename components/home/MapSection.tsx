"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useState } from "react";
import { divs, Map3D, type Mark } from "@/components/three/Map3D";
import { Title } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { dhaka, km, xy } from "@/lib/places";
import { digits } from "@/lib/i18n";
/** The map you can turn: pick a division, it lifts off the table and shows its places. */
export function MapSection() {
  const { t, c, lang } = useLang(), { divisions, places } = c, [on, setOn] = useState<string | null>(null), d = divisions.find((x) => x.name === on), list = places.filter((p) => p.div === on);
  const marks: Mark[] = [
    ...divs.filter((x) => x.name !== on).map((x): Mark => ({ id: "d" + x.name, x: x.at[0], y: x.at[1], node: <button type="button" onClick={() => setOn(x.name)} className="mark-name -translate-x-1/2 -translate-y-1/2">{c.div(x.name)}</button> })),
    ...list.map((p, i): Mark => { const [x, y] = xy(p); return { id: p.slug, x, y, z: 14, top: true, node: <Link href={`/places/${p.slug}`} className="mark-pin pop"><i className="num">{digits(lang, i + 1)}</i><span>{p.name}</span></Link> }; }),
  ];
  const at = d && divs.find((x) => x.name === d.name)!.at;
  return (
    <section aria-label={t("Map of Bangladesh")} className="relative mt-24 overflow-clip bg-mist sm:mt-32">
      <div className="wrap grid content-start pb-12 pt-16 sm:pt-20 lg:min-h-[900px] lg:grid-cols-[minmax(0,26rem)]">
        <Title className="pointer-events-none relative z-10" bn="মানচিত্র" text={t("Smaller than it looks from a bus. Touch a division to lift it up.")}>{t("Eight divisions, one delta")}</Title>
        <Map3D label={t("Map of the eight divisions")} marks={marks} active={on} shift={0.19} onDivision={(n) => setOn(n === on ? null : n)} className="-mx-4 h-[116vw] max-h-[620px] lg:absolute! lg:inset-0 lg:mx-0 lg:h-auto lg:max-h-none" />
        <div className="relative z-10 mt-2 lg:mt-6">
          <div className="flex flex-wrap gap-2">{divisions.map((x) => <button key={x.name} type="button" className="chip" aria-pressed={x.name === on} onClick={() => setOn(x.name === on ? null : x.name)}>{c.div(x.name)}</button>)}</div>
          <div className="mt-6" aria-live="polite">{d && at ? <div key={d.name} className="rise">
            <p className="flex flex-wrap items-baseline gap-x-3">{lang === "en" ? <span lang="bn" className="bn text-[2rem] text-red">{d.bn}</span> : <b className="text-[1.6rem] font-semibold text-red">{d.bn}</b>}<span className="text-muted">{t("about {n} km from Dhaka airport", { n: Math.max(10, Math.round(km(dhaka, { lat: 26.7 - at[1] / 100, lon: 88 + at[0] / 91.57 }) / 10) * 10) })}</span></p>
            <p className="mt-1 text-lg">{d.line}</p>
            <ul className="mt-4 grid gap-1.5">{list.map((p, i) => <li key={p.slug}><Link href={`/places/${p.slug}`} className="group flex items-center gap-3 rounded-2xl bg-white p-1.5 pr-4 transition-transform duration-500 ease-out-soft hover:translate-x-1.5"><Photo name={p.photo} sizes="64px" alt="" className="size-12 shrink-0 rounded-xl" /><span className="num grid size-6 shrink-0 place-items-center rounded-full bg-red text-[13px] font-semibold text-white">{digits(lang, i + 1)}</span><b className="flex-1 font-medium leading-tight">{p.name}</b>{p.bn && <span lang="bn" className="bn text-lg text-muted">{p.bn}</span>}</Link></li>)}</ul>
          </div> : <p className="max-w-[24rem] text-lg text-muted">{t("From the tea hills in the north east to the last beach in the south is less than 400 kilometres. With the ferries, call it a day and a half.")}</p>}</div>
        </div>
      </div>
    </section>
  );
}
