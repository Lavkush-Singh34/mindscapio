import { setColorScheme, signal } from "nsh";

export type ThemeChoice = "system" | "light" | "dark";

export const themeChoice = signal<ThemeChoice>("system");

export function chooseTheme(choice: ThemeChoice): void {
  themeChoice.set(choice);
  setColorScheme(choice);
}
