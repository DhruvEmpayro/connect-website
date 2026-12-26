"use client";

import { motion } from "framer-motion";
import { Performer } from "@/components/ui/Performer";
import { ride } from "@/components/ui/jumperTurns";
import { VIEW } from "@/components/ui/jumperRenderer";

const TALL = { ...VIEW, height: 165, floor: 42 };

/** The small person flies up past the page in a rocket, once. */
export const RocketRide = ({ onDone }: { onDone: () => void }) => (
  <motion.div
    aria-hidden
    className="pointer-events-none fixed right-1 bottom-4 z-40 h-28 w-[4.75rem]"
    initial={{ y: 30, opacity: 0 }}
    animate={{ y: [30, -14, "-115vh"], opacity: [0, 1, 1] }}
    transition={{ duration: 1.5, times: [0, 0.2, 1], ease: ["easeOut", [0.6, 0, 0.9, 0.6]] }}
    onAnimationComplete={onDone}
  >
    <Performer first={ride} view={TALL} className="inset-0 h-full w-full" />
  </motion.div>
);
