"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Photo } from "@/components/ui/Photo";
import { calm } from "@/lib/util";
gsap.registerPlugin(ScrollTrigger);
const GAP = 330, EYE = 1000, FAR = 2700;
/** You fly through the photos while you scroll. The title stays in the middle, where nothing passes. */
export function Fly({ photos, children }: { photos: string[]; children: ReactNode }) {
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current!, world = el.querySelector<HTMLElement>(".fly-world")!, all = [...world.children] as HTMLElement[], still = calm(), way = GAP * (photos.length - 1) - 800; let p = 0, mx = 0, my = 0, tx = 0, ty = 0;
    const draw = () => { const cam = p * way; world.style.transform = `rotateY(${(mx * 4).toFixed(2)}deg) rotateX(${(-my * 3).toFixed(2)}deg)`; all.forEach((e, i) => { const z = 180 - i * GAP + cam, near = z > EYE * 0.82; e.style.visibility = near || z < -FAR ? "hidden" : "visible"; if (near) return; e.style.transform = `translate(-50%,-50%) translate3d(var(--x),var(--y),${z.toFixed(0)}px) rotateY(var(--ry))`; e.style.opacity = String(Math.min(1, Math.max(0, (z + FAR) / 1300)) * Math.min(1, (EYE * 0.82 - z) / 260)); }); };
    draw(); if (still) return;
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => { p = s.progress; draw(); } }), move = (e: PointerEvent) => { if (e.pointerType === "mouse") { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; } };
    const tick = () => { if (!st.isActive && scrollY > 4) return; if (Math.abs(tx - mx) + Math.abs(ty - my) < 0.004) return; mx += (tx - mx) * 0.06; my += (ty - my) * 0.06; draw(); }; gsap.ticker.add(tick); addEventListener("pointermove", move, { passive: true });
    return () => { st.kill(); gsap.ticker.remove(tick); removeEventListener("pointermove", move); };
  }, [photos.length]);
  return (
    <section ref={box} className="fly relative h-[330svh] motion-reduce:h-auto">
      <div className="fly-stage sticky top-0 h-svh min-h-[560px] overflow-hidden motion-reduce:relative">
        <div aria-hidden className="fly-world">{photos.map((n, i) => { const a = i * 2.4 + 0.5, m = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))), x = Math.cos(a) / m, y = Math.sin(a) / m; return <div key={n + i} className="fly-photo" style={{ "--cx": x.toFixed(3), "--cy": y.toFixed(3), "--sy": i % 2 ? -1 : 1, "--ry": `${(-x * 16).toFixed(1)}deg`, aspectRatio: i % 3 === 1 ? "3 / 4" : "4 / 3" } as React.CSSProperties}><Photo name={n} first={i < 3} sizes="560px" alt="" className="size-full rounded-[22px]" /></div>; })}</div>
        <div className="fly-text wrap">{children}</div>
      </div>
    </section>
  );
}
