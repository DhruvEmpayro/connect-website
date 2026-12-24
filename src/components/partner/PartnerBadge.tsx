import { ChevronDown, User } from "lucide-react";

/** The front of the partner badge, in the visitor's name. */
export function PartnerBadge({ name, company }: { name: string; company: string }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-line bg-[#fff] px-6 pt-14 pb-16 text-center shadow-[0_40px_80px_-50px_rgba(31,29,26,0.55)]">
      <Hole />
      <span className="heading-display grid h-24 w-24 place-items-center rounded-full bg-[#e6f0f4] text-3xl font-bold text-[#17607f]">{initial(name) || <User className="h-8 w-8" />}</span>
      <p className="heading-display mt-4 max-w-full truncate text-2xl font-bold text-navy sm:text-3xl">{name.trim() || "Your name here"}</p>
      <p className="mt-1 max-w-full truncate text-muted">{company.trim() || "Your company"}</p>
      <span className="mt-5 rounded-full bg-[#17607f] px-5 py-1.5 text-sm font-semibold text-[#fff]">EMPAYRO Partner</span>
      <span className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-1.5 text-sm text-muted">
        Scroll to apply <ChevronDown className="h-4 w-4" />
      </span>
    </div>
  );
}

/** Where the strap goes through the card. */
export const Hole = () => <span aria-hidden className="absolute top-5 left-1/2 h-2.5 w-16 -translate-x-1/2 rounded-full bg-[#dcdad3] shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]" />;

export const initial = (name: string) => name.trim().charAt(0).toUpperCase();
