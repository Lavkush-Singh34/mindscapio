import { Scroll, Text, View } from "nsh";
import { Announcements, ScreenHeader } from "../components";
import { SAMPLE_LISTS } from "../data";
import { homework, students, tests, today } from "../services";

function Stat(props: { label: string; value: number }) {
  return (
    <View class="min-w-36 flex-1 rounded-(--radius) border border-border bg-card p-4">
      <Text class="text-3xl font-semibold text-foreground">{props.value}</Text>
      <Text class="text-sm text-muted-foreground">{props.label}</Text>
    </View>
  );
}

export function DashboardScreen() {
  return (
    <View class="flex-1">
      <ScreenHeader title="Dashboard" />
      <Scroll style={{ flex: 1 }}>
        <View class="gap-4 p-4">
          <View class="flex-row flex-wrap gap-3">
            <Stat label="Total students" value={students().length} />
            <Stat label="Active classes" value={new Set(students().map((s) => s.grade)).size} />
            <Stat label="Pending homework" value={homework.data().filter((h) => { const group = students().filter((s) => s.grade === h.grade); return group.length === 0 || group.some((s) => !h.done.includes(s.id)); }).length} />
            <Stat label="Upcoming tests" value={tests.data().filter((t) => t.date >= today()).length} />
          </View>
          <Announcements />
          <Each of={SAMPLE_LISTS}>
            {(list) => (
              <View class="gap-2 rounded-(--radius) border border-border bg-card p-4">
                <Text class="font-semibold text-foreground">{`${list().title} (sample)`}</Text>
                <Each of={list().items}>{(item) => <Text class="text-muted-foreground">{item()}</Text>}</Each>
              </View>
            )}
          </Each>
        </View>
      </Scroll>
    </View>
  );
}
