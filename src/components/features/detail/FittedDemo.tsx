"use client";

import { memo, useLayoutEffect, useRef, useState } from "react";
import { DESK_H, DESK_W } from "@/components/connect-ui/ConnectStoryScenes";
import { FillPictures, ScreenWidth } from "@/components/connect-ui/ConnectWindowPicture";
import { Demo } from "@/components/features/demos";
import { DemoStill } from "@/components/features/demos/primitives";
import { SHELL_H } from "@/components/features/demos/shell";
import type { Story } from "@/config/featureStories";

type Cap = Story["capabilities"][number];

/** Demos are drawn at this width, then sized to fill the app. */
const DEMO_WIDTH = 800;

/** `aspect`: draws a wider app, with more room inside, for a box of this shape. */
export const FittedDemo = memo(function FittedDemo({ id, still, aspect }: { id: Cap["demo"]; still: boolean; aspect?: number }) {
  const width = aspect ? SHELL_H * aspect : DEMO_WIDTH;
  const box = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => {
      if (box.current && content.current?.offsetHeight) setScale(Math.min(box.current.offsetWidth / width, box.current.offsetHeight / content.current.offsetHeight));
    });
    if (box.current) observer.observe(box.current);
    if (content.current) observer.observe(content.current);
    return () => observer.disconnect();
  }, [width]);
  return (
    <div ref={box} className="absolute inset-0">
      <div ref={content} className="absolute top-1/2 left-1/2 grid grid-cols-1" style={{ width, transform: `translate(-50%, -50%) scale(${scale})` }}>
        <DemoStill.Provider value={still}>
          <FillPictures.Provider value={true}>
            <ScreenWidth.Provider value={aspect ? DESK_H * aspect : DESK_W}>
              <Demo id={id} />
            </ScreenWidth.Provider>
          </FillPictures.Provider>
        </DemoStill.Provider>
      </div>
    </div>
  );
});
