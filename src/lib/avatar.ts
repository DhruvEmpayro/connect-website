/** The single letter shown in an avatar, as in the Connect app: the first letter or digit of the name, upper-cased. */
export function avatarInitial(name: string | null | undefined) {
  const first = (name ?? "").match(/[\p{L}\p{N}]/u)?.[0];
  return first ? first.toLocaleUpperCase() : "?";
}
