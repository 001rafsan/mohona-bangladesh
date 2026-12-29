"use client";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { content, type Content } from "@/lib/content";
import { bare, tr, type Lang, type T } from "@/lib/i18n";
const Ctx = createContext<{ lang: Lang; t: T; c: Content }>({ lang: "en", t: tr("en"), c: content("en") });
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) { const v = useMemo(() => ({ lang, t: tr(lang), c: content(lang) }), [lang]); return <Ctx.Provider value={v}>{children}</Ctx.Provider>; }
/** The language, the dictionary `t` and all content `c` in that language. */
export const useLang = () => useContext(Ctx);
/** The address without its language prefix. */
export const usePath = () => bare(usePathname());
