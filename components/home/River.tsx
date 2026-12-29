"use client";
import { base } from "@/lib/base";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Photo } from "@/components/ui/Photo";
import { Title } from "@/components/ui/Lines";
import { blot } from "@/components/ui/Torn";
import { river as riverBn } from "@/lib/bn/more";
import { digits } from "@/lib/i18n";
import { code, routes } from "@/lib/routes";
import { calm, cx } from "@/lib/util";
gsap.registerPlugin(ScrollTrigger);
const r = routes[0], say: Record<string, [string, string]> = {
  "old-dhaka": ["sadarghat", "Two days in the lanes, then down to Sadarghat with your bag at five in the afternoon."],
  sonargaon: ["panam", "A short hop first. One empty street of old houses, and a loom where a single sari takes months."],
  barishal: ["guava", "The night launch drops you here at dawn. Breakfast is on a boat, bought from another boat."],
  bagerhat: ["sixtydome", "One day on dry land, for the mosque with more domes than its name admits."],
  sundarbans: ["sundarbans", "Three nights on the water. No signal, no road, and the tide decides when you move."],
  kuakata: ["kuakata", "The land simply stops. Stay for one sunset and one sunrise, both from the same beach."],
};
let d = 1; const list = r.stops.map((s) => { const a = d; d += s.nights; return { slug: s.slug, photo: say[s.slug][0], text: say[s.slug][1], a, b: d - 1 }; });
type P = [number, number];
/** A soft curve through every point. */
const curve = (p: P[]) => p.reduce((s, [x, y], i) => { if (!i) return `M${x} ${y}`; const a = p[i - 2] ?? p[i - 1], b = p[i - 1], n = p[i + 1] ?? [x, y], k = 0.19; return s + `C${b[0] + (x - a[0]) * k} ${b[1] + (y - a[1]) * k} ${x - (n[0] - b[0]) * k} ${y - (n[1] - b[1]) * k} ${x} ${y}`; }, "");

