import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { ArrowRight, Bus, CarFront, Info, Plane, Ship, TrainFront } from "lucide-react";
import { PlaceMap } from "@/components/pages/PlaceMap";
import { PlaceTop, Sheet } from "@/components/pages/PlaceTop";
import { AddTrip } from "@/components/ui/AddTrip";
import { Title, Words } from "@/components/ui/Lines";
import { Photo } from "@/components/ui/Photo";
import { blot } from "@/components/ui/Torn";
import { content } from "@/lib/content";
import { digits, isLang, tr } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { dhaka, km, near, places as all } from "@/lib/places";
import { photos } from "@/lib/photos";
import { cx } from "@/lib/util";
type Props = { params: Promise<{ lang: string; slug: string }> };
export const generateStaticParams = () => all.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { lang: l, slug } = await params, lang = isLang(l), p = content(lang).place(slug); return p ? meta(lang, `/places/${slug}`, p.name, p.line, p.photo) : {}; }
const icon = (s: string) => /plane|বিমান$/i.test(s) ? Plane : /^train|^ট্রেন/i.test(s) ? TrainFront : /ship|boat|launch|জাহাজ|নৌকা|লঞ্চ|হাউসবোট/i.test(s) ? Ship : /coach|বাস/i.test(s) ? Bus : CarFront;
export default async function Page({ params }: Props) {
  const { lang: l, slug } = await params, lang = isLang(l), t = tr(lang), c = content(lang), { places, things, months } = c, span = c.span, p = c.place(slug); if (!p) notFound();
  const by = near(all.find((x) => x.slug === slug)!).map((x) => ({ p: c.place(x.p.slug)!, km: x.km })), next = places[(places.indexOf(p) + 1) % places.length], todo = things.filter((x) => x.where.includes(p.slug)), far = km(dhaka, p), eat = c.food.filter((f) => f.where.some((w) => w[2] === p.slug)).slice(0, 4);
  return (
    <>
      <PlaceTop p={p} />
      <Sheet tone={p.tone}>
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <div><h1>{p.bn ? <><span className="sr-only">{p.name}. </span><span lang="bn" className="bn block text-[2.4rem] tracking-normal sm:text-[3.2rem]" style={{ color: p.tone }}>{p.bn}</span></> : <span className="block text-[1.7rem] font-semibold sm:text-[2.1rem]" style={{ color: p.tone }}>{p.name}</span>}</h1>
            <Words className="mt-2 max-w-[24ch] text-[clamp(1.9rem,3.9vw,3.5rem)] font-medium leading-[1.06] tracking-[-.04em]" text={p.line} />
            <div className="mt-8 max-w-[62ch] space-y-4 text-lg leading-relaxed">{p.text.map((x) => <p key={x}>{x}</p>)}</div></div>
          <aside className="self-start rounded-[22px] bg-mist p-6 lg:sticky lg:top-24">
            <dl className="space-y-4"><div><dt className="text-muted">{t("Best time")}</dt><dd className="mt-0.5 text-lg font-medium">{span(p.best)}</dd><dd aria-hidden className="mt-2.5 flex gap-1">{months.map((m, i) => <span key={m} className="flex-1 text-center text-[12px] text-muted"><i className="mb-1 block h-6 rounded-md" style={{ background: p.best.includes(i) ? p.tone : p.shut?.includes(i) ? "repeating-linear-gradient(135deg,#c3d2ce 0 2px,transparent 2px 5px)" : "#d5e1de" }} />{lang === "bn" ? digits(lang, i + 1) : m[0]}</span>)}</dd>{p.shut && <dd className="mt-2 text-[15px] text-muted">{t("Striped months are normally closed to visitors.")}</dd>}</div>
              <div><dt className="text-muted">{t("Stay")}</dt><dd className="mt-0.5 text-lg font-medium">{p.days[0] === p.days[1] ? t(p.days[0] > 1 ? "{n} nights" : "{n} night", { n: p.days[0] }) : t("{a} to {b} nights", { a: p.days[0], b: p.days[1] })}</dd></div>
              <div><dt className="text-muted">{t("Where")}</dt><dd className="mt-0.5 text-lg font-medium">{t("{name} division", { name: c.div(p.div) })}{far > 15 && ", " + t("{n} km from Dhaka airport in a straight line", { n: far })}</dd></div></dl>
            <AddTrip slug={p.slug} name={p.name} className="mt-6 w-full" />
          </aside>
        </div>
        {p.rule && <div className="wrap mt-12"><p className="flex max-w-[78ch] gap-4 rounded-[22px] border border-line p-5 text-lg leading-relaxed sm:p-6"><Info size={24} className="mt-0.5 shrink-0 text-red" /><span><b className="font-semibold">{t("Before you book.")}</b> {p.rule}</span></p></div>}

        <section className="wrap mt-20 sm:mt-28"><Title bn="কী দেখবেন">{t("What to see")}</Title>
          <div className="mt-8 grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="shots">{p.shots.map((s, i) => <figure key={s + i} className={cx("blot", `shot-${i}`)} style={blot(((i * 2 + places.indexOf(p)) % 6) + 1)}><Photo name={s} sizes="(max-width: 1024px) 70vw, 460px" className="size-full" /></figure>)}</div>
            <ol className="divide-y divide-line border-y border-line">{p.see.map(([a, b]) => <li key={a} className="py-5"><h3 className="text-[1.45rem] font-medium">{a}</h3><p className="mt-1 text-lg text-muted">{b}</p></li>)}</ol>
          </div>
          <p className="mt-5 text-[15px] text-muted">{t("Photos:")} {[...new Set(p.shots)].map((s) => photos[s].by).filter((x, i, a) => a.indexOf(x) === i).join(", ")}. <Link className="link" href="/credits">{t("Licences")}</Link></p>
        </section>

        <section className="wrap mt-20 grid gap-x-14 gap-y-10 sm:mt-28 lg:grid-cols-[1fr_1.1fr]">
          <div><Title bn="যাওয়ার পথ">{t("Getting there")}</Title><ul className="mt-7 space-y-6">{p.how.map(([a, b]) => { const I = icon(a); return <li key={a} className="flex gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-full text-white" style={{ background: p.tone }}><I size={21} /></span><span><b className="block text-lg font-medium">{a}</b><span className="text-lg text-muted">{b}</span></span></li>; })}</ul>
            <h3 className="mt-12 text-[1.45rem] font-medium">{t("Close by")}</h3><ul className="mt-3 divide-y divide-line border-y border-line">{by.map(({ p: x, km: d }) => <li key={x.slug}><Link href={`/places/${x.slug}`} className="group flex items-center gap-4 py-3"><Photo name={x.photo} sizes="64px" alt="" className="size-14 shrink-0 rounded-xl" /><b className="flex-1 text-lg font-medium group-hover:text-blue">{x.name}</b><span className="num text-muted">{t("{n} km", { n: d })}</span></Link></li>)}</ul></div>
          <PlaceMap p={p} near={by.map((x) => x.p)} />
        </section>

        {eat.length > 0 && <section className="wrap mt-20 sm:mt-28"><Title bn="কী খাবেন">{t("What to eat here")}</Title><ul className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">{eat.map((f) => <li key={f.slug} className="rise-3d"><Link href={`/food/${f.slug}`} className="group block"><Photo name={f.photo} sizes="(max-width: 1024px) 46vw, 300px" alt="" className="aspect-square rounded-[22px]" imgClass="transition-transform duration-1000 ease-out-soft group-hover:scale-105" /><b className="mt-3 block text-[1.2rem] font-medium leading-tight tracking-[-.03em]">{f.name}</b><span className="mt-1 block text-[15px] text-muted">{f.line}</span></Link></li>)}</ul></section>}

        {todo.length > 0 && <section className="wrap mt-20 sm:mt-28"><Title bn="কী করবেন">{t("While you are there")}</Title><ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{todo.map((x) => <li key={x.id} className="rise-3d"><Link href={`/things#${x.id}`} className="group block"><Photo name={x.photo} sizes="(max-width: 640px) 92vw, 420px" alt="" className="aspect-[3/2] rounded-[22px]" imgClass="transition-transform duration-1000 ease-out-soft group-hover:scale-105" /><b className="mt-3.5 block text-[1.35rem] font-medium tracking-[-.03em]">{x.title}</b><span className="text-muted">{x.line}</span></Link></li>)}</ul></section>}

        <Link href={`/places/${next.slug}`} className="next-place group relative mt-24 block overflow-clip text-white sm:mt-32"><Photo name={next.photo} sizes="100vw" alt="" className="h-[62svh] min-h-[380px]" imgClass="transition-transform duration-[1.6s] ease-out-soft group-hover:scale-105" /><span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" /><span className="wrap absolute inset-x-0 bottom-9"><span className="block text-lg">{t("Next place")}</span><span className="mt-1 flex flex-wrap items-center gap-x-6 text-[clamp(2.4rem,6.4vw,5.6rem)] font-medium leading-none tracking-[-.05em]">{next.name}<ArrowRight size={48} strokeWidth={1.6} className="transition-transform duration-700 ease-out-soft group-hover:translate-x-3" /></span></span></Link>
      </Sheet>
    </>
  );
}
