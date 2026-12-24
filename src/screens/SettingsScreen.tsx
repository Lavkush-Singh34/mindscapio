import { Text, View } from "nsh";
import { ScreenHeader } from "../components";
import { chooseTheme, themeChoice, type ThemeChoice } from "../services";

const OPTIONS: { value: ThemeChoice; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const labelOf = (value: ThemeChoice) => OPTIONS.find((option) => option.value === value)?.label ?? value;

export function SettingsScreen() {
  return (
    <View class="flex-1">
      <ScreenHeader title="Settings" />
      <View class="gap-3 p-4">
        <Text class="text-foreground">{`Current theme: ${labelOf(themeChoice())}`}</Text>
        <View class="flex-row gap-2">
          <Each of={OPTIONS}>
            {(option) => (
              <View
                role="button"
                onPress={() => chooseTheme(option().value)}
                class={themeChoice() === option().value ? "min-h-11 justify-center rounded-(--radius) bg-primary px-4" : "min-h-11 justify-center rounded-(--radius) border border-border px-4"}
              >
                <Text class={themeChoice() === option().value ? "text-primary-foreground" : "text-foreground"}>{option().label}</Text>
              </View>
            )}
          </Each>
        </View>
        <Text class="text-sm text-muted-foreground">The theme resets on restart until storage is added in Phase 7.</Text>
      </View>
    </View>
  );
}
