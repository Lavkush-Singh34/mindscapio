import { batch, signal } from "nsh";
import type { SectionId } from "../models";

export const currentSection = signal<SectionId>("dashboard");
export const menuOpen = signal(false);

export function openSection(id: SectionId): void {
  batch(() => {
    currentSection.set(id);
    menuOpen.set(false);
  });
}
