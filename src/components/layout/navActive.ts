/** Whether a menu link points at the current page or, for sections, at a page inside it. */
export function isNavItemActive(pathname: string, href: string) {
  if (pathname === href) return true;
  // "/features" is its own page in the menu, next to the "/features/..." pages.
  return href !== "/" && href !== "/features" && pathname.startsWith(`${href}/`);
}
