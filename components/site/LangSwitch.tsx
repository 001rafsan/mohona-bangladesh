"use client";
import { useRouter } from "next/navigation";
import { typed } from "@/lib/base";
import { useLang, usePath } from "@/components/ui/Lang";
import { langs, local, type Lang } from "@/lib/i18n";
import { calm, cx } from "@/lib/util";
import { fly, flying } from "@/lib/zoom";
const names: Record<Lang, [string, string]> = { en: ["EN", "English"], bn: ["বাং", "বাংলা"] };
/** Two languages, one page each. You land on the same page, at about the same height. */
export function LangSwitch({ className, long }: { className?: string; long?: boolean }) {
  const { lang, t } = useLang(), path = usePath(), r = useRouter();
  const go = (l: Lang) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); if (l === lang || flying()) return;
    const to = local(l, path) + location.search, d = document.documentElement; sessionStorage.setItem("keep", String(scrollY / Math.max(1, d.scrollHeight - innerHeight)));
    const b = e.currentTarget.getBoundingClientRect(), push = () => r.push(to, { scroll: false }); if (calm()) push(); else fly({ from: b, round: b.height / 2, word: names[l][1], push });
  };
  return <div role="group" aria-label={t("Language")} className={cx("lang-switch", className)}><i aria-hidden style={{ transform: `translateX(${lang === "bn" ? 100 : 0}%)` }} />{langs.map((l) => <a key={l} href={typed(local(l, path))} hrefLang={l} lang={l} aria-label={names[l][1]} aria-current={l === lang ? "true" : undefined} onClick={go(l)}>{names[l][long ? 1 : 0]}</a>)}</div>;
}
