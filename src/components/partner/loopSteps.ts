import type { ComponentType } from "react";
import { BadgeCheck, BadgeIndianRupee, ClipboardPen, Handshake, type LucideIcon, Presentation } from "lucide-react";
import { ApplyScene, ApprovedScene, EarnScene, IntroduceScene, SetupScene } from "./LoopScenes";

/** One referral, from the application to the money. Facts as on empayro.com/partner. */
export const LOOP_STEPS: { icon: LucideIcon; label: string; who: "You" | "EMPAYRO"; title: string; text: string; Scene: ComponentType<{ on: boolean }> }[] = [
  { icon: ClipboardPen, label: "Apply", who: "You", title: "Apply in under five minutes", text: "Tell us your name, company, email, and phone number. Joining is free.", Scene: ApplyScene },
  { icon: BadgeCheck, label: "Get your link", who: "EMPAYRO", title: "We review it in two working days", text: "Our partner team checks every application, and sends you your own referral link.", Scene: ApprovedScene },
  { icon: Handshake, label: "Introduce", who: "You", title: "You introduce a business", text: "Share your link with a client, or a business you know. That is all you have to do.", Scene: IntroduceScene },
  { icon: Presentation, label: "We set it up", who: "EMPAYRO", title: "We run the demo and set it up", text: "Our team handles the demo, onboarding, and support, so you never have to.", Scene: SetupScene },
  { icon: BadgeIndianRupee, label: "Earn", who: "You", title: "You earn a commission", text: "It is based on the revenue we collect from your client, and goes straight to your bank account.", Scene: EarnScene },
];
