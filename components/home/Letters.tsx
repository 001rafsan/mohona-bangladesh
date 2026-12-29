"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Title } from "@/components/ui/Lines";
import { src } from "@/lib/photos";
import { calm, cx } from "@/lib/util";
/** The name of the country as ten windows. The one you point at opens wider and tells you what is behind it. */
export function Letters() {
  const { t: say, c, lang } = useLang(), things = c.things, [on, setOn] = useState(0), [auto, setAuto] = useState(false), [near, setNear] = useState(false), box = useRef<HTMLDivElement>(null), used = useRef(false), t = things[on];
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true); setAuto(e.isIntersecting && !used.current && !calm()); }, { rootMargin: "-15% 0px" }); io.observe(box.current!); return () => io.disconnect(); }, []);
  useEffect(() => { if (!auto) return; let n = 0; const i = setInterval(() => { if (++n > 10) { used.current = true; setAuto(false); return; } setOn((x) => (x + 1) % 10); }, 2600); return () => clearInterval(i); }, [auto]);
  const take = (i: number) => { used.current = true; setAuto(false); setOn(i); };
  return (
    <section aria-label={say("Ten things to do")} className="mt-24 overflow-x-clip sm:mt-36">
      <div className="wrap" ref={box}>
        <Title bn="কী করবেন" text={say("One good thing to do for every letter in the name.")}>{say("Spell it out")}</Title>
        <div className={cx("letters mt-6 sm:mt-8", lang === "bn" && "count")}><ul>{things.map((x, i) => <li key={x.id}>
          <button type="button" aria-pressed={i === on} aria-label={`${x.letter}: ${x.title}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") take(i); }} onFocus={() => take(i)} onClick={() => take(i)} className={cx("letter", i > 5 && "low")} style={{ backgroundImage: near ? `linear-gradient(rgb(10 60 54 / .26), rgb(10 60 54 / .26)), url(${src(x.photo, 480)})` : undefined, backgroundPosition: x.id === "panam" ? "50% 100%" : undefined }}>{x.letter}</button>
        </li>)}</ul></div>
        <div aria-live={auto ? "off" : "polite"} className="mt-6 grid min-h-[15rem] items-start gap-x-14 gap-y-4 border-t border-line pt-6 md:min-h-[7rem] md:grid-cols-[1.1fr_1fr]">
          <div key={t.id + "a"}>{t.bn && <p lang="bn" className="bn slide-up block text-2xl text-red">{t.bn}</p>}<h3 className="slide-up title-md block" style={{ "--i": 1 } as React.CSSProperties}>{t.title}</h3></div>
          <div key={t.id + "b"}><p className="slide-up block text-lg" style={{ "--i": 1 } as React.CSSProperties}>{t.line} <span className="text-muted">{t.time}{lang === "bn" ? "।" : "."}</span></p><Link href={`/things#${t.id}`} className="slide-up mt-2 font-medium" style={{ "--i": 2 } as React.CSSProperties}><span className="link inline-flex items-center gap-2 py-2">{say("How to do it")}<ArrowRight size={18} /></span></Link></div>
        </div>
      </div>
    </section>
  );
}
