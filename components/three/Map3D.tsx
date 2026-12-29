"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import geo from "@/lib/geo.json";
import { calm, cx } from "@/lib/util";
import type { MapScene } from "./map";
export type Mark = { id: string; x: number; y: number; z?: number; node: ReactNode; top?: boolean };
type D = { name: string; at: number[]; rings: number[][][] };
export const divs = (geo as unknown as { divs: D[] }).divs;
const line = (r: number[][]) => "M" + r.map((p) => p.map((v) => Math.round(v * 10) / 10).join(" ")).join("L") + "Z";
const paths = divs.map((d) => ({ name: d.name, d: d.rings.map(line).join("") }));

/** The country in 3D, with ordinary HTML markers on top. A flat drawing stands in until it is ready, and stays when the browser has no WebGL. */
export function Map3D({ marks, active = null, onDivision, route, className, label, shift = 0 }: { marks: Mark[]; active?: string | null; onDivision?: (n: string) => void; route?: [number, number][]; className?: string; label: string; /** Moves the country sideways on wide boxes, as a part of the width */ shift?: number }) {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), map = useRef<MapScene | null>(null), pins = useRef(new Map<string, HTMLDivElement>()), list = useRef(marks); list.current = marks;
  const [ok, setOk] = useState(false), key = route?.map((p) => p.join()).join(" ") ?? "";
  const live = useRef({ active, route }); live.current = { active, route };
  useEffect(() => {
    const el = box.current!; let dead = false, busy = false, seen = false, ready = false, m: MapScene | null = null, ro: ResizeObserver | undefined;
    const start = async () => {
      if (m || busy || dead) return; busy = true;
      try {
        const { MapScene: M } = await import("./map"); if (dead || !cv.current) return;
        m = map.current = new M(cv.current, calm(), () => (matchMedia("(min-width: 1024px)").matches ? shift : 0), (at) => { for (const k of list.current) { const n = pins.current.get(k.id); if (n) { const [x, y] = at(k.x, k.y, k.z); n.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; n.dataset.flip = String(x > el.clientWidth - 150); } } });
        m.setActive(live.current.active); m.setRoute(live.current.route ?? []); ro = new ResizeObserver(() => m?.size()); ro.observe(el); await m.warm(); if (dead) return; ready = true; m.show(seen); setOk(true);
      } catch { /* no WebGL: the flat map stays */ }
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (ready) m?.show(seen); if (seen) start(); }, { rootMargin: "120px" });
    // Get it ready while the visitor is still looking at the top of the page.
    const early = setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 4000 }) : start()), 2600);
    io.observe(el); return () => { dead = true; clearTimeout(early); io.disconnect(); ro?.disconnect(); m?.dispose(); map.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { map.current?.setActive(active); }, [active]);
  useEffect(() => { map.current?.setRoute(live.current.route ?? []); }, [key]);
  useEffect(() => { map.current?.setHover(null); }, [marks]);
  const spot = (e: React.PointerEvent | React.MouseEvent) => { const r = cv.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  return (
    <div ref={box} role="group" aria-label={label} className={cx("relative overflow-clip", className)}
      onPointerMove={(e) => { if (e.pointerType !== "mouse" || !map.current) return; const [x, y] = spot(e), r = box.current!; map.current.setAim((x / r.clientWidth) * 2 - 1, (y / r.clientHeight) * 2 - 1); const n = onDivision ? map.current.pick(x, y) : null; map.current.setHover(n); cv.current!.style.cursor = n ? "pointer" : ""; }} onPointerLeave={() => { map.current?.setAim(0, 0); map.current?.setHover(null); }}>
      <svg viewBox="-60 -30 555 680" aria-hidden className={cx("absolute inset-0 m-auto h-[88%] w-[88%] transition-opacity duration-700 lg:left-[var(--shift)]", ok && "opacity-0")} style={{ "--shift": `${shift * 200}%` } as React.CSSProperties}>
        {paths.map((p) => <path key={p.name} d={p.d} fill={p.name === active ? "#c8371f" : "#3d8a68"} stroke="#edf3f1" strokeWidth="2" onClick={() => onDivision?.(p.name)} />)}
        {route && route.length > 1 && <path d={"M" + route.map((p) => p.join(" ")).join("L")} fill="none" stroke="#c8371f" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />}
        {!ok && marks.map((m) => <circle key={m.id} cx={m.x} cy={m.y} r="6" fill="#fff" stroke="#0b2523" strokeWidth="2.5" />)}
      </svg>
      <canvas ref={cv} aria-hidden className={cx("absolute inset-0 h-full w-full transition-opacity duration-700", ok ? "opacity-100" : "opacity-0")} onClick={(e) => { const n = map.current?.pick(...spot(e)); if (n) onDivision?.(n); }} />
      {marks.map((m) => <div key={m.id} ref={(n) => { if (n) pins.current.set(m.id, n); else pins.current.delete(m.id); }} className={cx("absolute left-0 top-0 h-0 w-0", !ok && "invisible", m.top ? "z-[3]" : "z-[2]", "hover:z-[5] focus-within:z-[5]")}>{m.node}</div>)}
    </div>
  );
}
