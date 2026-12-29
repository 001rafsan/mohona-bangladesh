import Link from "@/components/ui/Link";
import { Fly } from "@/components/home/Fly";
import { Bn } from "@/components/ui/Lines";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { blot } from "@/components/ui/Torn";
import { content } from "@/lib/content";
import { isLang, tr } from "@/lib/i18n";
import { pageMeta, type LangProps } from "@/lib/meta";
import { cx } from "@/lib/util";
export const generateMetadata = pageMeta("/things", "Things to do", "Ten good ways to spend a day in Bangladesh: a night launch, tea at the garden, a loom, a boat in the forest and more.");
export default async function Page({ params }: LangProps) {
  const lang = isLang((await params).lang), tx = tr(lang), c = content(lang), { things, place, span } = c;
  return (
    <div className="overflow-x-clip pb-28">
      <Fly photos={[...things.slice(0, 3).map((t) => t.photo), "sajek", ...things.slice(3, 6).map((t) => t.photo), "haorboat", ...things.slice(6).map((t) => t.photo), "durga", "stmartin"]}><Bn>কী করবেন</Bn><h1 className="title-xl max-w-[14ch]">{tx("Ten things worth a day")}</h1><p className="mt-4 max-w-[52ch] text-lg">{tx("One for each letter in the name of the country. None of them needs a big budget. Most of them need an early start.")}</p></Fly>
      <ol className="mt-12 space-y-20 sm:mt-20 sm:space-y-32">{things.map((t, i) => <li key={t.id} id={t.id} className="scroll-mt-28"><article className={cx("wrap grid items-center gap-x-14 gap-y-7 lg:grid-cols-2", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
        <div className="rise-3d relative"><div className="blot aspect-[9/7] lg:-mx-6" style={blot((i % 6) + 1)}><Photo name={t.photo} sizes="(max-width: 1024px) 94vw, 660px" className="size-full" /></div></div>
        <div className="relative"><span aria-hidden className="big pointer-events-none absolute -top-[.42em] right-0 text-[clamp(9rem,21vw,19rem)] text-mist" style={{ fontStretch: "85%" }}>{t.letter}</span>
          <div className="relative">{t.bn && <p lang="bn" className="bn text-[1.7rem] text-red">{t.bn}</p>}<h2 className="title-lg">{t.title}</h2><p className="mt-3 text-xl font-medium tracking-[-.02em]">{t.line}</p><p className="mt-4 max-w-[56ch] text-lg leading-relaxed">{t.text}</p>
            <p className="mt-4 max-w-[56ch] rounded-2xl bg-mist p-4 leading-relaxed"><b className="font-semibold">{tx("Good to know.")}</b> {t.tip}</p><p className="mt-4 text-muted">{t.time}{lang === "bn" ? "। " : ". "}{t.best.length === 12 ? tx("Any time of the year.") : tx("Best {when}.", { when: span(t.best) })}</p>
            {t.where.length > 0 ? <p className="mt-3 flex flex-wrap gap-x-6">{t.where.map((s) => <Link key={s} href={`/places/${s}`} className="link inline-flex items-center gap-2 py-2 font-medium">{place(s)!.name}<ArrowRight size={17} /></Link>)}</p> : <Link href="/festivals#lalon" className="link mt-3 inline-flex items-center gap-2 py-2 font-medium">{tx("Lalon Mela in Kushtia")}<ArrowRight size={17} /></Link>}</div></div>
      </article></li>)}</ol>
    </div>
  );
}