/** A river that winds down the page between the stops. The boat is a real one, and it goes where you scroll. */
export function River() {
  const { t, c, lang } = useLang(), route = c.routes[0], stops = list.map((s) => ({ ...s, p: c.place(s.slug)!, text: lang === "bn" ? riverBn[s.slug] : s.text, day: lang === "bn" ? digits("bn", s.a === s.b ? `দিন ${s.a}` : `দিন ${s.a} ${s.b - s.a > 1 ? "থেকে" : "ও"} ${s.b}`) : s.a === s.b ? `Day ${s.a}` : `Days ${s.a} ${s.b - s.a > 1 ? "to" : "and"} ${s.b}` }));
  const box = useRef<HTMLDivElement>(null), line = useRef<SVGPathElement>(null), done = useRef<SVGPathElement>(null), boat = useRef<HTMLDivElement>(null), [path, setPath] = useState(""), [size, setSize] = useState<P>([0, 0]);
  useEffect(() => {
    const el = box.current!; const f = () => {
      const o = el.getBoundingClientRect(), p: P[] = [], wide = innerWidth >= 900;
      const dots = [...el.querySelectorAll<HTMLElement>("[data-dot]")].map((e) => { const b = e.getBoundingClientRect(); return [b.left - o.left + b.width / 2, b.top - o.top + b.height / 2] as P; });
      dots.forEach(([x, y], i) => { if (!i) p.push(...(wide ? [[o.width + 160, -170], [o.width * 0.74, -40]] as P[] : [[x + 10, -20]] as P[])); if (wide) p.push([x, y - 95]); p.push([x, y]); if (wide) p.push([x, y + 95]); const n = dots[i + 1]; if (n) p.push(wide ? [o.width * (i % 2 ? 0.24 : 0.76), (y + n[1]) / 2] : [x + (i % 2 ? -16 : 16), (y + n[1]) / 2]); });
      const l = dots[dots.length - 1]; p.push(wide ? [l[0] + 60, o.height + 30] : [l[0], o.height + 10]); setSize([Math.round(o.width), Math.round(o.height)]); setPath(curve(p));
    }; f(); const ro = new ResizeObserver(f); ro.observe(el); return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const L = line.current, B = boat.current; if (!path || !L || !B) return; const len = L.getTotalLength(), N = 260, ys = Array.from({ length: N + 1 }, (_, i) => L.getPointAtLength((len * i) / N).y); for (let i = 1; i <= N; i++) ys[i] = Math.max(ys[i], ys[i - 1]);
    const at = (y: number) => { let a = 0, b = N; while (a < b) { const m = (a + b) >> 1; if (ys[m] < y) a = m + 1; else b = m; } const p = ys[a - 1] ?? 0; return ((a - (a && ys[a] > p ? (ys[a] - y) / (ys[a] - p) : 0)) / N) * len; };
    let dots = -1; // red dots behind the boat
    const put = (s: number) => { s = Math.min(len - 1, Math.max(1, s)); const p = L.getPointAtLength(s), q = L.getPointAtLength(Math.min(len, s + 14)), o = L.getPointAtLength(Math.max(0, s - 14)); B.style.transform = `translate3d(${p.x}px,${p.y}px,0) rotate(${(Math.atan2(q.y - o.y, q.x - o.x) * 180) / Math.PI}deg)`; const k = Math.floor(s / 11.1); if (k !== dots) { dots = k; done.current?.setAttribute("stroke-dasharray", "0.1 11 ".repeat(Math.max(1, k)) + "0 99999"); } };
    const go = { s: 0 }, goal = () => Math.min(len, Math.max(0, at(innerHeight * 0.56 - box.current!.getBoundingClientRect().top)));
    if (calm()) { put(len * 0.04); return; }
    go.s = goal(); put(go.s); const st = ScrollTrigger.create({ trigger: box.current, start: "top bottom", end: "bottom top", onUpdate: () => gsap.to(go, { s: goal(), duration: 0.9, ease: "power2.out", overwrite: true, onUpdate: () => put(go.s) }) });
    return () => { st.kill(); gsap.killTweensOf(go); };
  }, [path]);
  return (
    <section aria-label={route.name} className="mt-24 overflow-x-clip pb-6 sm:mt-32">
      <div className="wrap"><Title bn={r.bn} text={t("Ten days, six stops, and a boat for most of it. This is the trip we would do first.")}>{route.name}</Title></div>
      <div ref={box} className="wrap relative mt-10 sm:mt-14">
        {path && <svg aria-hidden width={size[0]} height={size[1]} viewBox={`0 0 ${size[0]} ${size[1]}`} className="pointer-events-none absolute inset-0 overflow-visible">
          <path d={path} className="river-bed" /><path ref={line} d={path} fill="none" stroke="#7fb4bb" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.1 11" />
          <path ref={done} d={path} fill="none" stroke="#c8371f" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 99999" />
        </svg>}
        <div ref={boat} aria-hidden className={cx("pointer-events-none absolute left-0 top-0 z-[3] h-0 w-0 will-change-transform", !path && "invisible")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${base}/photos/boat.webp`} alt="" className="river-boat" /></div>
        <ol className="relative">
          {stops.map((s, i) => <li key={s.p.slug} data-fly className={cx("river-stop", i % 2 === 1 && "flip")}>
            <Link href={`/places/${s.p.slug}`} tabIndex={-1} aria-hidden className="group river-photo block"><div className="blot aspect-[9/7]" style={blot((i % 6) + 1)}><Photo name={s.photo} sizes="(max-width: 900px) 80vw, 560px" alt="" className="size-full" imgClass="transition-transform duration-[1.4s] ease-out-soft group-hover:scale-110" /></div></Link>
            <span data-dot aria-hidden className="river-dot" />
            <div className="river-text"><p className="text-muted">{s.day}</p><h3 className="title-md mt-1"><Link href={`/places/${s.p.slug}`} className="hover:text-blue">{s.p.name}</Link></h3><p className="mt-2 text-lg">{s.text}</p></div>
          </li>)}
        </ol>
      </div>
      <div className="wrap relative z-[4] mt-10 flex justify-center"><Link href={`/plan?t=${code(r.stops)}`} className="btn btn-ink">{t("Open this trip in the planner")}<ArrowRight size={18} /></Link></div>
    </section>
  );
}
