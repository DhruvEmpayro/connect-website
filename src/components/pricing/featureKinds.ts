import {
  ArrowUpDown, BarChart3, Bell, CalendarDays, Check, CheckCheck, CircleDot, Clock, FileText, Headset, ListTodo, type LucideIcon, MessageCircle, MessagesSquare,
  MonitorSmartphone, MonitorUp, Palette, Phone, Pin, Plug, Search, ShieldCheck, Sparkles, UserPlus, UsersRound, Video,
} from "lucide-react";
import type { PlanView } from "@/lib/planData";
import { PLAN_ICONS } from "@/lib/planIcons";

type PlanIcons = PlanView["icons"];

/** Features that have their own picture in FeatureTile. */
export type FeatureKind = "ai" | "screen" | "status" | "group" | "transfer" | "file" | "voice" | "message";

/** The names come from Business as free text, so they are matched by word. The first match wins. */
const WORDS: { words: RegExp; icon: LucideIcon; kind?: FeatureKind }[] = [
  { words: /\bai\b|rephras|\bsummar/i, icon: Sparkles, kind: "ai" },
  { words: /record/i, icon: CircleDot },
  { words: /screen/i, icon: MonitorUp, kind: "screen" },
  { words: /delivery|read receipt|seen/i, icon: CheckCheck, kind: "status" },
  { words: /remind|notif|alert/i, icon: Bell },
  { words: /to-?dos?\b|task/i, icon: ListTodo },
  { words: /schedul|timer/i, icon: Clock },
  { words: /search/i, icon: Search },
  { words: /thread|repl(y|ies)/i, icon: MessagesSquare },
  { words: /\bpin/i, icon: Pin },
  { words: /guest|invite/i, icon: UserPlus },
  { words: /secur|encrypt|two-factor|2fa|\bsso\b|permission|access/i, icon: ShieldCheck },
  { words: /report|analytic|insight/i, icon: BarChart3 },
  { words: /support/i, icon: Headset },
  { words: /integrat|\bapi\b/i, icon: Plug },
  { words: /theme|brand|wallpaper/i, icon: Palette },
  { words: /device|desktop|mobile/i, icon: MonitorSmartphone },
  { words: /video/i, icon: Video },
  { words: /meeting|calendar/i, icon: CalendarDays },
  { words: /upload|download/i, icon: ArrowUpDown, kind: "transfer" },
  { words: /file|document|storage/i, icon: FileText, kind: "file" },
  { words: /voice|call/i, icon: Phone, kind: "voice" },
  { words: /group|channel/i, icon: UsersRound, kind: "group" },
  { words: /messag|chat/i, icon: MessageCircle, kind: "message" },
];

const matchOf = (feature: string) => WORDS.find(({ words }) => words.test(feature));

export const kindOf = (feature: string) => matchOf(feature)?.kind;

/** An icon chosen in Business for a label with the same name comes first, then the words, then a tick. */
export function featureIcon(feature: string, icons: PlanIcons) {
  const chosen = icons.find(({ label }) => label.trim().toLowerCase() === feature.trim().toLowerCase());
  return (chosen && PLAN_ICONS[chosen.icon]) ?? matchOf(feature)?.icon ?? Check;
}
