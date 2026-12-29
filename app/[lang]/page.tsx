import { Before, WhenToCome } from "@/components/home/Before";
import { Festivals } from "@/components/home/Festivals";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Letters } from "@/components/home/Letters";
import { MapSection } from "@/components/home/MapSection";
import { River } from "@/components/home/River";
import { Seasons } from "@/components/home/Seasons";
import { Table } from "@/components/home/Table";
import { Tiger } from "@/components/home/Tiger";
import { pageMeta } from "@/lib/meta";
export const generateMetadata = pageMeta("/", null);
export default function Page() { return <><Hero /><Intro /><MapSection /><Letters /><Seasons /><River /><Tiger /><Table /><Festivals /><WhenToCome /><Before /></>; }
