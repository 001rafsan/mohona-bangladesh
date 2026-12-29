import { Suspense } from "react";
import { Places } from "@/components/pages/Places";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/places", "Places to go", "Seventeen places in Bangladesh by kind, division and month, on a map.");
export default function Page() { return <Suspense fallback={<div className="min-h-svh" />}><Places /></Suspense>; }
