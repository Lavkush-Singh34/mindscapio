import { Text, View } from "nsh";
import { SECTIONS } from "../models";
import { currentSection, menuOpen, openSection } from "../services";

const TABS = SECTIONS.filter((section) => section.inBottomBar);

const tabClass = "min-h-14 flex-1 items-center justify-center active:bg-accent";
const labelClass = (active: boolean) =>
  active ? "text-xs font-semibold text-foreground" : "text-xs text-muted-foreground";

export function BottomBar() {
  return (
    <View class="flex-row border-t border-border bg-card">
      <Each of={TABS}>
        {(tab) => (
          <View role="button" onPress={() => openSection(tab().id)} class={tabClass}>
            <Text class={labelClass(!menuOpen() && currentSection() === tab().id)}>{tab().title}</Text>
          </View>
        )}
      </Each>
      <View role="button" onPress={() => menuOpen.set(true)} class={tabClass}>
        <Text class={labelClass(menuOpen())}>More</Text>
      </View>
    </View>
  );
}
