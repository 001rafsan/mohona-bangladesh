"use client";
import { useSyncExternalStore } from "react";
import { place } from "./places";
/** The trip lives in this browser only. */
export type Stop = { slug: string; nights: number };
type State = { trip: Stop[]; month: number | null; note: { id: number; text: string } | null; ready: boolean };
const KEY = "mohona-1", start: State = { trip: [], month: null, note: null, ready: false };
let state = start; const subs = new Set<() => void>();
export const set = (p: Partial<State>) => { state = { ...state, ...p }; try { localStorage.setItem(KEY, JSON.stringify({ trip: state.trip, month: state.month })); } catch {} subs.forEach((f) => f()); };
export const get = () => state;
export const clean = (t: unknown): Stop[] => Array.isArray(t) ? t.filter((x, i, a) => x && place(x.slug) && a.findIndex((y) => y?.slug === x.slug) === i).map((x) => ({ slug: x.slug, nights: Math.min(14, Math.max(1, Math.round(+x.nights) || 1)) })) : [];
export const load = () => { if (state.ready) return; let s: Partial<State> = {}; try { s = JSON.parse(localStorage.getItem(KEY) ?? "{}"); } catch {} state = { ...start, trip: clean(s.trip), month: typeof s.month === "number" && s.month >= 0 && s.month < 12 ? s.month : null, ready: true }; subs.forEach((f) => f()); };
export const useStore = <T,>(f: (s: State) => T): T => useSyncExternalStore((cb) => { subs.add(cb); return () => { subs.delete(cb); }; }, () => f(state), () => f(start));
let n = 0;
export const say = (text: string) => { const id = ++n; set({ note: { id, text } }); setTimeout(() => { if (state.note?.id === id) set({ note: null }); }, 3200); };
export const toggle = (slug: string) => { const p = place(slug); if (!p) return; const on = state.trip.some((x) => x.slug === slug); set({ trip: on ? state.trip.filter((x) => x.slug !== slug) : [...state.trip, { slug, nights: p.days[0] }] }); };
