"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Map, Menu, Search as SearchIcon } from "lucide-react";
import { Dialog } from "@/components/ui/Dialog";
import { useLang, usePath } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { Photo } from "@/components/ui/Photo";
import { digits } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { cx } from "@/lib/util";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";
import { Search } from "./Search";

/** Clear on top of the big photos, paper everywhere else. It steps away while you scroll down and comes back when you scroll up. */
export function Header() {
  const { t, c, lang } = useLang(), menu = c.menu, path = usePath(), over = path === "/" || /^\/(places\/.+|food(\/.+)?)$/.test(path), n = useStore((s) => s.trip.length);
  const [top, setTop] = useState(true), [away, setAway] = useState(false), [open, setOpen] = useState<number | null>(null), [side, setSide] = useState(false), [search, setSearch] = useState(false), [fold, setFold] = useState<number | null>(null);
  const wait = useRef<ReturnType<typeof setTimeout> | undefined>(undefined), head = useRef<HTMLElement>(null);
  useEffect(() => {
    let last = scrollY; const f = () => { const y = scrollY; setTop(y < (over ? innerHeight * 0.55 : 12)); if (y < 10) setAway(false); if (Math.abs(y - last) > 6) { setAway(y > last && y > 160); last = y; } }; f();
    addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f);
  }, [over, path]);
  useEffect(() => { setOpen(null); setSide(false); setAway(false); }, [path]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !(e.target as HTMLElement).closest("input,textarea,select"))) { e.preventDefault(); setSearch(true); } }; const out = (e: PointerEvent) => { if (!head.current?.contains(e.target as Node)) setOpen(null); }; addEventListener("keydown", k); addEventListener("pointerdown", out); return () => { removeEventListener("keydown", k); removeEventListener("pointerdown", out); }; }, []);
  const clear = over && top && open === null, m = open === null ? null : menu[open];
  const hover = (i: number | null, ms: number) => (e: React.PointerEvent) => { if (e.pointerType !== "mouse") return; clearTimeout(wait.current); wait.current = setTimeout(() => setOpen(i), ms); };
  return (
    <>
      <header ref={head} onPointerLeave={hover(null, 220)} className={cx("fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-500", clear ? "head-clear" : "bg-paper text-ink", away && open === null && !side && !search && "-translate-y-full", !clear && open === null && "shadow-[0_1px_0_var(--color-line)]")}>
        <div className="wrap flex h-[72px] items-center gap-2 lg:h-20">
          <Link href="/" aria-label={t("Mohona, home")} className="mr-auto shrink-0" style={{ "--mark": clear ? undefined : "var(--color-red)" } as React.CSSProperties}><Logo /></Link>
          <nav aria-label={t("Main")} className="hidden items-center xl:flex">
            {menu.map((x, i) => <div key={x.href} className="flex items-center" onPointerEnter={hover(i, open === null ? 120 : 40)}>
              <Link href={x.href} aria-current={path.startsWith(x.href) ? "page" : undefined} className="head-link flex h-11 items-center pl-4 pr-1 font-medium">{x.name}</Link>
              <button type="button" aria-expanded={open === i} aria-label={t("More in {name}", { name: x.name })} onClick={() => setOpen(open === i ? null : i)} className="grid h-11 w-7 place-items-center"><ChevronDown size={16} className={cx("transition-transform duration-300", open === i && "rotate-180")} /></button>
            </div>)}
          </nav>
          <LangSwitch className="max-sm:hidden lg:ml-3" />
          <button type="button" aria-label={t("Search")} onClick={() => setSearch(true)} className="grid size-11 place-items-center rounded-full"><SearchIcon size={21} /></button>
          <Link href="/plan" className={cx("hidden h-11 items-center gap-2 rounded-full px-5 font-medium transition-colors sm:inline-flex", clear ? "head-trip" : "bg-ink text-white hover:bg-blue")}><Map size={18} />{t("My trip")}{n > 0 && <span className="num -mr-1.5 grid h-6 min-w-6 place-items-center rounded-full bg-red px-1.5 text-sm text-white">{digits(lang, n)}</span>}</Link>
          <button type="button" aria-label={t("Open the menu")} onClick={() => setSide(true)} className="-mr-2 grid size-11 place-items-center xl:hidden"><Menu size={24} /></button>
        </div>
        <div className="fold hidden bg-paper text-ink xl:grid" data-open={!!m} onPointerEnter={() => clearTimeout(wait.current)}><div>
          {m && <div key={open} className="wrap grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-14 border-t border-line pb-10 pt-8">
            <Link href={m.href} className="group rise relative block h-[272px] overflow-hidden rounded-[22px] text-white"><Photo name={m.photo} sizes="640px" className="absolute inset-0" imgClass="transition-transform duration-1000 group-hover:scale-105" /><span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" /><span className="absolute inset-x-7 bottom-6">{m.bn && <span lang="bn" className="bn block text-[2rem]">{m.bn}</span>}<span className="mt-1 flex items-center gap-3 text-lg">{m.line}<ArrowRight size={20} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" /></span></span></Link>
            <ul className="grid content-start grid-cols-2 gap-x-8">{m.items.map((x, i) => <li key={x.name} className="rise" style={{ "--i": i } as React.CSSProperties}><Link href={x.href} onClick={() => setOpen(null)} className="block border-b border-line py-3 text-lg transition-[padding,color] duration-300 hover:pl-2 hover:text-blue">{x.name}</Link></li>)}</ul>
          </div>}
        </div></div>
      </header>
      <Dialog open={side} onClose={() => setSide(false)} title={t("Menu")} side>
        <LangSwitch long className="mb-3" />
        <ul>{menu.map((x, i) => <li key={x.href} className="border-b border-line">
          <button type="button" aria-expanded={fold === i} onClick={() => setFold(fold === i ? null : i)} className="flex w-full items-center gap-3 py-4 text-left"><span className="flex-1 text-[1.5rem] font-medium tracking-[-.03em]">{x.name}</span><span lang="bn" className="bn text-lg text-red">{x.bn}</span><ChevronDown size={20} className={cx("transition-transform duration-300", fold === i && "rotate-180")} /></button>
          <div className="fold" data-open={fold === i}><div><ul className="grid grid-cols-2 gap-x-4 pb-4"><li className="col-span-2"><Link onClick={() => setSide(false)} className="block py-2.5 font-medium text-blue" href={x.href}>{t("See everything")}</Link></li>{x.items.map((y) => <li key={y.name}><Link onClick={() => setSide(false)} className="block py-2.5" href={y.href}>{y.name}</Link></li>)}</ul></div></div>
        </li>)}</ul>
        <Link href="/plan" onClick={() => setSide(false)} className="btn btn-ink mt-6 w-full"><Map size={18} />{t("My trip")}{n > 0 && ` (${digits(lang, n)})`}</Link>
        <Link href="/about" onClick={() => setSide(false)} className="mt-4 block py-2.5 text-center text-muted">{t("About this site")}</Link>
      </Dialog>
      <Search open={search} onClose={() => setSearch(false)} />
    </>
  );
}
