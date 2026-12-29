import { advice as adviceEn, words, type Advice } from "./advice";
import { alts } from "./bn/alts";
import { food as foodBn } from "./bn/food";
import * as B from "./bn/more";
import { places as placesBn } from "./bn/places";
import { festivals as festivalsEn, type Festival } from "./festivals";
import { food as foodEn, tastes as tastesEn, type Food } from "./food";
import { digits, type Lang } from "./i18n";
import { photos } from "./photos";
import { divisions as divisionsEn, kinds as kindsEn, places as placesEn, type Place } from "./places";
import { routes as routesEn, type Route } from "./routes";
import { seasons as seasonsEn, type Season } from "./seasons";
import { menu as menuEn } from "./site";
import { things as thingsEn, type Thing } from "./things";
import { months as monthsEn, runs } from "./util";

const monthsBn = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const names: Record<string, string> = { jaflong: "জাফলং আর বিছনাকান্দি", barishal: "বরিশালের খাল-বিল", "saint-martin": "সেন্ট মার্টিন দ্বীপ" };

function english() {
  return { places: placesEn, kinds: kindsEn, divisions: divisionsEn, things: thingsEn, festivals: festivalsEn, seasons: seasonsEn, routes: routesEn, advice: adviceEn, words, menu: menuEn, food: foodEn, tastes: tastesEn, months: monthsEn, short: monthsEn.map((m) => m.slice(0, 3)) };
}
/** In Bangla the `bn` fields are empty, because the main text already is the Bangla one. */
function bangla(): ReturnType<typeof english> {
  const places: Place[] = placesEn.map((p) => { const b = placesBn[p.slug]; return { ...p, name: names[p.slug] ?? p.bn, big: b.big ?? p.bn, bn: "", line: b.line, text: b.text, see: b.see, how: b.how, rule: b.rule }; });
  const things: Thing[] = thingsEn.map((t, i) => ({ ...t, ...B.things[t.id], bn: "", letter: digits("bn", i + 1) }));
  const festivals: Festival[] = festivalsEn.map((f) => ({ ...f, ...B.festivals[f.id], name: f.bn, bn: "" }));
  const seasons: Season[] = seasonsEn.map((s) => { const b = B.seasons[s.id]; return { ...s, big: s.bn, name: s.bn, bn: "", when: b.when, temp: b.temp, line: b.line, text: b.text, cards: s.cards.map((c, i) => ({ ...c, title: b.cards[i][0], text: b.cards[i][1] })) }; });
  const routes: Route[] = routesEn.map((r) => ({ ...r, ...B.routes[r.id], name: r.bn, bn: "" }));
  const advice: Advice[] = adviceEn.map((a) => ({ ...a, ...B.advice[a.id], name: a.bn, bn: "" }));
  const food: Food[] = foodEn.map((f) => ({ ...f, ...foodBn[f.slug], name: f.bn, bn: "" }));
  return {
    places, things, festivals, seasons, routes, advice, words, food, months: monthsBn, short: monthsBn.map((m) => (m.length > 5 ? m.replace(/^(জানু|ফেব্রু|সেপ্টে|অক্টো|নভে|ডিসে).*/, "$1") : m)),
    kinds: kindsEn.map((k) => ({ ...k, name: k.bn, bn: "", line: B.kinds[k.id] })), divisions: divisionsEn.map((d) => ({ ...d, line: B.divisions[d.name] })), tastes: tastesEn.map((t) => ({ ...t, name: t.bn, bn: "" })),
    menu: menuEn.map((m) => { const b = B.menu[m.href]; return { ...m, name: b.name, bn: "", line: b.line, items: m.items.map((x, i) => ({ ...x, name: m.href === "/food" ? foodEn.find((f) => x.href.endsWith("/" + f.slug))?.bn ?? x.name : b.items[i] })) }; }),
  };
}
type Data = ReturnType<typeof english>;
export type Content = Data & {
  place: (slug: string) => Place | undefined; dish: (slug: string) => Food | undefined;
  /** The name of a division, which is stored by its English name. */ div: (name: string) => string;
  /** [10, 11, 0] becomes "November to January". */ span: (m: number[]) => string;
  alt: (photo: string) => string;
};
const make = (lang: Lang, d: Data): Content => ({
  ...d, place: (s) => d.places.find((p) => p.slug === s), dish: (s) => d.food.find((f) => f.slug === s),
  div: (n) => (lang === "bn" ? divisionsEn.find((x) => x.name === n)?.bn ?? n : n),
  span: (m) => runs(m).map(([a, b]) => (a < 0 ? (lang === "bn" ? "সারা বছর" : "All year") : a === b ? d.months[a] : `${d.months[a]} ${lang === "bn" ? "থেকে" : "to"} ${d.months[b]}`)).join(", "),
  alt: (k) => (lang === "bn" ? alts[k] : undefined) ?? photos[k]?.alt ?? "",
});
const both: Record<Lang, Content> = { en: make("en", english()), bn: make("bn", bangla()) };
export const content = (lang: Lang) => both[lang];
/** The photo that stands for a page, for the zoom from one page to the next. */
export const cover = (path: string) => {
  const [, a, b] = path.split(/[?#]/)[0].split("/");
  if (b) return (a === "food" ? foodEn.find((f) => f.slug === b)?.photo : placesEn.find((p) => p.slug === b)?.photo) ?? "inani";
  return ({ places: "kaptai", things: "teaman", festivals: "durga", food: "pantailish", plan: "sadarghat", about: "padma", credits: "boatsair" } as Record<string, string>)[a] ?? "inani";
};
