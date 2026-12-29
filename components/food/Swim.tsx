"use client";
import { useEffect, useRef, useState } from "react";
import type { Pose, Sea } from "@/components/three/sea";
import { calm, cx } from "@/lib/util";
/** The canvas behind the words of the food page. Every section says where the fish should be with data-fish="x,y,length,turn,nose" and, for upright screens, data-fish-up. */
export function Swim() {
  const cv = useRef<HTMLCanvasElement>(null), [ok, setOk] = useState(false);
  useEffect(() => { const d = document.documentElement; d.dataset.top = "dark"; return () => { delete d.dataset.top; }; }, []);
  useEffect(() => {
    let sea: Sea | null = null, dead = false; const page = cv.current!.closest<HTMLElement>("[data-sea]")!, hero = page.querySelector<HTMLElement>("[data-hero]"); let stops: { y: number; p: Pose }[] = [];
    const read = () => { const up = innerWidth / innerHeight < 0.9, o = page.getBoundingClientRect().top; stops = [...page.querySelectorAll<HTMLElement>("[data-fish]")].map((e) => { const [x, y, s, ry, rz] = ((up && e.dataset.fishUp) || e.dataset.fish!).split(",").map(Number), b = e.getBoundingClientRect(); return { y: b.top - o + b.height / 2, p: { x, y, s, ry, rz } }; }); };
    const pose = (): Pose => { const m = innerHeight / 2 - page.getBoundingClientRect().top; if (!stops.length) return { x: 2, y: 0.5, s: 0.4, ry: 0, rz: 0 }; let i = stops.findIndex((s) => s.y > m); if (i < 0) return stops[stops.length - 1].p; if (!i) return stops[0].p; const a = stops[i - 1], b = stops[i], r = (m - a.y) / (b.y - a.y), f = r * r * (3 - 2 * r), l = (k: keyof Pose) => a.p[k] + (b.p[k] - a.p[k]) * f; return { x: l("x"), y: l("y"), s: l("s"), ry: l("ry"), rz: l("rz") }; };
    const start = async () => { try { const { Sea: S } = await import("@/components/three/sea"); if (dead || !cv.current) return; read(); sea = new S(cv.current, pose, () => { const b = hero?.getBoundingClientRect(); return b ? { top: b.top, height: b.height } : null; }, calm()); await sea.warm(); if (dead) return sea.dispose(); sea.show(!document.hidden); setOk(true); page.dataset.sea = "on"; } catch { /* no WebGL: the still picture stays */ } };
    start(); const ro = new ResizeObserver(() => { read(); sea?.size(); }); ro.observe(page); ro.observe(document.documentElement);
    const vis = () => sea?.show(!document.hidden), move = (e: PointerEvent) => { if (e.pointerType === "mouse") sea?.setAim((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); }, sc = () => { if (calm()) sea?.show(true); };
    document.addEventListener("visibilitychange", vis); addEventListener("pointermove", move, { passive: true }); addEventListener("scroll", sc, { passive: true });
    // The canvas rests while the page is not on the screen, for example at the footer.
    const io = new IntersectionObserver(([e]) => { if (sea) sea.show(e.isIntersecting && !document.hidden); }); io.observe(page);
    return () => { dead = true; ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", vis); removeEventListener("pointermove", move); removeEventListener("scroll", sc); sea?.dispose(); };
  }, []);
  return <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]"><canvas ref={cv} className={cx("sticky top-0 h-svh w-full transition-opacity duration-700", ok ? "opacity-100" : "opacity-0")} /></div>;
}
