import { Text, View } from "nsh";
import type { Section } from "../models";
import { currentSection, openSection } from "../services";

export function NavItem(props: { section: Section }) {
  const active = () => currentSection() === props.section.id;

  return (
    <View
      role="button"
      onPress={() => openSection(props.section.id)}
      class={active() ? "min-h-11 justify-center rounded-(--radius) bg-accent px-3" : "min-h-11 justify-center rounded-(--radius) px-3 active:bg-accent"}
    >
      <Text class={active() ? "font-semibold text-accent-foreground" : "text-muted-foreground"}>
        {props.section.title}
      </Text>
    </View>
  );
}
