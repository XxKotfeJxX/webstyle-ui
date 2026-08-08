export type Theme = "dark" | "light";

export function nextTheme(current: string | undefined): Theme {
  return current === "dark" ? "light" : "dark";
}
