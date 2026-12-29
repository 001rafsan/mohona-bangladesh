"use client";
import { Candy, Coffee, CookingPot, Fish, Flame, Store, type LucideIcon } from "lucide-react";
import { useLang } from "@/components/ui/Lang";
import type { Taste } from "@/lib/food";
import { cx } from "@/lib/util";
export const icons: Record<Taste, LucideIcon> = { rice: CookingPot, fish: Fish, meat: Flame, street: Store, sweet: Candy, drink: Coffee };
export const heat = ["Not hot", "A little hot", "Hot", "Very hot"];
/** One to three chillies. */
export function Hot({ n, className }: { n: number; className?: string }) {
  const { t } = useLang();
  return <span className={cx("inline-flex items-center gap-2.5", className)}><span aria-hidden className="flex">{[1, 2, 3].map((i) => <svg key={i} viewBox="0 0 24 24" width="22" height="22" className={i <= n ? "text-[#ff7a59]" : "text-current opacity-25"}><path d="M15.500 7.200c2.300.700 3.200 2.700 2.500 5.200C16.800 16.900 11.500 20.300 4 20.700c-.600 0-.700-.700-.200-.900 4.200-1.700 6-3.900 6.700-7 .700-3.300 2.200-6.300 5-5.600Z" fill="currentColor" /><path d="M15.700 7.200c.100-1.600.900-3 2.600-3.900" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" fill="none" /></svg>)}</span>{t(heat[n])}</span>;
}
/** Small wavy line under a centred heading. */
export const Squiggle = () => <svg aria-hidden viewBox="0 0 120 16" width="120" height="16" fill="none" className="mx-auto mt-4"><path d="M2 8c9.700-8 19.300-8 29 0s19.300 8 29 0 19.300-8 29 0 19.300 8 29 0" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" /></svg>;
const wave = (a: number, k: number, up: boolean) => { let s = `M0 ${40}`; const w = 1200 / k; for (let i = 0; i < k * 2; i++) s += `q${w / 4} ${(i % 2 ? 1 : -1) * a} ${w / 2} 0`; return s + (up ? "V0H0Z" : "V120H0Z"); };
/** The back of a section: a colour with a slow wave along its upper edge. It lies under the fish. */
export const Back = ({ tone, wave: w = true, children }: { tone: string; wave?: boolean; children?: React.ReactNode }) => (
  <div aria-hidden className="sea-bg" style={{ background: tone }}>{w && <div className="sea-wave" style={{ color: tone }}><svg viewBox="0 0 2400 120" preserveAspectRatio="none"><path d={wave(34, 2, false)} fill="currentColor" /><path d={wave(34, 2, false)} transform="translate(1200)" fill="currentColor" /></svg></div>}{children}</div>
);
export function TasteIcon({ taste, size = 30, className }: { taste: Taste; size?: number; className?: string }) { const I = icons[taste]; return <I size={size} strokeWidth={1.4} className={className} aria-hidden />; }
