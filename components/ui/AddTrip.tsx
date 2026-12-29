"use client";
import { Check, Plus } from "lucide-react";
import { say, toggle, useStore } from "@/lib/store";
import { cx } from "@/lib/util";
import { useLang } from "./Lang";
/** Puts a place on the trip, or takes it off. */
export function AddTrip({ slug, name, small, className }: { slug: string; name: string; small?: boolean; className?: string }) {
  const on = useStore((s) => s.trip.some((x) => x.slug === slug)), Icon = on ? Check : Plus, { t } = useLang();
  const click = () => { toggle(slug); say(t(on ? "{name} is off your trip" : "{name} is on your trip", { name })); };
  if (small) return <button type="button" aria-pressed={on} aria-label={t(on ? "Take {name} off your trip" : "Add {name} to your trip", { name })} onClick={click} className={cx("grid size-11 place-items-center rounded-full transition-colors", on ? "bg-ink text-white" : "bg-white text-ink hover:bg-ink hover:text-white", className)}><Icon size={19} /></button>;
  return <button type="button" aria-pressed={on} onClick={click} className={cx("btn", on ? "btn-line" : "btn-ink", className)}><Icon size={18} />{t(on ? "On your trip" : "Add to your trip")}</button>;
}
