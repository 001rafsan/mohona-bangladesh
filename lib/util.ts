export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(" ");
export const plural = (n: number, one: string, many = one + "s") => `${n} ${n === 1 ? one : many}`;
export const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** [10, 11, 0, 1] becomes [[10, 1]]: the unbroken stretches of the year. The whole year is [[-1, -1]]. */
export function runs(m: number[]): [number, number][] { const s = new Set(m); if (s.size === 12) return [[-1, -1]]; const out: [number, number][] = []; for (const a of m) if (!s.has((a + 11) % 12)) { let b = a; while (s.has((b + 1) % 12)) b = (b + 1) % 12; out.push([a, b]); } return out; }
export const calm = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
