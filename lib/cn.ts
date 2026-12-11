export type ClassValue = string | false | null | undefined;

/**
 * Joins conditional class names cleanly without external dependencies.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}
