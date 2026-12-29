import type { Stop } from "./store";
export type Route = { id: string; name: string; bn: string; line: string; photo: string; best: string; stops: Stop[] };
/** Ready made routes for the planner. Nights are a fair pace, not a race. */
export const routes: Route[] = [
  { id: "river", name: "Down the river to the sea", bn: "নদী বেয়ে সাগরে", line: "From the old port to the last beach, mostly by boat.", photo: "sadarghat", best: "November to February", stops: [{ slug: "old-dhaka", nights: 2 }, { slug: "sonargaon", nights: 1 }, { slug: "barishal", nights: 1 }, { slug: "bagerhat", nights: 1 }, { slug: "sundarbans", nights: 3 }, { slug: "kuakata", nights: 2 }] },
  { id: "clouds", name: "Above the clouds", bn: "মেঘের উপরে", line: "The hill districts, slowly, with a beach at the end.", photo: "sajek", best: "October to January", stops: [{ slug: "sajek", nights: 2 }, { slug: "rangamati", nights: 2 }, { slug: "bandarban", nights: 3 }, { slug: "coxs-bazar", nights: 2 }] },
  { id: "tea", name: "Tea, swamp and stones", bn: "চা, জল আর পাথর", line: "Everything green in the north east.", photo: "teamist", best: "July to October", stops: [{ slug: "sreemangal", nights: 2 }, { slug: "ratargul", nights: 1 }, { slug: "jaflong", nights: 1 }, { slug: "tanguar-haor", nights: 1 }] },
  { id: "brick", name: "A thousand years of brick", bn: "হাজার বছরের ইট", line: "Monks, sultans, merchants and one very busy temple wall.", photo: "terracotta", best: "November to February", stops: [{ slug: "old-dhaka", nights: 2 }, { slug: "sonargaon", nights: 1 }, { slug: "paharpur", nights: 1 }, { slug: "kantajew", nights: 2 }, { slug: "bagerhat", nights: 1 }] },
];
export const code = (t: Stop[]) => t.map((s) => `${s.slug}.${s.nights}`).join(",");
