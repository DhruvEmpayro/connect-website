"use client";

import { memo, useLayoutEffect, useRef, useState } from "react";
import { FillPictures } from "@/components/connect-ui/ConnectWindowPicture";
import { Demo } from "@/components/features/demos";
import { DemoStill } from "@/components/features/demos/primitives";
import type { Story } from "@/config/featureStories";

type Cap = Story["capabilities"][number];

/** Demos are drawn at this width, then sized to fill the app. */
const DEMO_WIDTH = 800;

export const FittedDemo = memo(function FittedDemo({ id, still }: { id: Cap["demo"]; still: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => {
      if (box.current && content.current?.offsetHeight) setScale(Math.min(box.current.offsetWidth / DEMO_WIDTH, box.current.offsetHeight / content.current.offsetHeight));
    });
    if (box.current) observer.observe(box.current);
    if (content.current) observer.observe(content.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={box} className="absolute inset-0">
      <div ref={content} className="absolute top-1/2 left-1/2 grid grid-cols-1" style={{ width: DEMO_WIDTH, transform: `translate(-50%, -50%) scale(${scale})` }}>
        <DemoStill.Provider value={still}>
          <FillPictures.Provider value={true}>
            <Demo id={id} />
          </FillPictures.Provider>
        </DemoStill.Provider>
      </div>
    </div>
  );
});
