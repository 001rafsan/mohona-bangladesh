"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { blot, Torn } from "@/components/ui/Torn";
import { Bn, Words } from "@/components/ui/Lines";
import { cx } from "@/lib/util";
const drop = ["", "lg:mt-10", "lg:mt-2", "lg:mt-14", "lg:mt-4", "lg:mt-9"];
/** Torn paper slides over the big photo. Then one thought, and six ways in. */
export function Intro() {
  const { t, c } = useLang();
  return (
    <section className="relative z-10 -mt-[40svh] overflow-x-clip bg-paper">
      <Torn n={1} tone="var(--hero, #1c6ea8)" />
      <div className="wrap relative -mt-2 sm:-mt-6">
        <Bn>নদীর দেশে</Bn>
        <Words className="mt-2 max-w-[21ch] text-[clamp(2.1rem,5.3vw,4.9rem)] font-medium leading-[1.03] tracking-[-.045em] sm:max-w-[23ch]" text={t("You can cross this country in a day, but the rivers will talk you out of it. Take the boat, stay for tea, and miss the last bus.")} />
      </div>
      <div className="wrap mt-16 sm:mt-24">
        <h2 className="text-xl font-medium tracking-[-.02em]">{t("What are you in the mood for?")}</h2>
        <ul className="-mx-3 mt-4 grid grid-cols-2 gap-x-1 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
          {c.kinds.map((k, i) => <li key={k.id} className={cx("rise-3d", drop[i])}>
            <Link href={`/places?kind=${k.id}`} className="group block">
              <div className="blot aspect-[9/8] transition-transform duration-700 ease-out-soft group-hover:-rotate-3 group-hover:scale-[1.07]" style={blot(i + 1)}><Photo name={k.photo} sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 220px" alt="" className="size-full" imgClass="transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.16] group-hover:rotate-3" /></div>
              <div className="px-4 pt-2"><span className="flex items-baseline justify-between gap-2"><b className="text-[1.45rem] font-medium tracking-[-.035em]">{k.name}</b>{k.bn && <span lang="bn" className="bn text-lg text-muted">{k.bn}</span>}</span><span className="mt-0.5 block text-[15px] leading-snug text-muted">{k.line}</span><ArrowRight size={20} className="mt-2 text-red transition-transform duration-500 ease-out-soft group-hover:translate-x-2" /></div>
            </Link></li>)}
        </ul>
      </div>
    </section>
  );
}
