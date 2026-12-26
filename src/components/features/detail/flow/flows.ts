import type { ComponentType } from "react";
import {
  AlarmClock, BellRing, Camera, Check, Crop, Eye, FileSearch, Hand, KeyRound, ListTodo, Mail, MessageSquareText, MessagesSquare, MonitorSmartphone, MonitorUp,
  NotebookPen, Palette, Paperclip, Phone, PhoneCall, PhoneOff, Pin, Send, ShieldCheck, Timer, UserCheck, UserPlus, Users, Video, type LucideIcon,
} from "lucide-react";
import type { FeatureDetailSlug } from "@/config/features";
import { CallFlow } from "./CallFlow";
import { ClockFlow } from "./ClockFlow";
import type { FlowProps } from "./FlowStage";
import { PhotoFlow } from "./PhotoFlow";
import { PlaneFlow } from "./PlaneFlow";
import { StairsFlow } from "./StairsFlow";
import { TableFlow } from "./TableFlow";
import { TowerFlow } from "./TowerFlow";

/** "How it works" looks different on every feature page. `icons`: one for each step of its story, in order. */
export const flows: Record<FeatureDetailSlug, { Scene: ComponentType<FlowProps>; icons: LucideIcon[] }> = {
  messaging: { Scene: PlaneFlow, icons: [Users, Send, MessagesSquare, Pin] },
  "voice-video": { Scene: CallFlow, icons: [Phone, Camera, PhoneCall, MonitorUp, PhoneOff] },
  "group-calls": { Scene: TableFlow, icons: [Video, Users, UserPlus, Hand, KeyRound] },
  meetings: { Scene: StairsFlow, icons: [NotebookPen, Mail, UserCheck, ShieldCheck, Timer, MessageSquareText] },
  "file-sharing": { Scene: PhotoFlow, icons: [Paperclip, Crop, Send, Eye, FileSearch] },
  productivity: { Scene: ClockFlow, icons: [ListTodo, AlarmClock, BellRing, Check] },
  settings: { Scene: TowerFlow, icons: [Users, MessageSquareText, MonitorSmartphone, ShieldCheck, Palette] },
};
