"use client";
import type { CSSProperties } from "react";
import sizes from "@/lib/layers.json";
import { base } from "@/lib/base";
import { fit } from "@/lib/fit";
import { photos } from "@/lib/photos";
import type { Layer } from "@/lib/places";
import { cx } from "@/lib/util";
import { useLang } from "./Lang";

const S = sizes as Record<string, { max: number; r: number }>;

function Half({ k, side, first, alt }: { k: string; side: "front" | "back"; first?: boolean; alt: string }) {
  const big = S[k].max;
  return (
    <picture>
      <source media="(max-width: 700px)" srcSet={`${base}/photos/${k}-${side}-1200.webp`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}/photos/${k}-${side}-1600.webp`} srcSet={`${base}/photos/${k}-${side}-1600.webp 1600w, ${base}/photos/${k}-${side}-${big}.webp ${big}w`} sizes="max(100vw, 150vh)" alt={alt} draggable={false} decoding="async" loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} />
    </picture>
  );
}

/** The photo in two layers with its name standing in between. Moving parts carry data-l so an animation can find them. */
export function Scene({ layer, name, first, want, className, children }: { layer: Layer; name: string; first?: boolean; want?: number; className?: string; children?: React.ReactNode }) {
  const { c } = useLang();
  const box = { "--r": S[layer.key].r, "--x": layer.x, "--v": layer.v, "--y": layer.y, "--ym": layer.ym, "--z": layer.zoom, "--wx": layer.wx, backgroundColor: photos[layer.key].tone } as CSSProperties;
  return (
    <div className={cx("scene", className)} style={box}>
      <div data-l="back" className="absolute inset-0"><div className="cover"><Half k={layer.key} side="back" first={first} alt="" /></div></div>
      <div className="behind" aria-hidden>
        <div data-l="name" className={cx("fit", layer.dark ? "text-ink" : "text-white")} style={fit(name, want, undefined, layer.fill)}>{name.split(" ").map((w, i) => <span key={i}>{w}</span>)}</div>
      </div>
      {children}
      <div data-l="front" className="absolute inset-0"><div className="cover"><Half k={layer.key} side="front" first={first} alt={c.alt(layer.key)} /></div></div>
    </div>
  );
}
