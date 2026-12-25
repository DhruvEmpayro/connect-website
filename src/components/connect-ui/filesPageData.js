/*
 * What the Files page demo shows: the tabs, views and type filter of the real page
 * (Connect-Frontend utils/myFiles.js), and a team's files, newest first.
 */

export const TABS = [
  { id: "all", label: "All", icon: "mdi:file-multiple-outline" },
  { id: "created", label: "Sent by you", icon: "mdi:account-arrow-up-outline" },
  { id: "shared", label: "Shared with you", icon: "mdi:account-arrow-down-outline" },
];

export const VIEWS = [
  { id: "grid", label: "Grid", icon: "mdi:view-grid-outline" },
  { id: "list", label: "List", icon: "mdi:view-list-outline" },
];

export const TYPES = [
  { id: "all", label: "All types", icon: "mdi:file-multiple-outline" },
  { id: "image", label: "Images", icon: "mdi:image-outline" },
  { id: "video", label: "Videos", icon: "mdi:video-outline" },
  { id: "audio", label: "Audio", icon: "mdi:music-note-outline" },
  { id: "document", label: "Documents", icon: "mdi:file-document-outline" },
];

export const KINDS = {
  pdf: { type: "document", icon: "mdi:file-pdf-box", box: "bg-rose-50 text-rose-600" },
  sheet: { type: "document", icon: "mdi:file-excel-box", box: "bg-emerald-50 text-emerald-600" },
  doc: { type: "document", icon: "mdi:file-word-box", box: "bg-blue-50 text-blue-600" },
  archive: { type: "document", icon: "mdi:folder-zip-outline", box: "bg-amber-50 text-amber-600" },
  image: { type: "image", icon: "mdi:image-outline", box: "bg-sky-50 text-sky-600" },
  video: { type: "video", icon: "mdi:video-outline", box: "bg-purple-50 text-purple-600" },
  audio: { type: "audio", icon: "mdi:music-note", box: "bg-violet-50 text-violet-600" },
};

/** `scene`: which picture an image or video shows. */
export const FILES = [
  { name: "Q4-launch.pdf", kind: "pdf", from: "Priya Shah · Web platform", size: "4.2 MB", date: "Today, 10:42 AM", mine: false },
  { name: "hero-banner.png", kind: "image", scene: 0, from: "You · Design team", size: "2.1 MB", date: "Today, 9:15 AM", mine: true },
  { name: "budget-2027.xlsx", kind: "sheet", from: "From Aarav Sharma", size: "860 KB", date: "Yesterday, 4:20 PM", mine: false },
  { name: "walkthrough.mp4", kind: "video", scene: 1, length: "2:14", from: "You · Web platform", size: "38 MB", date: "Yesterday, 11:05 AM", mine: true },
  { name: "onboarding.docx", kind: "doc", from: "From Meera Iyer", size: "96 KB", date: "12 Dec, 3:30 PM", mine: false },
  { name: "team-offsite.png", kind: "image", scene: 2, from: "You · People team", size: "3.4 MB", date: "11 Dec, 5:40 PM", mine: true },
  { name: "client-call.m4a", kind: "audio", length: "12:08", from: "From Rahul Mehta", size: "7.9 MB", date: "10 Dec, 6:12 PM", mine: false },
  { name: "design-assets.zip", kind: "archive", from: "You · Design team", size: "12 MB", date: "9 Dec, 2:05 PM", mine: true },
  { name: "brand-guide.pdf", kind: "pdf", from: "From Neha Kapoor", size: "6.8 MB", date: "8 Dec, 1:30 PM", mine: false },
  { name: "sprint-review.mp4", kind: "video", scene: 3, length: "18:40", from: "From Rahul Mehta", size: "54 MB", date: "6 Dec, 1:15 PM", mine: false },
  { name: "sales-pipeline.xlsx", kind: "sheet", from: "You · Sales west", size: "1.3 MB", date: "5 Dec, 10:20 AM", mine: true },
  { name: "app-shots.png", kind: "image", scene: 1, from: "From Priya Shah", size: "5.2 MB", date: "3 Dec, 4:45 PM", mine: false },
  { name: "api-contract.docx", kind: "doc", from: "From Vikram Rao", size: "210 KB", date: "1 Dec, 11:30 AM", mine: false },
  { name: "press-kit.pdf", kind: "pdf", from: "You · Marketing", size: "9.4 MB", date: "30 Nov, 5:10 PM", mine: true },
  { name: "office-tour.mp4", kind: "video", scene: 2, length: "3:52", from: "From Meera Iyer", size: "72 MB", date: "28 Nov, 12:40 PM", mine: false },
  { name: "payroll-nov.xlsx", kind: "sheet", from: "From Aarav Sharma", size: "540 KB", date: "27 Nov, 9:30 AM", mine: false },
  { name: "event-poster.png", kind: "image", scene: 3, from: "From Neha Kapoor", size: "4.6 MB", date: "26 Nov, 6:25 PM", mine: false },
  { name: "product-jingle.mp3", kind: "audio", length: "0:32", from: "You · Marketing", size: "1.2 MB", date: "25 Nov, 3:15 PM", mine: true },
  { name: "client-contract.pdf", kind: "pdf", from: "From Vikram Rao", size: "1.1 MB", date: "24 Nov, 11:50 AM", mine: false },
  { name: "release-notes.docx", kind: "doc", from: "You · Web platform", size: "128 KB", date: "21 Nov, 2:20 PM", mine: true },
];

/** The files left after the tab, the type and the name typed in the search. */
export const findFiles = ({ tab, type, query }) => {
  const words = query.trim().toLowerCase();
  return FILES.filter(
    (f) => (tab === "all" || (tab === "created") === f.mine) && (type === "all" || KINDS[f.kind].type === type) && f.name.toLowerCase().includes(words),
  );
};
