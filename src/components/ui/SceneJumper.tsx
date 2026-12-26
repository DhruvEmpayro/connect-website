"use client";

import { ButtonJumper } from "@/components/ui/ButtonJumper";
import { SCENES, type SceneName } from "@/components/ui/jumperScenes";

/** The small person who jumps for the buttons, with a scene first. Takes a name, so that server pages can use it. */
export const SceneJumper = ({ scene }: { scene: SceneName }) => <ButtonJumper stage={SCENES[scene]} />;
