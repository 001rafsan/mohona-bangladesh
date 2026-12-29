"use client";
import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { Photo } from "@/components/ui/Photo";
import { Plate } from "./Plate";
import type { Taste } from "@/lib/food";
import { cx } from "@/lib/util";
import { Hot, icons } from "./bits";
/** The dishes as cards standing in a half circle. The one in front turns round and tells you about itself. */
export function Dishes() {
  const { t, c } = useLang(), [taste, setTaste] = useState<Taste | null>(null), [at, setAt] = useState(0), list = c.food.filter((f) => !taste || f.taste === taste), N = list.length, drag = useRef<number | null>(null), moved = useRef(false);
  const go = (d: number) => setAt((a) => (a + d + N) % N), pick = (x: Taste | null) => { setTaste(x); setAt(0); };
  return (
    <div>
      <div className="noscroll mt-8 overflow-x-auto"><div role="group" aria-label={t("Kind of food")} className="mx-auto flex w-max gap-2 px-4">{[null, ...c.tastes].map((x) => { const I = x && icons[x.id]; return <button key={x?.id ?? "all"} type="button" className="chip chip-sea" aria-pressed={taste === (x?.id ?? null)} onClick={() => pick(x?.id ?? null)}>{I && <I size={17} />}{x ? x.name : t("Everything")}</button>; })}</div></div>
      <div className="relative mt-24 sm:mt-28" role="group" aria-roledescription="carousel" aria-label={t("Famous dishes")} onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
        <ul className="dishes" onPointerDown={(e) => { drag.current = e.clientX; moved.current = false; }} onPointerMove={(e) => { if (drag.current === null || !(e.buttons & 1)) return; const d = e.clientX - drag.current; if (Math.abs(d) > 60) { moved.current = true; drag.current = e.clientX; go(d < 0 ? 1 : -1); } }} onPointerUp={() => { drag.current = null; }} onClickCapture={(e) => { if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false; } }}>
          {list.map((f, i) => { let d = i - at; if (d > N / 2) d -= N; if (d < -N / 2) d += N; const on = d === 0, far = Math.abs(d) > 2, I = icons[f.taste]; return (
            <li key={f.slug} className="dish" data-on={on} aria-hidden={!on} style={{ "--d": d, "--a": Math.abs(d), opacity: far ? 0 : 1, visibility: Math.abs(d) > 3 ? "hidden" : "visible", zIndex: 10 - Math.abs(d) } as React.CSSProperties}>
              <div className="dish-in">
                <button type="button" tabIndex={-1} onClick={() => setAt(i)} className="dish-front"><Photo name={f.photo} sizes="380px" alt="" className="absolute inset-0" /><span className="absolute inset-0 bg-gradient-to-t from-[#042527]/90 via-[#042527]/15 to-transparent" /><span className="absolute inset-x-5 bottom-6 text-center"><I size={30} strokeWidth={1.4} className="mx-auto" /><b className="mt-2.5 block text-xl font-semibold">{f.name}</b></span></button>
                <div data-fly className="dish-back" inert={!on}>
                  <Plate f={f} sizes="300px" className="dish-plate" />
                  <b className="mt-3 block text-[1.6rem] font-semibold leading-tight tracking-[-.02em]">{f.name}</b>
                  <p className="mt-2.5 leading-relaxed text-white/85">{f.line}</p>
                  <p className="mt-4 flex items-center justify-center gap-2 text-[15px]"><MapPin size={17} />{f.home}</p><Hot n={f.hot} className="mt-1.5 justify-center text-[15px]" />
                  <Link href={`/food/${f.slug}`} className="btn btn-cream mt-auto">{t("All about it")}<ArrowRight size={18} /></Link>
                </div>
              </div>
            </li>); })}
        </ul>
        <button type="button" className="edge-btn left-0 rounded-r-full pr-1" aria-label={t("Dish before")} onClick={() => go(-1)}><ChevronLeft size={26} /></button>
        <button type="button" className="edge-btn right-0 rounded-l-full pl-1" aria-label={t("Next dish")} onClick={() => go(1)}><ChevronRight size={26} /></button>
        <p className="sr-only" aria-live="polite">{list[at]?.name}</p>
      </div>
    </div>
  );
}
const span = ["row-span-2", "row-span-1", "row-span-3", "row-span-4", "row-span-3", "row-span-2", "row-span-1"], firstShown = ["fuchka", "jilapi", "kala-bhuna", "khichuri", "ilish", "roshmalai", "pitha"];
/** Photos of different heights, seven first and then all of them. */
export function Table() {
  const { t, c } = useLang(), [all, setAll] = useState(false), list = [...firstShown.map((s) => c.food.find((f) => f.slug === s)!), ...c.food.filter((f) => !firstShown.includes(f.slug))].slice(0, all ? undefined : 7);
  return (
    <div className="mt-12"><ul className="table-grid">{list.map((f, i) => <li key={f.slug} className={cx("rise-3d", i > 13 ? "row-span-2 md:col-span-2" : span[i % 7])}><Link href={`/food/${f.slug}`} className="tilt group relative block size-full overflow-hidden rounded-[24px]"><Photo name={i === 1 ? "shahi" : f.photo} sizes="(max-width: 700px) 46vw, 340px" alt="" className="absolute inset-0" imgClass="transition-transform duration-[1.2s] ease-out-soft group-hover:scale-110" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#042527]/85 to-transparent p-5 pt-14 font-semibold">{f.name}</span></Link></li>)}</ul>
      {!all && <p className="mt-10 text-center"><button type="button" className="btn btn-cream" onClick={() => setAll(true)}>{t("See all {n}", { n: c.food.length })}</button></p>}</div>
  );
}
