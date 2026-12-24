import { Text, View } from "nsh";

export function ScreenHeader(props: { title: string }) {
  return (
    <View class="h-14 justify-center border-b border-border px-4">
      <Text class="text-xl font-semibold text-foreground">{props.title}</Text>
    </View>
  );
}
