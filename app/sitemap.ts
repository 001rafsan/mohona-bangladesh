import type { MetadataRoute } from "next";
import { food } from "@/lib/food";
import { local } from "@/lib/i18n";
import { places } from "@/lib/places";
import { site } from "@/lib/site";
export const dynamic = "force-static";
const full = (p: string) => site.url + (p === "/" ? "" : p) + (process.env.NEXT_PUBLIC_BASE ? "/" : "");
export default function sitemap(): MetadataRoute.Sitemap { return ["/", "/places", "/things", "/food", "/festivals", "/plan", "/about", "/credits", ...places.map((p) => `/places/${p.slug}`), ...food.map((f) => `/food/${f.slug}`)].map((u) => ({ url: full(u), alternates: { languages: { en: full(u), bn: full(local("bn", u)) } } })); }
