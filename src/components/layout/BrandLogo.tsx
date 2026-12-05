import Image from "next/image";
import Link from "next/link";
import {
  connectLogoUrl,
  connectLogoWhiteUrl,
} from "@/config/brandLogos";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  const src = inverted ? connectLogoWhiteUrl : connectLogoUrl;

  return (
    <Link
      href="/"
      className={cn(
        "focus-ring inline-flex min-w-0 items-center rounded-lg",
        className,
      )}
      aria-label="Connect home"
    >
      <Image
        src={src}
        alt="Connect"
        width={220}
        height={56}
        className="h-8 w-auto max-w-[10rem] object-contain object-left sm:h-10 sm:max-w-[12rem] md:h-12 md:max-w-none lg:h-14"
        priority
      />
    </Link>
  );
}
