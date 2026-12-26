import { smoothScrollTo } from "@/components/motion/ScrollChrome";

/** Id of the message under a field, for the field's aria-describedby. */
export const errorId = (fieldId: string) => `${fieldId}-error`;

/** Space the floating navbar takes at the top of the window. */
const NAVBAR = 120;

/** Moves the focus to a field, and brings it into view with its label when it is off the screen or under the navbar. */
export function focusField(fieldId: string) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.focus({ preventScroll: true });
  const row = field.closest<HTMLElement>("[data-field]") ?? field;
  const { top, bottom } = row.getBoundingClientRect();
  if (top < NAVBAR || bottom > window.innerHeight) smoothScrollTo(row);
}
