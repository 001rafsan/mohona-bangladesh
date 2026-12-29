"use client";
import { useLang } from "@/components/ui/Lang";
import { cx } from "@/lib/util";
/** Three rivers meeting before the sea. */
export const Logo = ({ className }: { className?: string }) => { const { t } = useLang(); return (
  <span className={cx("inline-flex items-center gap-2.5", className)}>
    <svg viewBox="0 0 40 40" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden><path d="M7 5c0 9 12 9 12.6 18M20 3v20M33 5c0 9-12 9-12.6 18" /><path d="M5 31c3.8-3.4 7.5-3.4 11.200 0s7.500 3.400 11.200 0c2.600-2.300 5-3 7.600-1.900" stroke="var(--mark, currentColor)" /></svg>
    <span className="text-[1.45rem] font-semibold leading-none tracking-[-.045em]">{t("Mohona")}</span>
  </span>
); };
