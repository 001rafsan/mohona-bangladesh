"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Title } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { festivals, upcoming, type Festival } from "@/lib/festivals";
import { digits } from "@/lib/i18n";
import { cx, today } from "@/lib/util";
/** A festival as a tall ticket. Without a photo it shows its Bangla name very large instead. */
export function Ticket({ f, next }: { f: Festival; next?: boolean }) {
  const [, m, d] = f.date.split("-").map(Number), { t, c, lang } = useLang(), big = lang === "bn" ? f.name : f.bn, day = digits(lang, d);
  return (
    <Link href={`/festivals#${f.id}`} className="ticket group relative flex h-[440px] w-[300px] shrink-0 flex-col justify-end overflow-hidden rounded-[22px] text-white sm:w-[340px]" style={{ background: f.tone }} draggable={false}>
      {f.photo ? <><Photo name={f.photo} sizes="340px" alt="" className="absolute inset-0" imgClass="transition-transform duration-[1.2s] ease-out-soft group-hover:scale-110" /><span className="absolute inset-0" style={{ background: `linear-gradient(to top, ${f.tone} 12%, ${f.tone}d9 34%, transparent 68%)` }} /></>
        : <span lang="bn" aria-hidden className="bn absolute left-6 right-4 top-[7.2rem] text-[3.9rem] leading-[1.05]! text-white/90 transition-transform duration-700 ease-out-soft group-hover:-translate-y-1.5">{big}</span>}
      <span className="absolute left-5 top-5 rounded-2xl bg-white px-4 pb-2.5 pt-2 text-center text-ink">{f.about ? <><span className="block text-[13px] leading-tight text-muted">{t("around")}</span><b className="block text-lg font-semibold leading-tight">{f.id === "nouka-baich" ? t("Aug to Sep") : `${day} ${c.short[m - 1]}`}</b></> : <><b className="num block text-[1.9rem] font-semibold leading-none tracking-[-.04em]">{day}</b><span className="text-[14px]">{c.short[m - 1]}</span></>}</span>
      {next && <span className="absolute right-5 top-5 rounded-full bg-ink/85 px-3.5 py-1.5 text-[15px]">{t("Next up")}</span>}
      <span className="relative p-6"><b className="block text-[1.5rem] font-medium leading-[1.1] tracking-[-.03em]">{f.name}</b><span className="mt-2 block leading-snug text-white/90">{f.line}</span><span className="mt-3 block text-[15px] text-white/80">{f.where}</span></span>
    </Link>
  );
}
/** The year as a row of tickets, starting with whatever comes next. */
export function Festivals() {
  const { t, c } = useLang(), [ids, setIds] = useState(() => festivals.map((f) => f.id)), list = ids.map((id) => c.festivals.find((f) => f.id === id)!), row = useRef<HTMLDivElement>(null), [edge, setEdge] = useState<[boolean, boolean]>([true, false]);
  useEffect(() => { setIds(upcoming(today()).map((f) => f.id)); }, []);
  const look = () => { const r = row.current; if (r) setEdge([r.scrollLeft < 8, r.scrollLeft > r.scrollWidth - r.clientWidth - 8]); };
  const move = (d: number) => row.current?.scrollBy({ left: d * Math.min(row.current.clientWidth * 0.8, 1068), behavior: "smooth" });
  // Drag with the mouse, without opening the link you let go on.
  const drag = useRef<{ x: number; s: number; far: boolean } | null>(null);
  return (
    <section aria-label={t("Festivals")} className="mt-24 sm:mt-32">
      <div className="wrap flex flex-wrap items-end justify-between gap-6"><Title bn="বারো মাসে তেরো পার্বণ" text={t("Thirteen festivals in twelve months, the saying goes. Some follow the moon, so check the date before you book.")}>{t("What is on, and when")}</Title>
        <div className="flex gap-2.5 pb-1"><button type="button" className="round-btn" aria-label={t("Earlier festivals")} disabled={edge[0]} onClick={() => move(-1)}><ArrowLeft size={20} /></button><button type="button" className="round-btn" aria-label={t("Later festivals")} disabled={edge[1]} onClick={() => move(1)}><ArrowRight size={20} /></button></div></div>
      <div ref={row} onScroll={look} className="noscroll mt-9 cursor-grab touch-pan-x touch-pan-y select-none overflow-x-auto active:cursor-grabbing"
        onPointerDown={(e) => { if (e.pointerType === "mouse" && e.button === 0) drag.current = { x: e.clientX, s: row.current!.scrollLeft, far: false }; }} onPointerMove={(e) => { const d = drag.current; if (d && e.buttons === 1) { if (Math.abs(e.clientX - d.x) > 5) d.far = true; row.current!.scrollLeft = d.s - (e.clientX - d.x); } }} onClickCapture={(e) => { if (drag.current?.far) { e.preventDefault(); e.stopPropagation(); } drag.current = null; }}>
        <ul className="flex w-max gap-4 px-[max(clamp(16px,3.4vw,48px),calc((100vw-1360px)/2+48px))]">{list.map((f, i) => <li key={f.id} className={cx("swing", i % 2 ? "pt-8" : "pb-8")}><Ticket f={f} next={i === 0} /></li>)}</ul>
      </div>
      <div className="wrap mt-4"><Link href="/festivals" className="link inline-block py-2 font-medium">{t("See the whole year")}</Link></div>
    </section>
  );
}
