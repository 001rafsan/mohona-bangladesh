"use client";
import { useLang } from "@/components/ui/Lang";
import Link from "@/components/ui/Link";
import { Map3D } from "@/components/three/Map3D";
import { xy, type Place } from "@/lib/places";
/** Where the place is, with its neighbours. */
export const PlaceMap = ({ p, near }: { p: Place; near: Place[] }) => { const { t } = useLang(); return <Map3D label={t("{name} on the map", { name: p.name })} active={p.div} className="h-[104vw] max-h-[560px] rounded-[26px] bg-mist lg:h-[600px] lg:max-h-none" marks={[p, ...near].map((x) => { const [a, b] = xy(x); return { id: x.slug, x: a, y: b, z: x.div === p.div ? 14 : 4, top: x === p, node: x === p ? <span className="mark-dot" data-on="true"><i /><span>{x.name}</span></span> : <Link href={`/places/${x.slug}`} aria-label={x.name} className="mark-dot"><i /><span>{x.name}</span></Link> }; })} />; };
