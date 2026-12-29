import type { CSSProperties } from "react";
import { Photo } from "@/components/ui/Photo";
import { focus, type Food } from "@/lib/food";
import { cx } from "@/lib/util";
/** The photo of a dish as a round plate, looking at the food and not at the table around it. */
export function Plate({ f, sizes, className, first }: { f: Food; sizes: string; className?: string; first?: boolean }) {
  const [z, o] = focus[f.photo] ?? [1, "50% 50%"];
  return <div className={cx("overflow-hidden rounded-full", className)} style={{ "--fz": z, "--fo": o } as CSSProperties}><Photo name={f.photo} sizes={sizes} first={first} alt="" className="size-full" imgClass="focus" /></div>;
}
