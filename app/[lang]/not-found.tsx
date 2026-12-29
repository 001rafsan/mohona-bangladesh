"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { Photo } from "@/components/ui/Photo";
export default function Page() { const { t, lang } = useLang(); return <div className="relative grid min-h-svh place-items-center overflow-hidden bg-deep text-white"><Photo name="haor" first sizes="100vw" alt="" className="absolute! inset-0 opacity-70" /><div className="absolute inset-0 bg-deep/45" /><div className="wrap relative pt-20 text-center">{lang === "en" && <p lang="bn" className="bn text-[2.6rem]">পথ হারিয়েছেন?</p>}<h1 className="title-xl">{t("No road here, only water")}</h1><p className="mx-auto mt-4 max-w-[40ch] text-lg">{t("This page does not exist, or it has moved to the other bank.")}</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/" className="btn btn-white">{t("Back to the start")}</Link><Link href="/places" className="btn border-white/60!">{t("See all places")}</Link></div></div></div>; }
