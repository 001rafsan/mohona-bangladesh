"use client";
import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLang, usePath } from "@/components/ui/Lang";
import { load, useStore } from "@/lib/store";
import { calm } from "@/lib/util";
import { land } from "@/lib/zoom";
import { Header } from "./Header";
gsap.registerPlugin(ScrollTrigger);
type W = { smooth?: Lenis };
/** True after the back or forward button: the browser puts the page at its old height, so we leave it there. */
let popped = false;

/** Smooth scrolling, one clock for every scroll effect, and the small message at the bottom. */
export function Shell({ children }: { children: ReactNode }) {
  const { t, lang } = useLang(), path = usePath(), note = useStore((s) => s.note);
  useEffect(() => { load(); const f = () => { popped = true; }; addEventListener("popstate", f); return () => removeEventListener("popstate", f); }, []);
  useEffect(() => {
    if (calm()) return;
    const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -96 } });
    const tick = (t: number) => lenis.raf(t * 1000), stop = () => lenis.stop(), go = () => lenis.start();
    lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    addEventListener("scroll-lock", stop); addEventListener("scroll-free", go);
    (window as unknown as W).smooth = lenis;
    return () => { removeEventListener("scroll-lock", stop); removeEventListener("scroll-free", go); gsap.ticker.remove(tick); lenis.destroy(); delete (window as unknown as W).smooth; };
  }, []);
  // Every element with the class "tilt" leans towards the pointer.
  useEffect(() => {
    if (calm() || !matchMedia("(hover: hover)").matches) return; let on: HTMLElement | null = null;
    const set = (e: HTMLElement, x: number, y: number) => { e.style.setProperty("--tx", x.toFixed(3)); e.style.setProperty("--ty", y.toFixed(3)); };
    const move = (e: PointerEvent) => { const el = (e.target as Element).closest?.<HTMLElement>(".tilt") ?? null; if (on && on !== el) set(on, 0, 0); on = el; if (el) { const b = el.getBoundingClientRect(); set(el, ((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1); } };
    addEventListener("pointermove", move, { passive: true }); return () => removeEventListener("pointermove", move);
  }, []);
  useEffect(() => {
    const l = (window as unknown as W).smooth, h = location.hash.slice(1), keep = sessionStorage.getItem("keep"), back = popped;
    // Another language: stay at the same height. Another page: start at the top.
    const stay = () => { const y = +keep! * (document.documentElement.scrollHeight - innerHeight); if (l) l.scrollTo(y, { immediate: true, force: true }); else scrollTo(0, y); };
    if (keep) stay(); else if (!h && !back) { l?.scrollTo(0, { immediate: true, force: true }); }
    const t = setTimeout(() => { l?.resize(); ScrollTrigger.refresh(); sessionStorage.removeItem("keep"); popped = false; if (keep) return stay(); if (back) return; const el = h && document.getElementById(h); if (el) { if (l) l.scrollTo(el, { offset: -96, immediate: true }); else el.scrollIntoView(); } }, 350);
    requestAnimationFrame(() => requestAnimationFrame(land));
    return () => clearTimeout(t);
  }, [path, lang]);
  return (
    <>
      <a href="#main" className="btn btn-ink fixed left-4 top-3 z-[80] -translate-y-24 focus:translate-y-0">{t("Skip to content")}</a>
      <Header />
      <main id="main">{children}</main>
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">{note && <p key={note.id} className="pop rounded-full bg-ink px-6 py-3.5 text-white shadow-xl">{note.text}</p>}</div>
    </>
  );
}
