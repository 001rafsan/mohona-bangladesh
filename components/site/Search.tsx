"use client";
import { useState } from "react";
import { Search as Icon } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { useLang } from "@/components/ui/Lang";
import Link, { useGo } from "@/components/ui/Link";
import { Photo } from "@/components/ui/Photo";
import { find, index } from "@/lib/find";
import { cx } from "@/lib/util";
const start = ["/places/coxs-bazar", "/food/kacchi", "/places/sundarbans", "/plan#visa"];
/** Finds places, things, festivals and advice, in English or in Bangla. */
export function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState(""), [at, setAt] = useState(0), fly = useGo(), { t, lang } = useLang();
  const hits = q.trim() ? find(lang, q) : start.map((u) => index(lang).find((x) => x.href === u)!), go = (h?: { href: string }) => { if (h) { fly(h.href, document.querySelector(`#hits li:nth-child(${at + 1}) a`)); onClose(); } };
  return (
    <Dialog open={open} onClose={onClose} title={t("Where to?")} wide>
      <form onSubmit={(e) => { e.preventDefault(); go(hits[at]); }} role="search">
        <label className="relative block"><span className="sr-only">{t("Search the site")}</span><Icon size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input autoFocus className="field h-14 pl-12! text-lg" value={q} placeholder={t("Tea, tiger, visa, সাজেক")} onChange={(e) => { setQ(e.target.value); setAt(0); }} aria-controls="hits" autoComplete="off"
            onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setAt((a) => Math.min(hits.length - 1, a + 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setAt((a) => Math.max(0, a - 1)); } }} /></label>
      </form>
      <p className="mt-5 text-muted" aria-live="polite">{q.trim() ? (hits.length ? t("{n} found", { n: hits.length }) : t("Nothing for {q}. Try a place, a season or a food.", { q })) : t("People often look for")}</p>
      <ul id="hits" className="mt-2 max-h-[52vh] overflow-y-auto" data-lenis-prevent>{hits.map((h, i) => <li key={h.href + h.name}>
        <Link href={h.href} onClick={onClose} onPointerEnter={() => setAt(i)} className={cx("flex items-center gap-4 rounded-2xl p-2.5 transition-colors", i === at && "bg-mist")}>
          {h.photo ? <Photo name={h.photo} sizes="64px" alt="" className="size-14 shrink-0 rounded-xl" /> : <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-wash text-blue"><Icon size={20} /></span>}
          <span className="min-w-0 flex-1"><b className="block truncate font-medium">{h.name}</b><span className="block truncate text-[15px] text-muted">{h.sub}</span></span><span lang="bn" className="bn hidden shrink-0 text-xl text-muted sm:block">{h.bn}</span>
        </Link></li>)}</ul>
    </Dialog>
  );
}
