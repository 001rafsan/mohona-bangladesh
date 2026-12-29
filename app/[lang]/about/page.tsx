import { Bn } from "@/components/ui/Lines";
import Link from "@/components/ui/Link";
import { Photo } from "@/components/ui/Photo";
import { blot } from "@/components/ui/Torn";
import { isLang, tr } from "@/lib/i18n";
import { pageMeta, type LangProps } from "@/lib/meta";
export const generateMetadata = pageMeta("/about", "About", "Who makes this guide, and who does not.");
export default async function Page({ params }: LangProps) {
  const lang = isLang((await params).lang), t = tr(lang);
  return (
    <div className="overflow-x-clip pb-28 pt-24 lg:pt-28"><div className="wrap grid items-center gap-x-14 gap-y-10 lg:grid-cols-[1.05fr_1fr]">
      <div><Bn>মোহনা</Bn><h1 className="title-xl">{t("Where the river meets the sea")}</h1><div className="mt-6 max-w-[58ch] space-y-4 text-lg leading-relaxed"><p>{t("Mohona is a small independent guide to travel in Bangladesh. The name is the Bangla word for the mouth of a river.")}</p><p>{t("We are not the Bangladesh Tourism Board and we do not sell tours, tickets or visas. The official office is in Paryatan Bhaban, Agargaon, Dhaka 1207, and its site is")} <a className="link" href="https://tourismboard.gov.bd" target="_blank" rel="noreferrer">tourismboard.gov.bd</a>{lang === "bn" ? "।" : "."}</p><p>{t("Opening days, permits, prices and festival dates change. We write what is normal, and we tell you when something has to be checked. Please do check it.")}</p><p>{t("The photographs were taken by people who share their work freely.")} <Link className="link" href="/credits">{t("Every one of them is named here")}</Link>{lang === "bn" ? "।" : "."}</p></div><Link href="/places" className="btn btn-ink mt-8">{t("Find a place to go")}</Link></div>
      <div className="blot aspect-[9/7.4] lg:-mr-10" style={blot(4)}><Photo name="padma" first sizes="(max-width: 1024px) 94vw, 660px" className="size-full" imgClass="object-[50%_0%] scale-110 origin-top" /></div>
    </div></div>
  );
}
