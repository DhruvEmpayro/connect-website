import { createElement } from "react";
import Image from "next/image";
import type { Product } from "@/config/about";
import { cn } from "@/lib/utils";

/** The app icon of an EMPAYRO product. */
export function ProductTile({ product: { logo, icon, colour }, className }: { product: Product; className?: string }) {
  return (
    <span className={cn("grid place-items-center rounded-xl text-[#fff] shadow-[0_10px_20px_-10px_rgba(18,34,44,0.7)]", logo && "border border-ink/10 bg-[#fff]", className)} style={logo ? undefined : { background: colour }}>
      {logo ? <Image src={logo} alt="" width={48} height={48} className="h-3/5 w-3/5 object-contain" /> : null}
      {icon ? createElement(icon, { className: "h-1/2 w-1/2", "aria-hidden": true }) : null}
    </span>
  );
}
