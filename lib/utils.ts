/**
 * Joins class names and drops empty values.
 * Used so variant styles stay readable without an extra library.
 */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
