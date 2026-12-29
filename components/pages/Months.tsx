"use client";
import { useEffect, useState } from "react";
import { CalendarPlus } from "lucide-react";
import { ics, type Festival } from "@/lib/festivals";
import { say } from "@/lib/store";
import { cx } from "@/lib/util";
import { useLang } from "@/components/ui/Lang";
/** Saves one festival as a calendar file. */
export function ToCalendar({ f }: { f: Festival }) {
  const { t } = useLang(), save = () => { const u = URL.createObjectURL(new Blob([ics(f)], { type: "text/calendar" })), a = document.createElement("a"); a.href = u; a.download = `${f.id}-2027.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 2000); say(t(f.about ? "Saved. Check the date closer to the time" : "Saved as a calendar file")); };
  return <button type="button" onClick={save} className="btn btn-line btn-sm"><CalendarPlus size={17} />{t("Add to calendar")}</button>;
}
/** Side list that marks the part of the page you are reading. */
export function Jump({ items, label }: { items: { id: string; name: string }[]; label: string }) {
  const [on, setOn] = useState(items[0]?.id);
  useEffect(() => { const seen = new Set<string>(); const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id))); const f = items.find((i) => seen.has(i.id)); if (f) setOn(f.id); }, { rootMargin: "-18% 0px -60% 0px" }); items.forEach((i) => { const e = document.getElementById(i.id); if (e) io.observe(e); }); return () => io.disconnect(); }, [items]);
  return <nav aria-label={label} className="noscroll -mx-4 overflow-x-auto bg-paper px-4 py-3 lg:mx-0 lg:p-0"><ul className="flex w-max gap-1 lg:w-auto lg:flex-col">{items.map((i) => <li key={i.id}><a href={`#${i.id}`} aria-current={on === i.id ? "true" : undefined} className={cx("block whitespace-nowrap rounded-full px-4 py-2 transition-colors lg:py-1.5", on === i.id ? "bg-ink text-white" : "text-muted hover:text-ink")}>{i.name}</a></li>)}</ul></nav>;
}
