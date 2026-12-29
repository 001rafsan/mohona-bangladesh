import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Footer } from "@/components/site/Footer";
import { Shell } from "@/components/site/Shell";
import { LangProvider } from "@/components/ui/Lang";
import { isLang, langs, tr } from "@/lib/i18n";
import { site } from "@/lib/site";
type Props = { params: Promise<{ lang: string }> };
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = isLang((await params).lang), t = tr(lang), name = t(site.name);
  return { metadataBase: new URL(site.url), title: { default: `${name}: ${t(site.tagline)}`, template: `%s | ${name}` }, description: t("Where to go in Bangladesh, when, and what to eat there. Seventeen places, six seasons, the festivals of the year, and a simple way to put your own route together."), openGraph: { type: "website", siteName: name, locale: lang === "bn" ? "bn_BD" : "en_GB", images: ["/photos/inani-1600.webp"] } };
}
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b2523" };
export default async function Layout({ children, params }: Props & { children: React.ReactNode }) {
  const lang = isLang((await params).lang);
  return (
    <html lang={lang}>
      <body>
        <LangProvider lang={lang}><Shell>{children}</Shell><Footer /></LangProvider>
      </body>
    </html>
  );
}
