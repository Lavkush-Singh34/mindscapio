import { Text, View } from "nsh";
import { SECTIONS } from "../models";
import { NavItem } from "./NavItem";

export function Sidebar() {
  return (
    <View class="w-60 gap-1 border-r border-border bg-card p-3">
      <Text class="px-3 py-3 text-xl font-semibold text-foreground">Mindscapio</Text>
      <Each of={SECTIONS}>{(section) => <NavItem section={section()} />}</Each>
    </View>
  );
}
