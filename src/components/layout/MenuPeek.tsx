"use client";

import { Performer } from "@/components/ui/Performer";
import { peek } from "@/components/ui/jumperTurns";

/** The small person looks over the button at the end of the menu and waves. Left out on short screens, where the links need the room. */
export const MenuPeek = () => <Performer first={peek} delay={500} className="right-6 bottom-[2.9rem] h-32 w-32 [@media(max-height:739px)]:hidden" />;
