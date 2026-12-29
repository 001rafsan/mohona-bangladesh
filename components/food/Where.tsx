"use client";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Map3D, type Mark } from "@/components/three/Map3D";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { Plate } from "./Plate";
import { homes } from "@/lib/food";
import { xy } from "@/lib/places";
import { cx } from "@/lib/util";
/** Which town is famous for what: a list next to the map, each lighting up the other. */
export function Where() {
  const { t, c } = useLang(), [hot, setHot] = useState("kala-bhuna"), list = homes.map((h) => ({ ...h, f: c.dish(h.slug)! }));
  const marks: Mark[] = useMemo(() => homes.map((h) => { const [x, y] = xy(h), f = c.dish(h.slug)!, on = hot === h.slug; return { id: h.slug, x, y, z: 8, top: on, node: <Link href={`/food/${h.slug}`} aria-label={`${f.name}, ${f.home}`} data-on={on} onPointerEnter={() => setHot(h.slug)} className="mark-plate"><Plate f={f} sizes="96px" className="size-full" /><span>{f.name}</span></Link> }; }), [c, hot]);
  return (
    <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-center gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <ul className="divide-y divide-[#063739]/15 border-y border-[#063739]/15">{list.map(({ slug, f }) => <li key={slug} onPointerEnter={() => setHot(slug)}><Link href={`/food/${slug}`} onFocus={() => setHot(slug)} className="group flex items-center gap-4 py-3.5"><Plate f={f} sizes="96px" className="size-12 shrink-0" /><span className="min-w-0 flex-1"><b className="block text-lg font-semibold leading-tight">{f.name}</b><span className="block text-[15px] opacity-80">{f.home}</span></span><ArrowRight size={19} className={cx("transition-[transform,opacity] duration-300", hot === slug ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0")} /></Link></li>)}</ul>
      <Map3D label={t("Map of famous dishes")} marks={marks} active={list.find((h) => h.slug === hot)?.div ?? null} className="h-[112vw] max-h-[640px] lg:h-[700px] lg:max-h-none" />
    </div>
  );
}
