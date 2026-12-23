import {
  BadgeIndianRupee, Bell, CalendarPlus, Clock, Crown, Download, EyeOff, FileSearch, FileStack, Globe, Handshake, Image as ImageIcon, KeyRound, ListTodo, Lock, type LucideIcon,
  Megaphone, MessageCircleQuestion, MessagesSquare, MonitorPlay, MonitorSmartphone, MonitorUp, Moon, PencilLine, PhoneCall, PhoneMissed, Save, ShieldCheck, TrendingUp, UserCheck, Users, Video, Volume2, WifiOff, Archive, Headphones,
} from "lucide-react";

/** Icon for a question, from its wording (first match wins). */
const RULES: [RegExp, LucideIcon][] = [
  [/encrypted/i, Lock],
  [/sign-in/i, KeyRound],
  [/company rules/i, ShieldCheck],
  [/commission|cost/i, BadgeIndianRupee],
  [/tier/i, TrendingUp],
  [/client support/i, Headphones],
  [/partner/i, Handshake],
  [/host|organizer/i, Crown],
  [/who is coming/i, UserCheck],
  [/outside|not in the group/i, Globe],
  [/disturb/i, Moon],
  [/broadcast/i, Megaphone],
  [/internet drops/i, WifiOff],
  [/miss a call/i, PhoneMissed],
  [/noise/i, Volume2],
  [/camera/i, Video],
  [/draw|edit/i, PencilLine],
  [/screen/i, MonitorUp],
  [/devices/i, MonitorSmartphone],
  [/tidy/i, Archive],
  [/reminder/i, Bell],
  [/to-do/i, ListTodo],
  [/drafts/i, Save],
  [/later\?$|more time|change or delete/i, Clock],
  [/schedule/i, CalendarPlus],
  [/opens only once/i, EyeOff],
  [/without downloading/i, MonitorPlay],
  [/download/i, Download],
  [/find an old/i, FileSearch],
  [/files/i, FileStack],
  [/photo|image/i, ImageIcon],
  [/chat|threads/i, MessagesSquare],
  [/groups?\b(?! call)|private and group/i, Users],
  [/call/i, PhoneCall],
];

export const faqIconFor = (question: string): LucideIcon => RULES.find(([re]) => re.test(question))?.[1] ?? MessageCircleQuestion;
