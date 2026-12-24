import { setColorScheme, signal, Storage } from "nsh";

export type ThemeChoice = "system" | "light" | "dark";

const KEY = "mindscapio.theme";

export const themeChoice = signal<ThemeChoice>("system");

function apply(choice: ThemeChoice): void {
  themeChoice.set(choice);
  setColorScheme(choice);
}

export function chooseTheme(choice: ThemeChoice): void {
  apply(choice);
  Storage.setItem(KEY, choice).catch(() => console.warn("Could not save the theme"));
}

async function restoreTheme(): Promise<void> {
  const saved = await Storage.getItem(KEY);
  if (saved === "light" || saved === "dark") apply(saved);
}

restoreTheme().catch(() => console.warn("Could not read the saved theme"));
