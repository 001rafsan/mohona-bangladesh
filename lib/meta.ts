import type { Metadata } from "next";
import { isLang, local, tr, type Lang } from "./i18n";
import { photos } from "./photos";
/** The largest size of a photo up to 1600 px. A few photos are smaller than that. */
const share = (k: string) => `/photos/${k}-${Math.max(...photos[k].sizes.filter((x) => x <= 1600))}.webp`;
/** Title, description and the address of the same page in the other language. */
export const meta = (lang: Lang, path: string, title: string | null, description?: string, photo?: string): Metadata => ({ ...(title ? { title } : {}), ...(description ? { description } : {}), alternates: { canonical: local(lang, path), languages: { en: path, bn: local("bn", path), "x-default": path } }, ...(photo ? { openGraph: { images: [share(photo)] } } : {}) });
export type LangProps = { params: Promise<{ lang: string }> };
/** For the pages whose title and description are fixed sentences. */
export const pageMeta = (path: string, title: string | null, description?: string) => async ({ params }: LangProps): Promise<Metadata> => { const lang = isLang((await params).lang), t = tr(lang); return meta(lang, path, title && t(title), description && t(description)); };
