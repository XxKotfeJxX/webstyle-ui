export function mergeClasses(...values: (string | false | null | undefined)[]): string {
  return values.filter(Boolean).join(" ");
}
