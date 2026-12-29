"use client";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, type ComponentProps, type MouseEvent } from "react";
import { cover } from "@/lib/content";
import { local } from "@/lib/i18n";
import { src } from "@/lib/photos";
import { calm } from "@/lib/util";
import { fly, flying } from "@/lib/zoom";
import { useLang, usePath } from "./Lang";

/** Goes to another page with the zoom. `from` is what was clicked: its picture grows, or a circle opens at the pointer. */
export function useGo() {
  const { lang } = useLang(), r = useRouter(), path = usePath();
  return useCallback((href: string, from?: Element | null, at?: { x: number; y: number }) => {
    const to = local(lang, href); if (calm() || flying() || href.split(/[?#]/)[0] === path) return r.push(to);
    r.prefetch(to);
    const pic = [...(from?.closest("[data-fly]") ?? from)?.querySelectorAll("img") ?? []].find((i) => { const b = i.getBoundingClientRect(); return b.width > 40 && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth && i.naturalWidth > 0; });
    const b = (pic?.parentElement ?? from)?.getBoundingClientRect(), x = at?.x || (b ? b.left + b.width / 2 : innerWidth / 2), y = at?.y || (b ? b.top + b.height / 2 : innerHeight / 2);
    fly({ ...(pic && b ? { from: b, round: pic.closest(".rounded-full") ? b.width / 2 : 22, shown: pic.currentSrc } : { from: { left: x - 26, top: y - 26, width: 52, height: 52 }, round: 26 }), photo: cover(href), push: () => r.push(to) });
  }, [lang, path, r]);
}
/** A link in the language of the page. Going to another page zooms, everything else behaves like any link. */
export function Link({ href, onClick, onPointerEnter, ...p }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  const { lang } = useLang(), path = usePath(), go = useGo();
  const click = (e: MouseEvent<HTMLAnchorElement>) => {
    const other = href.split(/[?#]/)[0] !== path, plain = !(e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey), el = e.currentTarget;
    if (other && plain && !e.defaultPrevented && !calm()) { e.preventDefault(); go(href, el, { x: e.clientX, y: e.clientY }); }
    onClick?.(e);
  };
  return <NextLink href={local(lang, href)} onClick={click} onPointerEnter={(e) => { onPointerEnter?.(e); if (e.pointerType === "mouse" && href.split(/[?#]/)[0] !== path) new Image().src = src(cover(href), innerWidth > 900 ? 1600 : 960); }} {...p} />;
}
export default Link;
