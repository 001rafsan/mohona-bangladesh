"use client";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { Photo } from "@/components/ui/Photo";
import type { Taste } from "@/lib/food";
import { Hot, heat, icons } from "./bits";
/** Three questions, one dish. */
export function Finder() {
  const { t, c } = useLang(), [taste, setTaste] = useState<Taste | "">(""), [hot, setHot] = useState(3), [month, setMonth] = useState(0), [turn, setTurn] = useState(0);
  useEffect(() => setMonth(new Date().getMonth()), []);
  const fit = c.food.filter((f) => (!taste || f.taste === taste) && f.hot <= hot), now = fit.filter((f) => f.best.includes(month)), list = now.length ? [...now].sort((a, b) => a.best.length - b.best.length) : fit, f = list.length ? list[turn % list.length] : null, I = f && icons[f.taste];
  const field = "field field-sea mt-2";
  return (
    <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <form className="self-center" onSubmit={(e) => { e.preventDefault(); setTurn((x) => x + 1); }}>
        <label className="block font-medium">{t("What do you feel like?")}<select className={field} value={taste} onChange={(e) => { setTaste(e.target.value as Taste | ""); setTurn(0); }}><option value="">{t("Anything")}</option>{c.tastes.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>
        <label className="mt-5 block font-medium">{t("How much chilli can you take?")}<select className={field} value={hot} onChange={(e) => { setHot(+e.target.value); setTurn(0); }}>{heat.map((x, i) => <option key={x} value={i}>{t(["None at all", "A little", "Quite a lot", "All of it"][i])}</option>)}</select></label>
        <label className="mt-5 block font-medium">{t("When are you here?")}<select className={field} value={month} onChange={(e) => { setMonth(+e.target.value); setTurn(0); }}>{c.months.map((x, i) => <option key={x} value={i}>{x}</option>)}</select></label>
        <button type="submit" className="btn btn-cream mt-7">{t("Show me another")}</button>
      </form>
      <div aria-live="polite">{f && I ? <div key={f.slug} data-fly className="rise grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:items-center">
        <div className="max-sm:order-2"><I size={32} strokeWidth={1.4} /><h3 className="title-md mt-3">{f.name}</h3><p className="mt-2.5 text-lg text-white/85">{f.line}</p>
          <p className="mt-5 flex items-center gap-3"><MapPin size={19} className="shrink-0" />{f.home}</p><p className="mt-2 flex items-center gap-3"><CalendarDays size={19} className="shrink-0" />{f.best.length === 12 ? t("Any time of the year") : c.span(f.best)}</p><Hot n={f.hot} className="mt-2" />
          <p className="mt-6"><Link href={`/food/${f.slug}`} className="link-sea inline-flex items-center gap-2 py-2 font-semibold">{t("All about it")}<ArrowRight size={18} /></Link></p></div>
        <Photo name={f.photo} sizes="(max-width: 640px) 92vw, 380px" alt="" className="aspect-[4/5] rounded-[28px] max-sm:aspect-[4/3]" />
      </div> : <p className="grid h-full place-items-center rounded-[28px] border border-white/25 p-10 text-center text-lg">{t("Nothing like that without chilli. Be a little brave.")}</p>}</div>
    </div>
  );
}
