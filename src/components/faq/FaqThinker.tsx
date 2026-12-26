"use client";

import type { Ref } from "react";
import { EDGE, Performer, type PerformerHandle } from "@/components/ui/Performer";
import { climb } from "@/components/ui/jumperTurns";

const first = () => climb();

/** The small person of the FAQ page: thinks along when a question opens, and gets the idea when the answer comes. */
export const FaqThinker = ({ ref, className }: { ref: Ref<PerformerHandle>; className?: string }) => <Performer ref={ref} first={first} view={EDGE} delay={500} className={className} />;
