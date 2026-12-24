import { Text, View } from "nsh";
import { ScreenHeader } from "../components";
import type { Section } from "../models";

export function PlaceholderScreen(props: { section: Section }) {
  return (
    <View class="flex-1">
      <ScreenHeader title={props.section.title} />
      <View class="flex-1 items-center justify-center gap-2 p-6">
        <Text class="text-lg font-semibold text-foreground">{`${props.section.title} is not built yet`}</Text>
        <Text class="text-muted-foreground">{`Planned for Phase ${props.section.phase}.`}</Text>
      </View>
    </View>
  );
}
