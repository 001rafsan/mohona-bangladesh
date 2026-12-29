import { gsap } from "gsap";
import { photos, src } from "./photos";
/** The zoom from one page to the next. A picture (or a circle with a word) grows from where you clicked until it fills the screen,
 *  the new page is put behind it, and then you fly on through the picture. It lives outside React, so it survives the change of page. */
type Box = { left: number; top: number; width: number; height: number };
export type Flight = { from: Box; round: number; photo?: string; /** The very picture that was clicked, already loaded */ shown?: string; word?: string; push: () => void };
let layer: HTMLElement | null = null, arrived: (() => void) | null = null;
export const flying = () => !!layer;
/** Called when a new page stands in the document. */
export const land = () => { arrived?.(); arrived = null; };
const nap = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export async function fly({ from, round, photo, shown, word, push }: Flight) {
  if (layer) return; const p = photo ? photos[photo] : undefined, W = document.documentElement.clientWidth, H = innerHeight;
  const el = document.createElement("div"); layer = el; el.className = "zoom"; el.setAttribute("aria-hidden", "true"); el.setAttribute("popover", "manual");
  const pic = document.createElement("div"); pic.className = "zoom-pic"; el.append(pic); if (p) { pic.style.backgroundColor = p.tone; pic.style.backgroundImage = `url(${p.tiny})`; }
  const add = (u: string) => { const i = new Image(); i.src = u; i.alt = ""; pic.append(i); return i; };
  if (shown) add(shown); if (photo && p) { const u = src(photo, W > 900 ? 1600 : 960); if (!shown?.endsWith(u)) add(u); }
  if (word) { const w = document.createElement("b"); w.textContent = word; pic.append(w); }
  document.body.append(el); try { el.showPopover(); } catch {} dispatchEvent(new Event("scroll-lock"));
  const s = Math.max(from.width / W, from.height / H, 0.02), cut = (a: number, b: number) => Math.max(0, (a - b / s) / 2);
  const small = { x: from.left + from.width / 2 - W / 2, y: from.top + from.height / 2 - H / 2, scale: s, clipPath: `inset(${cut(H, from.height)}px ${cut(W, from.width)}px round ${round / s}px)` };
  await gsap.timeline().fromTo(el, small, { x: 0, y: 0, scale: 1, clipPath: "inset(0px 0px round 0px)", duration: 0.8, ease: "power3.inOut" }, 0).fromTo(pic, { scale: word ? 1 : 1.12 }, { scale: 1, duration: 0.8, ease: "power3.inOut" }, 0).then();
  gsap.set(el, { clearProps: "transform,clipPath" }); const here = new Promise<void>((r) => { arrived = r; }); push();
  const drift = gsap.to(pic, { scale: 1.12, duration: 5, ease: "none" }); // keeps moving while the page is on its way
  await Promise.race([here, nap(9000)]); arrived = null;
  const top = document.querySelector<HTMLImageElement>("#main img[fetchpriority=high]"); await Promise.race([Promise.all([top?.decode().catch(() => {}), nap(90)]), nap(700)]);
  drift.kill(); dispatchEvent(new Event("page-in"));
  await gsap.timeline().to(pic, { scale: word ? 1.9 : 1.75, duration: 0.95, ease: "power2.in" }, 0).fromTo(el, { "--hole": "0%" }, { "--hole": "125%", duration: 0.95, ease: "power2.inOut" }, 0).then();
  el.remove(); layer = null; dispatchEvent(new Event("scroll-free"));
}
