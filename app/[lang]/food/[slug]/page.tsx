import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import { Back, Hot, TasteIcon } from "@/components/food/bits";
import { DishTop } from "@/components/food/DishTop";
import { Plate } from "@/components/food/Plate";
import Link from "@/components/ui/Link";
import { Words } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { content } from "@/lib/content";
import { food as all } from "@/lib/food";
import { digits, isLang, tr } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { photos } from "@/lib/photos";
import { cx } from "@/lib/util";
type Props = { params: Promise<{ lang: string; slug: string }> };
export const generateStaticParams = () => all.map((f) => ({ slug: f.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { lang: l, slug } = await params, lang = isLang(l), f = content(lang).dish(slug); return f ? meta(lang, `/food/${slug}`, f.name, f.line, f.photo) : {}; }
export default async function Page({ params }: Props) {
  const { lang: l, slug } = await params, lang = isLang(l), t = tr(lang), c = content(lang), f = c.dish(slug); if (!f) notFound();
  const i = c.food.indexOf(f), next = c.food[(i + 1) % c.food.length], like = c.food.filter((x) => x.taste === f.taste && x !== f).slice(0, 3), taste = c.tastes.find((x) => x.id === f.taste)!, [mean, say, bangla] = f.order;
  return (
    <div className="sea dish-page relative isolate overflow-x-clip" style={{ "--tone": f.tone } as React.CSSProperties}>
      <DishTop f={f} />
      <section className="relative -mt-[22svh]"><Back tone="#f6efdf" />
        <div className="sea-in wrap grid gap-x-16 gap-y-12 pb-36 pt-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:pb-44">
          <div><p className="flex items-center gap-3 text-lg font-medium" style={{ color: f.tone }}><TasteIcon taste={f.taste} size={28} />{taste.name}</p>
            <h1 className="mt-2 flex flex-wrap items-baseline gap-x-5 text-[clamp(2.3rem,5vw,4.4rem)] font-semibold">{f.name}{f.bn && <span lang="bn" className="bn text-[.62em]" style={{ color: f.tone }}>{f.bn}</span>}</h1>
            <Words className="mt-4 max-w-[26ch] text-[clamp(1.5rem,2.6vw,2.3rem)] font-medium leading-[1.15] tracking-[-.03em]" text={f.line} />
            <div className="mt-8 max-w-[60ch] space-y-4 text-lg leading-relaxed">{f.text.map((x) => <p key={x}>{x}</p>)}</div></div>
          <dl className="dish-facts self-start">
            <div><dt>{t("Famous in")}</dt><dd>{f.home}</dd></div>
            <div><dt>{t("Best time")}</dt><dd>{f.best.length === 12 ? t("Any time of the year") : c.span(f.best)}</dd>{f.best.length < 12 && <dd aria-hidden className="mt-2.5 flex gap-1">{c.months.map((m, k) => <span key={m} className="flex-1 text-center text-[12px] font-normal"><i className="mb-1 block h-5 rounded-md" style={{ background: f.best.includes(k) ? f.tone : "#e2d6bb" }} />{lang === "bn" ? digits(lang, k + 1) : m[0]}</span>)}</dd>}</div>
            <div><dt>{t("Chilli")}</dt><dd><Hot n={f.hot} /></dd></div>
            <div><dt>{t(lang === "bn" ? "Say this in the shop" : "Ask for it in Bangla")}</dt><dd lang="bn">“{bangla}”</dd>{lang === "en" && <dd className="text-base font-normal opacity-80">{say}. <span className="block">{mean}</span></dd>}</div>
          </dl>
        </div></section>

      <section className="relative text-white"><Back tone="#063739"><i className="glow left-[-10%] top-[5%]" /><i className="glow right-[-8%] bottom-0" /></Back>
        <div className="sea-in wrap grid items-center gap-x-16 gap-y-14 pb-36 pt-12 lg:grid-cols-[1fr_1.05fr] lg:pb-48 lg:pt-20">
          <div className="dish-stack">{(f.shots[0] === f.photo ? [f.shots[1], f.shots[0], f.shots[2]] : f.shots).map((s, k) => <Photo key={s + k} name={s} sizes="(max-width: 1024px) 80vw, 520px" className={cx("dish-shot", `dish-shot-${k}`)} />)}</div>
          <div><h2 className="sea-title text-left!">{t("What is in it")}</h2><ul className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2">{f.inside.map(([a, b]) => <li key={a} className="border-t border-white/25 pt-4"><b className="block text-xl font-semibold">{a}</b><span className="mt-1 block text-white/85">{b}</span></li>)}</ul>
            <h2 className="sea-title mt-14 text-left!">{t("How to eat it")}</h2><ol className="mt-7 space-y-5">{f.eat.map((x, k) => <li key={x} className="flex gap-5"><span className="eat-n" aria-hidden>{digits(lang, k + 1)}</span><span className="pt-1.5 text-lg leading-snug">{x}</span></li>)}</ol></div>
        </div></section>

      <section className="relative"><Back tone="#f6efdf" />
        <div className="sea-in wrap pb-36 pt-12 lg:pb-44"><div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)]"><div><h2 className="sea-title text-left!">{t("Where to have it")}</h2><p className="mt-4 max-w-[36ch] text-lg">{t("Shops change and cooks move on. Ask at your hotel which one is good this year.")}</p></div>
          <ul className="divide-y divide-[#0b2523]/20 border-y border-[#0b2523]/20">{f.where.map(([a, b, s]) => { const p = s && c.place(s); return <li key={a} data-fly className="flex items-center gap-4 py-5"><MapPin size={24} strokeWidth={1.6} className="shrink-0" style={{ color: f.tone }} /><span className="min-w-0 flex-1"><b className="block text-xl font-semibold">{a}</b><span className="block text-lg">{b}</span></span>{p && <Link href={`/places/${p.slug}`} aria-label={p.name} className="group block shrink-0"><Photo name={p.photo} sizes="110px" alt="" className="size-[84px] rounded-[20px]" imgClass="transition-transform duration-700 group-hover:scale-110" /></Link>}</li>; })}</ul></div>
          {like.length > 0 && <div className="mt-24"><h2 className="sea-title text-left!">{t("If you like this")}</h2><ul className="mt-8 grid gap-5 sm:grid-cols-3">{like.map((x) => <li key={x.slug} className="rise-3d"><Link href={`/food/${x.slug}`} className="group block"><Photo name={x.photo} sizes="(max-width: 640px) 92vw, 420px" alt="" className="tilt aspect-[4/3] rounded-[24px]" imgClass="transition-transform duration-1000 ease-out-soft group-hover:scale-105" /><b className="mt-3.5 block text-xl font-semibold">{x.name}</b><span>{x.line}</span></Link></li>)}</ul></div>}
          <p className="mt-10 text-[15px] opacity-80">{t("Photos:")} {[...new Set([f.photo, ...f.shots])].map((s) => photos[s].by).filter((x, k, a) => a.indexOf(x) === k).join(", ")}. <Link className="link" href="/credits">{t("Licences")}</Link></p></div></section>

      <Link href={`/food/${next.slug}`} className="dish-next group relative block text-white" style={{ "--tone": next.tone } as React.CSSProperties}><Back tone={next.tone} />
        <span className="sea-in wrap flex min-h-[70svh] flex-wrap items-center justify-between gap-x-10 gap-y-8 py-20"><span><span className="block text-lg">{t("Next dish")}</span><span className="mt-2 flex flex-wrap items-center gap-x-6 text-[clamp(2.4rem,6vw,5.2rem)] font-semibold leading-[1.02] tracking-[-.045em]">{next.name}<ArrowRight size={48} strokeWidth={1.6} className="transition-transform duration-700 ease-out-soft group-hover:translate-x-3" /></span><span className="mt-3 block max-w-[36ch] text-lg">{next.line}</span></span>
          <Plate f={next} sizes="(max-width: 700px) 110vw, 560px" className="aspect-square w-[min(78vw,400px)] transition-transform duration-[1.4s] ease-out-soft group-hover:scale-105" /></span></Link>
    </div>
  );
}
