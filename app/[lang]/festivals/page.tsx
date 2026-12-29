import { Bn } from "@/components/ui/Lines";
import Link from "@/components/ui/Link";
import { ArrowRight } from "lucide-react";
import { Jump, ToCalendar } from "@/components/pages/Months";
import { Photo } from "@/components/ui/Photo";
import { content } from "@/lib/content";
import { isLang, tr } from "@/lib/i18n";
import { pageMeta, type LangProps } from "@/lib/meta";
import { months as english } from "@/lib/util";
export const generateMetadata = pageMeta("/festivals", "Festivals", "The festivals of Bangladesh in 2027, month by month, with dates you can add to your calendar.");
export default async function Page({ params }: LangProps) {
  const lang = isLang((await params).lang), t = tr(lang), { festivals, months, place } = content(lang), dot = lang === "bn" ? "।" : ".";
  const by = english.map((m, i) => ({ id: m.toLowerCase(), name: months[i], list: festivals.filter((f) => +f.date.slice(5, 7) - 1 === i) })).filter((m) => m.list.length), items = by.map(({ id, name }) => ({ id, name }));
  return (
    <div className="pb-28 pt-24 lg:pt-28">
      <div className="wrap"><Bn>বারো মাসে তেরো পার্বণ</Bn><h1 className="title-xl">{t("The year in festivals")}</h1><p className="mt-4 max-w-[60ch] text-lg text-muted">{t("Dates are for 2027. Where it says around, the moon or a local committee decides, and the final day is often known only a short time before. Check the news before you book.")}</p></div>
      <div className="wrap mt-8 grid grid-cols-[minmax(0,1fr)] gap-x-16 lg:mt-14 lg:grid-cols-[9.5rem_minmax(0,1fr)]">
        <div className="sticky top-0 z-20 lg:top-28 lg:self-start"><Jump items={items} label={t("Months")} /></div>
        <div className="mt-6 space-y-16 lg:mt-0 lg:space-y-24">{by.map((m) => <section key={m.id} id={m.id} className="scroll-mt-28"><h2 className="title-lg">{m.name}</h2>
          <ul className="mt-6 space-y-6">{m.list.map((f) => <li key={f.id} id={f.id} className="scroll-mt-28 overflow-hidden rounded-[26px] text-white md:grid md:min-h-[21rem] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" style={{ background: f.tone }}>
            {f.photo ? <Photo name={f.photo} sizes="(max-width: 768px) 92vw, 540px" className="aspect-[16/10] md:aspect-auto" /> : <p lang="bn" aria-hidden className="bn flex items-center px-7 pt-8 text-[3.4rem] leading-[1.1]! text-white/90 md:p-10 md:text-[4.8rem]">{f.bn || f.name}</p>}
            <div className="p-7 md:p-10"><p className="text-lg text-white/90">{f.when}{dot} {f.where}{dot}</p><h3 className="title-md mt-1.5">{f.name}</h3>{f.photo && f.bn && <p lang="bn" className="bn mt-1 text-[1.6rem] text-white/90">{f.bn}</p>}<p className="mt-3 max-w-[56ch] text-lg leading-relaxed">{f.text}</p>
              <div className="on-tone mt-6 flex flex-wrap items-center gap-x-6 gap-y-2"><ToCalendar f={f} />{f.slug && <Link href={`/places/${f.slug}`} className="inline-flex items-center gap-2 py-2 font-medium underline decoration-1 underline-offset-4">{place(f.slug)!.name}<ArrowRight size={17} /></Link>}</div></div>
          </li>)}</ul></section>)}</div>
      </div>
    </div>
  );
}
