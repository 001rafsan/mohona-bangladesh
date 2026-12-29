import { Planner } from "@/components/pages/Planner";
import { Jump } from "@/components/pages/Months";
import { Bn } from "@/components/ui/Lines";
import { content } from "@/lib/content";
import { isLang, tr } from "@/lib/i18n";
import { pageMeta, type LangProps } from "@/lib/meta";
export const generateMetadata = pageMeta("/plan", "Plan your trip", "Put places in order, see the route on the map, and read what to know about visas, permits, transport, money and safety.");
export default async function Page({ params }: LangProps) {
  const lang = isLang((await params).lang), t = tr(lang), { advice, words } = content(lang), items = [...advice.map(({ id, name }) => ({ id, name })), { id: "words", name: t("Useful words") }];
  return (
    <div className="pb-28 pt-24 lg:pt-28">
      <div className="wrap"><Bn>প্রস্তুতি</Bn><h1 className="title-xl">{t("Plan your trip")}</h1><p className="mt-4 max-w-[56ch] text-lg text-muted">{t("Put your places in order and watch the line on the map. It is saved in this browser only, and you can send it to a friend as a link.")}</p></div>
      <div id="trip" className="wrap mt-8 scroll-mt-24 lg:mt-10"><Planner /></div>
      <div className="noprint wrap mt-24 grid grid-cols-[minmax(0,1fr)] gap-x-16 border-t border-line pt-14 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="sticky top-0 z-20 lg:top-28 lg:self-start"><Jump items={items} label={t("Good to know")} /></div>
        <div className="mt-6 space-y-20 lg:mt-0">
          {advice.map((a) => <section key={a.id} id={a.id} className="scroll-mt-28">{a.bn && <p lang="bn" className="bn text-[1.8rem] text-red">{a.bn}</p>}<h2 className="title-lg">{a.name}</h2><p className="mt-3 max-w-[60ch] text-lg text-muted">{a.intro}</p><dl className="mt-6 divide-y divide-line border-y border-line">{a.items.map(([h, d]) => <div key={h} className="grid gap-x-10 gap-y-1 py-5 md:grid-cols-[14rem_minmax(0,1fr)]"><dt className="text-lg font-medium">{h}</dt><dd className="max-w-[62ch] text-lg leading-relaxed text-muted">{d}</dd></div>)}</dl></section>)}
          <section id="words" className="scroll-mt-28"><Bn className="text-[1.8rem]">দরকারি কথা</Bn><h2 className="title-lg">{t("Useful words")}</h2><p className="mt-3 max-w-[60ch] text-lg text-muted">{t("Say any of these badly and you will still get a smile, a seat and probably a cup of tea.")}</p><ul className="mt-6 grid gap-3 sm:grid-cols-2">{words.map(([e, s, b]) => <li key={e} className="rounded-[20px] bg-mist p-5"><span className="text-muted">{e}</span><b className="mt-1 block text-xl font-medium tracking-[-.02em]">{s}</b><span lang="bn" className="bn mt-1 block text-xl text-red">{b}</span></li>)}</ul></section>
        </div>
      </div>
    </div>
  );
}
