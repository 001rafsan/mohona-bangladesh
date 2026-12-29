"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { Map3D, type Mark } from "@/components/three/Map3D";
import { AddTrip } from "@/components/ui/AddTrip";
import { Photo } from "@/components/ui/Photo";
import { Bn } from "@/components/ui/Lines";
import { count, digits, local } from "@/lib/i18n";
import { xy } from "@/lib/places";
import { cx } from "@/lib/util";
/** All places, with the same filters in the address bar, so a filtered list can be sent to somebody. */
export function Places() {
  const { t, c, lang } = useLang(), { places, kinds, divisions, months } = c, home = local(lang, "/places"), q = useSearchParams(), r = useRouter(), [hot, setHot] = useState<string | null>(null);
  const kind = kinds.find((k) => k.id === q.get("kind"))?.id ?? null, div = divisions.find((d) => d.name === q.get("division"))?.name ?? null, mRaw = Number(q.get("month")), month = mRaw >= 1 && mRaw <= 12 ? mRaw - 1 : null;
  const put = (k: string, v: string | null) => { const n = new URLSearchParams(q.toString()); if (v === null) n.delete(k); else n.set(k, v); r.replace(home + (n.size ? "?" + n : ""), { scroll: false }); };
  const list = useMemo(() => places.filter((p) => (!kind || p.kinds.includes(kind)) && (!div || p.div === div) && (month === null || p.best.includes(month))), [places, kind, div, month]);
  const marks: Mark[] = useMemo(() => list.map((p, i) => { const [x, y] = xy(p); return { id: p.slug, x, y, z: 6, top: hot === p.slug, node: <Link href={`/places/${p.slug}`} aria-label={p.name} data-on={hot === p.slug} onPointerEnter={() => setHot(p.slug)} onPointerLeave={() => setHot(null)} className="mark-dot"><i className="num">{digits(lang, i + 1)}</i><span>{p.name}</span></Link> }; }), [list, hot, lang]);
  const any = kind || div || month !== null;
  return (
    <div className="pt-24 lg:pt-28">
      <div className="wrap"><Bn>কোথায় যাবেন</Bn><h1 className="title-xl">{t("Places to go")}</h1>
        <div className="noscroll -mx-4 mt-6 overflow-x-auto px-4"><div role="group" aria-label={t("Kind of place")} className="flex w-max gap-2">{kinds.map((k) => <button key={k.id} type="button" className="chip" aria-pressed={k.id === kind} onClick={() => put("kind", k.id === kind ? null : k.id)}>{k.name}{k.bn && <span lang="bn" className="bn opacity-75">{k.bn}</span>}</button>)}</div></div>
        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          <label><span className="sr-only">{t("Division")}</span><select className="field min-h-11! w-auto! rounded-full! pr-9!" value={div ?? ""} onChange={(e) => put("division", e.target.value || null)}><option value="">{t("All divisions")}</option>{divisions.map((d) => <option key={d.name} value={d.name}>{c.div(d.name)}</option>)}</select></label>
          <label><span className="sr-only">{t("Month")}</span><select className="field min-h-11! w-auto! rounded-full! pr-9!" value={month === null ? "" : month + 1} onChange={(e) => put("month", e.target.value || null)}><option value="">{t("Any month")}</option>{months.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}</select></label>
          <p aria-live="polite" className="ml-1 text-muted">{count(lang, list.length, "place")}</p>{any && <button type="button" onClick={() => r.replace(home, { scroll: false })} className="link ml-1 inline-flex min-h-11 items-center gap-1.5"><X size={16} />{t("Clear")}</button>}
        </div>
      </div>
      <div className="wrap mt-7 grid grid-cols-[minmax(0,1fr)] gap-x-10 pb-28 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="order-1 lg:order-2"><div className="lg:sticky lg:top-24"><Map3D label={t("Map with the places in the list")} marks={marks} active={div} onDivision={(n) => put("division", n === div ? null : n)} className="h-[112vw] max-h-[560px] rounded-[26px] bg-mist lg:h-[calc(100svh-8rem)] lg:max-h-[860px]" /></div></div>
        <div className="order-2 mt-8 lg:order-1 lg:mt-0">
          {list.length ? <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2">{list.map((p, i) => <li key={p.slug} className={cx("rise-3d relative", i % 2 === 1 && "sm:mt-14 sm:-mb-14")} style={{ "--i": Math.min(i, 8) } as React.CSSProperties} onPointerEnter={() => setHot(p.slug)} onPointerLeave={() => setHot(null)}>
            <Link href={`/places/${p.slug}`} className="group block"><span className="relative block overflow-hidden rounded-[22px]"><Photo name={p.photo} first={i < 2} sizes="(max-width: 640px) 92vw, 380px" alt="" className={i % 3 === 0 ? "aspect-[4/5]" : "aspect-[1/1]"} imgClass="transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.07]" /><span className="num absolute bottom-3.5 left-3.5 grid size-9 place-items-center rounded-full bg-white font-semibold">{digits(lang, i + 1)}</span></span>
              <span className="mt-3.5 flex items-baseline justify-between gap-3"><b className="text-[1.4rem] font-medium leading-tight tracking-[-.03em]">{p.name}</b>{p.bn && <span lang="bn" className="bn shrink-0 text-xl text-red">{p.bn}</span>}</span><span className="mt-1 block text-muted">{p.line}</span><span className="mt-2 block text-[15px]">{t("{div}. Best {when}.", { div: c.div(p.div), when: c.span(p.best) })}</span></Link>
            <AddTrip small slug={p.slug} name={p.name} className="absolute right-3.5 top-3.5" /></li>)}</ul>
            : <div className="rounded-[22px] bg-mist p-8"><p className="title-md">{t("Nothing fits all of that")}</p><p className="mt-2 text-lg text-muted">{t(div === "Mymensingh" ? "We are still writing our pages for Mymensingh. Look for Birishiri and the Someshwari river when you go." : "Take one filter away and look again.")}</p><button type="button" className="btn btn-ink mt-5" onClick={() => r.replace(home, { scroll: false })}>{t("Show all places")}</button></div>}
        </div>
      </div>
    </div>
  );
}
