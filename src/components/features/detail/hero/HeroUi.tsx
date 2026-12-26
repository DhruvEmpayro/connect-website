"use client";

import { useLayoutEffect, useRef, useState, type ComponentType } from "react";
import { useInView } from "framer-motion";
import type { FeatureDetailSlug } from "@/config/features";
import { useStory, type BoardProps } from "../action/messaging/boardKit";
import { CALL_TIMES, CallHero } from "./ui/CallHero";
import { FILES_TIMES, FilesHero } from "./ui/FilesHero";
import { MEETING_TIMES, MeetingHero } from "./ui/MeetingHero";
import { MESSAGING_TIMES, MessagingHero } from "./ui/MessagingHero";
import { ROOM_TIMES, RoomHero } from "./ui/RoomHero";
import { RULES_TIMES, RulesHero } from "./ui/RulesHero";
import { TASK_TIMES, TaskHero } from "./ui/TaskHero";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** What each page is for, played out in the app itself. Every story ends on its finished picture. */
const STORIES: Record<FeatureDetailSlug, { View: ComponentType<BoardProps>; times: readonly number[] }> = {
  messaging: { View: MessagingHero, times: MESSAGING_TIMES },
  "voice-video": { View: CallHero, times: CALL_TIMES },
  "group-calls": { View: RoomHero, times: ROOM_TIMES },
  meetings: { View: MeetingHero, times: MEETING_TIMES },
  "file-sharing": { View: FilesHero, times: FILES_TIMES },
  productivity: { View: TaskHero, times: TASK_TIMES },
  settings: { View: RulesHero, times: RULES_TIMES },
};

/** Stories are drawn this wide and high, then scaled to their box. */
const WIDTH = 640;
const HEIGHT = 512;

/** The live screen in a feature page's opening. It repeats while in view; with reduced motion it is its last picture. */
export function HeroUi({ slug }: { slug: FeatureDetailSlug }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const seen = useInView(box, { amount: 0.3 });
  const reduce = useReducedMotion() ?? false;
  const { View, times } = STORIES[slug];
  const step = useStory(times, seen, reduce);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.offsetWidth / WIDTH);
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    fit();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} aria-hidden className="pointer-events-none relative w-full select-none" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
      <div className="absolute top-0 left-0 origin-top-left text-navy" style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}>
        <View step={step} />
      </div>
    </div>
  );
}
