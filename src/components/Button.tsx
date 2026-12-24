import { Text, View } from "nsh";

export function Button(props: { label: string; onPress: () => void; primary?: boolean }) {
  return (
    <View
      role="button"
      onPress={() => props.onPress()}
      class={props.primary ? "min-h-11 items-center justify-center rounded-(--radius) bg-primary px-4" : "min-h-11 items-center justify-center rounded-(--radius) border border-border px-4"}
    >
      <Text class={props.primary ? "text-primary-foreground" : "text-foreground"}>{props.label}</Text>
    </View>
  );
}
