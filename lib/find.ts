import { content } from "./content";
import type { Lang } from "./i18n";
export type Hit = { name: string; bn: string; sub: string; href: string; photo?: string; words: string };
const plan: [string, string, string, string][] = [["Visa and entry", "ভিসা", "visa", "passport arrival fee পাসপোর্ট"], ["Permits", "অনুমতি", "permits", "hill tracts sundarbans saint martin pass permission পাস"], ["Getting around", "যাতায়াত", "around", "train launch bus flight rickshaw metro ট্রেন লঞ্চ বাস বিমান রিকশা মেট্রো"], ["Money and phone", "টাকা ও ফোন", "money", "taka cash card atm sim bkash সিম কার্ড"], ["Health and safety", "নিরাপত্তা", "safety", "water emergency 999 mosquito পানি জরুরি মশা"], ["Useful words", "দরকারি কথা", "words", "bangla language phrases hello thank you ভাষা"]];
/** Everything that can be found, shown in one language but known by the words of both. */
function build(lang: Lang): Hit[] {
  const c = content(lang), e = content("en"), b = content("bn"), L = (en: string, bn: string) => (lang === "bn" ? bn : en), other = (en: string, bn: string) => (lang === "bn" ? "" : bn) || (lang === "bn" ? "" : en);
  return [
    ...c.places.map((p, i) => ({ name: p.name, bn: other("", e.places[i].bn), sub: L(`${p.div} division`, `${c.div(p.div)} বিভাগ`), href: `/places/${p.slug}`, photo: p.photo, words: [e.places[i], b.places[i]].map((x) => [x.name, x.div, ...x.kinds, x.line, ...x.text, ...x.see.map((y) => y.join(" "))].join(" ")).join(" ") })),
    ...c.food.map((f, i) => ({ name: f.name, bn: other("", e.food[i].bn), sub: L("Food", "খাবার") + ", " + f.home, href: `/food/${f.slug}`, photo: f.photo, words: [e.food[i], b.food[i]].map((x) => [x.name, x.home, x.line, ...x.text, ...x.where.map((y) => y[0] + " " + y[1])].join(" ")).join(" ") })),
    ...c.things.map((t, i) => ({ name: t.title, bn: other("", e.things[i].bn), sub: L("Thing to do", "কী করবেন"), href: `/things#${t.id}`, photo: t.photo, words: [e.things[i], b.things[i]].map((x) => x.title + " " + x.text).join(" ") })),
    ...c.festivals.map((f, i) => ({ name: f.name, bn: other("", e.festivals[i].bn), sub: L("Festival", "উৎসব") + ", " + f.when, href: `/festivals#${f.id}`, photo: f.photo, words: [e.festivals[i], b.festivals[i]].map((x) => `${x.name} ${x.text} ${x.where}`).join(" ") })),
    ...c.divisions.map((d, i) => ({ name: L(`${d.name} division`, `${d.bn} বিভাগ`), bn: other("", d.bn), sub: L("On the map", "মানচিত্রে"), href: `/places?division=${d.name}`, words: d.name + " " + e.divisions[i].line + " " + b.divisions[i].line })),
    ...plan.map(([n, bn, id, words]) => ({ name: L(n, bn), bn: other("", bn), sub: L("Plan your trip", "প্রস্তুতি"), href: `/plan#${id}`, words: `${n} ${bn} ${words}` })),
  ];
}
const made: Partial<Record<Lang, Hit[]>> = {};
export const index = (lang: Lang) => (made[lang] ??= build(lang));
const flat = (s: string) => s.toLowerCase().normalize("NFC").replace(/['’.,]/g, "");
export function find(lang: Lang, q: string, n = 8) {
  const t = flat(q).trim().split(/\s+/).filter(Boolean); if (!t.length) return [];
  return index(lang).map((h) => { const a = flat(h.name), b = flat(h.bn), w = flat(h.words + " " + h.sub); let s = 0; for (const x of t) { const v = a.startsWith(x) || b.startsWith(x) ? 9 : a.includes(" " + x) || b.includes(x) ? 6 : a.includes(x) ? 4 : w.startsWith(x) ? 3 : w.includes(x) ? 1 : 0; if (!v) return { h, s: 0 }; s += v; } return { h, s }; }).filter((x) => x.s).sort((a, b) => b.s - a.s).slice(0, n).map((x) => x.h);
}
