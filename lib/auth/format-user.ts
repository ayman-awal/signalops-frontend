export function formatDisplayName(name: string): string {
  return name
    .trim()
    .replace(
      /\p{L}[\p{L}\p{M}]*/gu,
      (word) =>
        word.charAt(0).toLocaleUpperCase() + word.slice(1).toLocaleLowerCase(),
    );
}

export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => Array.from(part)[0])
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase();
}
