import { PackageCheck } from "lucide-react";
import type { IncludedFeature } from "@/components/features/EverythingIncluded";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function IncludedHeading({ features }: { features: IncludedFeature[] }) {
  const amount = features.reduce((sum, f) => sum + f.points.length, 0);
  return (
    <div className="relative text-center">
      <Eyebrow dark icon={PackageCheck}>What&apos;s inside</Eyebrow>
      <h2 className="heading-display mt-2 text-3xl font-bold sm:text-4xl xl:text-5xl lg:[@media(max-height:800px)]:text-4xl">
        Everything included
      </h2>
      <p className="mt-1.5 text-sm text-zinc-300 sm:text-base">{features.length > 1 ? `${amount} capabilities in ${features.length} parts of Connect.` : features[0].summary}</p>
    </div>
  );
}
