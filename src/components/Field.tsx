import { Text, token, View } from "nsh";
import { Input } from "nsh/base";

export function Field(props: { label: string; value: string; onChange: (value: string) => void; error?: string }) {
  return (
    <View class="gap-1">
      <Text class="text-sm text-muted-foreground">{props.label}</Text>
      <Input
        value={props.value}
        placeholder={props.label}
        onChange={({ value }) => props.onChange(value)}
        style={{ minHeight: 44, paddingLeft: 12, paddingRight: 12, borderWidth: 1, borderRadius: 8, borderColor: token("border"), color: token("foreground") }}
      />
      <If when={props.error}>
        <Text class="text-sm text-foreground font-semibold">{props.error}</Text>
      </If>
    </View>
  );
}
