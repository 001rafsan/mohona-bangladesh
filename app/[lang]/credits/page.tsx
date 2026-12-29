import { content } from "@/lib/content";
import { isLang, tr } from "@/lib/i18n";
import { pageMeta, type LangProps } from "@/lib/meta";
import { photos, src } from "@/lib/photos";
export const generateMetadata = pageMeta("/credits", "Photo credits", "Who took the photographs on this site, and the licence for each.");
export default async function Page({ params }: LangProps) {
  const lang = isLang((await params).lang), t = tr(lang), c = content(lang);
  return (
    <div className="pb-28 pt-24 lg:pt-28">
      <div className="wrap"><h1 className="title-xl">{t("Who took the pictures")}</h1><p className="mt-4 max-w-[68ch] text-lg text-muted">{t("All of them come from Wikimedia Commons, shared by the people below. We resized and cropped them. For the large openings we also cut some photos into a front and a back, so a name can stand in between, and filled the part behind with colour from the same photo. The boat on the river, the tiger in the letters and the fish on the food page were cut out of the photos marked below. Changed versions are shared under the same licence as the original.")}</p></div>
      <ul className="wrap mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{Object.entries(photos).map(([k, p]) => <li key={k} className="flex gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src(k, 480)} alt={c.alt(k)} width={88} height={88} loading="lazy" className="size-[88px] shrink-0 rounded-[14px] object-cover" /><p className="min-w-0 text-[15px] leading-snug [overflow-wrap:anywhere]"><a className="link line-clamp-2 font-medium [overflow-wrap:anywhere]" href={p.page} target="_blank" rel="noreferrer">{p.title}</a><span className="mt-1 block text-muted">{p.by}</span>{p.licUrl ? <a className="link text-muted" href={p.licUrl} target="_blank" rel="noreferrer">{p.lic}</a> : <span className="text-muted">{p.lic}</span>}{k === "tigress" && <span className="block text-muted">{t("The tiger in the letters. Taken on the Indian side of the same forest.")}</span>}{k === "haor" && <span className="block text-muted">{t("The boat on the river")}</span>}{k === "ilishfish" && <span className="block text-muted">{t("The fish that swims down the food page")}</span>}</p></li>)}</ul>
      <div className="wrap mt-16"><p className="max-w-[78ch] border-t border-line pt-6 leading-relaxed text-muted">{t("The map is drawn from geoBoundaries (CC0) and Natural Earth (public domain). Typefaces: Host Grotesk, Archivo, Galada and Anek Bangla, all under the SIL Open Font License. Depth for the layered photos was measured with Depth Anything V2 Small (Apache 2.0). Icons by Lucide. Moving parts use three.js, GSAP and Lenis.")}</p></div>
    </div>
  );
}
