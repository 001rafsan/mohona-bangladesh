import { Back, Squiggle } from "@/components/food/bits";
import { Dishes, Table } from "@/components/food/Dishes";
import { Finder } from "@/components/food/Finder";
import { Swim } from "@/components/food/Swim";
import { Where } from "@/components/food/Where";
import Link from "@/components/ui/Link";
import { Photo } from "@/components/ui/Photo";
import { base } from "@/lib/base";
import { sayings } from "@/lib/bn/food";
import { content } from "@/lib/content";
import { isLang, tr } from "@/lib/i18n";
import { pageMeta, type LangProps } from "@/lib/meta";
export const generateMetadata = pageMeta("/food", "Food", "Sixteen famous dishes of Bangladesh: what is in them, where they are best, when to come for them and how to eat them.");
/** Head of a section in the middle, with a small wave under it. */
const Head = ({ children, text }: { children: React.ReactNode; text: string }) => <div className="mx-auto max-w-[40rem] text-center"><h2 className="sea-title">{children}</h2><Squiggle /><p className="mt-4 text-lg opacity-85">{text}</p></div>;
export default async function Page({ params }: LangProps) {
  const lang = isLang((await params).lang), t = tr(lang), c = content(lang), hilsa = c.dish("ilish")!;
  return (
    <div data-sea className="sea relative isolate overflow-x-clip text-white">
      <Swim />
      <section data-hero data-fish="0.735,0.55,0.49,-14,-9" data-fish-up="0.5,0.69,0.9,-12,-10" className="relative flex h-svh min-h-[600px]">
        <div aria-hidden className="sea-bg sea-still">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`${base}/photos/ilish-800.webp`} alt="" fetchPriority="high" /></div>
        <div className="sea-in wrap flex flex-col justify-center text-[#0b2523] max-lg:justify-start max-lg:pt-28"><h1 className="food-title"><span>{t("Eat with")}</span> <span>{t("your hands.")}</span> <em>{t("Ask for more.")}</em></h1>
          <p className="mt-5 max-w-[27ch] text-lg leading-snug sm:text-xl">{t("Sixteen dishes this country is proud of, and the towns that make them best.")}</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#dishes" className="btn btn-ink">{t("See the dishes")}</a><a href="#finder" className="btn btn-line max-[359px]:hidden">{t("Find yours")}</a></div></div>
      </section>

      <section data-fish="1.02,0.66,0.34,150,8" data-fish-up="1.05,0.95,0.6,150,6" className="relative"><Back tone="#063739" wave={false}><i className="glow left-[-10%] top-[10%]" /><i className="glow right-[-8%] bottom-0" /></Back>
        <div data-fly className="sea-in wrap grid items-center gap-x-16 gap-y-10 pb-40 pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-52 lg:pt-24">
          <div className="blob rise-3d aspect-[6/5]"><Photo name="hilsa" sizes="(max-width: 1024px) 94vw, 680px" className="size-full" /></div>
          <div><h2 className="sea-title text-left!">{t("Fish and rice make a Bengali")}</h2><p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-white/85">{t("The saying is older than the country. Seven hundred rivers bring the fish, the fields between them bring the rice, and everything else on the table is there to help the two along.")}</p><p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-white/85">{t("The queen of them all is swimming down this page with you.")}</p><Link href="/food/ilish" className="btn btn-cream mt-7">{t("Meet the {name}", { name: hilsa.name.toLowerCase() })}</Link></div>
        </div></section>

      <section id="dishes" data-fish="0.1,0.17,0.17,172,-6" data-fish-up="0.98,0.93,0.5,172,-6" className="relative scroll-mt-10"><Back tone="#0a4c4d"><i className="glow left-[30%] top-[20%]" /></Back>
        <div className="sea-in pb-40 pt-16 lg:pb-52"><div className="wrap"><Head text={t("Turn the cards. The one in front tells you where it is from, and how hot it is.")}>{t("What we are famous for")}</Head></div><Dishes /></div></section>

      <section data-fish="1.3,0.5,0.34,20,0" data-fish-up="1.6,0.5,0.6,20,0" className="relative text-[#0b2523]"><Back tone="#f4eddc" />
        <div className="sea-in wrap pb-36 pt-16 lg:pb-44"><Head text={t("Ten towns, ten reasons to get off the bus.")}>{t("Famous, and where")}</Head><Where /></div></section>

      <section data-fish="0.93,0.86,0.34,186,10" data-fish-up="0.8,0.93,0.56,186,8" className="relative"><Back tone="#063739"><i className="glow left-[-12%] top-[30%]" /><i className="glow right-[-10%] top-[5%]" /></Back>
        <div className="sea-in wrap pb-40 pt-16 lg:pb-48"><Head text={t("Come hungry. Every picture opens its own page.")}>{t("The whole table")}</Head><Table /></div></section>

      <section data-fish="0.08,0.80,0.28,4,-8" data-fish-up="0.1,0.9,0.5,4,-8" className="relative"><Back tone="#0a4c4d"><i className="glow right-[10%] top-[10%]" /></Back>
        <div className="sea-in wrap pb-40 pt-16 lg:pb-48"><Head text={t("Three things people really say at the table.")}>{t("Words with your meal")}</Head>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">{sayings.map((s) => <li key={s.say} className="rise-3d flex flex-col rounded-[26px] border border-white/20 bg-[#063739]/60 p-7 text-center"><p lang="bn" className={lang === "bn" ? "text-[1.7rem] font-semibold leading-snug" : "bn text-[2rem]"}>{s.bn}</p>{lang === "en" && <><p className="mt-3 text-white/75">{s.say}</p><p className="mt-3 text-lg font-semibold">{s.en}</p></>}<p className="mt-3 text-white/85">{lang === "bn" ? s.noteBn : s.note}</p></li>)}</ul></div></section>

      <section id="finder" data-fish="1.35,0.55,0.4,0,6" data-fish-up="1.7,0.6,0.6,0,6" className="relative scroll-mt-10"><Back tone="#063739"><i className="glow left-[20%] bottom-0" /></Back>
        <div className="sea-in wrap pb-28 pt-16 lg:pb-36"><Head text={t("Three questions, and you know what to order tonight.")}>{t("Which one is yours?")}</Head><Finder /></div></section>
    </div>
  );
}
