import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("focus-ring inline-flex items-center rounded-lg", className)}
      aria-label="Connect home"
    >
      <Image
        src="/images/connect-logo.png"
        alt="Connect"
        width={140}
        height={36}
        className={cn("hidden h-8 w-auto sm:block", inverted && "brightness-0 invert")}
        priority
      />
      <Image
        src="/images/connect-mark.png"
        alt="Connect"
        width={32}
        height={24}
        className={cn("h-7 w-auto sm:hidden", inverted && "brightness-0 invert")}
        priority
      />
    </Link>
  );
}
