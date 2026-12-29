"use client";
import { typed } from "@/lib/base";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Minus, Plus, Printer, Share2, Trash2, Wand2 } from "lucide-react";
import { Map3D, type Mark } from "@/components/three/Map3D";
import { Photo } from "@/components/ui/Photo";
import { count, digits, local } from "@/lib/i18n";
import { dhaka, km, place as spot, xy } from "@/lib/places";
import { code } from "@/lib/routes";
import { clean, say, set, useStore, type Stop } from "@/lib/store";
import { cx } from "@/lib/util";
/** The shortest order that starts near Dhaka. Tries every order for short trips and takes the nearest next stop for long ones. */
export function order(t: Stop[]) {
  const p = t.map((s) => ({ s, p: spot(s.slug)! })); if (p.length < 3) return t;
  let best = t, len = Infinity;
  if (p.length <= 8) { const go = (done: typeof p, left: typeof p, d: number) => { if (d >= len) return; if (!left.length) { len = d; best = done.map((x) => x.s); return; } left.forEach((x, i) => go([...done, x], left.filter((_, j) => j !== i), d + km(done.length ? done[done.length - 1].p : dhaka, x.p))); }; go([], p, 0); return best; }
  const left = [...p], out: Stop[] = []; let at: { lat: number; lon: number } = dhaka; while (left.length) { left.sort((a, b) => km(at, a.p) - km(at, b.p)); const n = left.shift()!; out.push(n.s); at = n.p; } return out;
}
const parse = (s: string | null) => clean((s ?? "").split(",").map((x) => { const [slug, n] = x.split("."); return { slug, nights: +n }; }));
function Inner() {
  const { t: tx, c, lang } = useLang(), { place, places, routes, months } = c;
  const trip = useStore((s) => s.trip), month = useStore((s) => s.month), ready = useStore((s) => s.ready), q = useSearchParams(), [offer, setOffer] = useState<Stop[] | null>(null), [hot, setHot] = useState<string | null>(null);
  const t = q.get("t"), m = q.get("m");
  useEffect(() => { if (!ready || !t) return; const got = parse(t); if (!got.length) return; const mm = m && +m >= 1 && +m <= 12 ? { month: +m - 1 } : {}; if (!trip.length) { set({ trip: got, ...mm }); say(tx("The trip is loaded")); } else if (code(trip) !== code(got)) setOffer(got);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, t]);
  const put = (n: Stop[]) => set({ trip: n }), nights = trip.reduce((a, s) => a + s.nights, 0), spots = trip.map((s) => place(s.slug)!), legs = spots.map((p, i) => km(i ? spots[i - 1] : dhaka, p));
  const move = (i: number, d: number) => { const n = [...trip], j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; put(n); };
  const share = async () => { const u = `${location.origin}${typed(local(lang, "/plan"))}?t=${code(trip)}${month !== null ? `&m=${month + 1}` : ""}`; try { if (navigator.share && matchMedia("(pointer: coarse)").matches) await navigator.share({ title: tx("My trip in Bangladesh"), url: u }); else { await navigator.clipboard.writeText(u); say(tx("The link to your trip is copied")); } } catch (e) { if ((e as Error).name !== "AbortError") say(tx("Copying did not work in this browser")); } };
  const marks: Mark[] = spots.map((p, i) => { const [x, y] = xy(p); return { id: p.slug, x, y, z: 4, top: hot === p.slug, node: <Link href={`/places/${p.slug}`} aria-label={p.name} data-on={hot === p.slug} className="mark-dot"><i className="num">{digits(lang, i + 1)}</i><span>{p.name}</span></Link> }; });
  const warn = (i: number) => { if (month === null) return null; const p = spots[i]; return p.shut?.includes(month) ? tx("Normally closed to visitors in {month}.", { month: months[month] }) : !p.best.includes(month) ? tx("Not at its best in {month}.", { month: months[month] }) : null; };
  const tidy = order(trip), messy = trip.length > 2 && code(tidy) !== code(trip);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div>
        {offer && <div className="rise mb-6 rounded-[22px] bg-ink p-5 text-white"><p className="text-lg">{tx("This link holds another trip:")} {offer.map((s) => place(s.slug)!.name).join(", ")}</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn btn-white btn-sm" onClick={() => { put(offer); setOffer(null); }}>{tx("Use this one")}</button><button type="button" className="btn btn-sm border-white/50!" onClick={() => setOffer(null)}>{tx("Keep mine")}</button></div></div>}
        <div className="flex flex-wrap items-end gap-3">
          <label className="min-w-[11rem] flex-1"><span className="mb-1.5 block font-medium">{tx("Add a place")}</span><select className="field" value="" onChange={(e) => { const p = place(e.target.value); if (p) { put([...trip, { slug: p.slug, nights: p.days[0] }]); say(tx("{name} is on your trip", { name: p.name })); } }}><option value="">{tx("Choose one")}</option>{places.filter((p) => !trip.some((s) => s.slug === p.slug)).map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label>
          <label className="min-w-[9rem] flex-1"><span className="mb-1.5 block font-medium">{tx("Month")}</span><select className="field" value={month ?? ""} onChange={(e) => set({ month: e.target.value === "" ? null : +e.target.value })}><option value="">{tx("Not sure yet")}</option>{months.map((x, i) => <option key={x} value={i}>{x}</option>)}</select></label>
        </div>
        {ready && !trip.length && <div className="mt-6"><p className="text-lg text-muted">{tx("Your trip is empty. Add a place above, or start from one of ours and change it.")}</p></div>}
        <ol className="mt-6">{trip.map((s, i) => { const p = spots[i], w = warn(i); return <li key={s.slug} onPointerEnter={() => setHot(s.slug)} onPointerLeave={() => setHot(null)}>
          <p className="num relative ml-[27px] border-l-2 border-dotted border-red/60 py-2.5 pl-8 text-[15px] text-muted">{tx(legs[i] < 12 ? (i ? "A few kilometres in a straight line" : "A few kilometres from Dhaka airport") : i ? "About {n} km in a straight line" : "About {n} km from Dhaka airport in a straight line", { n: legs[i] })}</p>
          <div className="grid grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 rounded-[20px] bg-mist p-3 sm:grid-cols-[56px_minmax(0,1fr)_auto_auto]">
            <Link href={`/places/${s.slug}`} tabIndex={-1} aria-hidden className="relative"><Photo name={p.photo} sizes="64px" alt="" className="size-14 rounded-2xl" /><span className="num absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-red text-[13px] font-semibold text-white">{digits(lang, i + 1)}</span></Link>
            <div className="min-w-0"><Link href={`/places/${s.slug}`} className="block text-lg font-medium leading-tight hover:text-blue">{p.name}</Link><span className="text-[15px] text-muted">{c.div(p.div)}</span></div>
            <div className="col-span-2 row-start-2 flex items-center gap-1 sm:col-span-1 sm:row-start-auto"><button type="button" className="step" disabled={s.nights <= 1} aria-label={tx("One night less in {name}", { name: p.name })} onClick={() => put(trip.map((x) => (x === s ? { ...x, nights: x.nights - 1 } : x)))}><Minus size={16} /></button><span className="num min-w-[4.6rem] text-center" aria-live="polite">{count(lang, s.nights, "night")}</span><button type="button" className="step" disabled={s.nights >= 14} aria-label={tx("One night more in {name}", { name: p.name })} onClick={() => put(trip.map((x) => (x === s ? { ...x, nights: x.nights + 1 } : x)))}><Plus size={16} /></button></div>
            <div className="row-start-2 flex justify-end sm:row-start-auto"><button type="button" className="step" disabled={!i} aria-label={tx("Move {name} up", { name: p.name })} onClick={() => move(i, -1)}><ArrowUp size={16} /></button><button type="button" className="step" disabled={i === trip.length - 1} aria-label={tx("Move {name} down", { name: p.name })} onClick={() => move(i, 1)}><ArrowDown size={16} /></button><button type="button" className="step" aria-label={tx("Take {name} off your trip", { name: p.name })} onClick={() => { put(trip.filter((x) => x !== s)); say(tx("{name} is off your trip", { name: p.name })); }}><Trash2 size={16} /></button></div>
            {w && <p className={cx("col-span-full text-[15px]", p.shut?.includes(month!) ? "font-medium text-bad" : "text-muted")}>{w} <Link href={`/places/${s.slug}`} className="link">{tx("See when to go")}</Link></p>}
          </div></li>; })}</ol>
        {trip.length > 0 && <div className="mt-6 border-t border-line pt-5"><p className="text-xl font-medium tracking-[-.02em]" aria-live="polite">{count(lang, trip.length, "stop")}, {count(lang, nights, "night")}</p><p className="mt-1 text-muted">{tx("Roads and rivers are longer than straight lines. Keep half a day free for every long move.")}</p>
          <div className="noprint mt-5 flex flex-wrap gap-2.5">{messy && <button type="button" className="btn btn-ink btn-sm" onClick={() => { put(tidy); say(tx("Sorted into the shortest order")); }}><Wand2 size={17} />{tx("Shortest order")}</button>}<button type="button" className="btn btn-line btn-sm" onClick={share}><Share2 size={17} />{tx("Share")}</button><button type="button" className="btn btn-line btn-sm" onClick={() => print()}><Printer size={17} />{tx("Print")}</button><button type="button" className="btn btn-sm text-muted" onClick={() => { put([]); say(tx("Your trip is empty now")); }}>{tx("Start again")}</button></div></div>}
      </div>
      <div className="noprint max-lg:order-first"><div className="lg:sticky lg:top-24"><Map3D label={tx("Your route on the map")} marks={marks} route={spots.map(xy)} className="h-[104vw] max-h-[540px] rounded-[26px] bg-mist lg:h-[calc(100svh-8rem)] lg:max-h-[780px]" /></div></div>
      <div className="noprint lg:col-span-2"><h2 className="title-md">{tx("Start from one of ours")}</h2><ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{routes.map((r) => { const same = code(r.stops) === code(trip); return <li key={r.id}><button type="button" aria-pressed={same} onClick={() => { put(r.stops.map((x) => ({ ...x }))); say(tx("{name} is loaded", { name: r.name })); document.getElementById("trip")?.scrollIntoView({ behavior: "smooth" }); }} className="group block w-full text-left"><Photo name={r.photo} sizes="(max-width: 640px) 92vw, 320px" alt="" className="aspect-[4/3] rounded-[20px]" imgClass="transition-transform duration-1000 ease-out-soft group-hover:scale-105" /><b className="mt-3 block text-lg font-medium leading-tight tracking-[-.02em]">{r.name}</b><span className="mt-1 block text-muted">{r.line}</span><span className="mt-1.5 block text-[15px]">{count(lang, r.stops.reduce((a, s) => a + s.nights, 0), "night")}, {tx("best {when}", { when: r.best })}{same && ". " + tx("This is your trip now")}</span></button></li>; })}</ul></div>
    </div>
  );
}
export const Planner = () => <Suspense fallback={<div className="min-h-[60svh]" />}><Inner /></Suspense>;
