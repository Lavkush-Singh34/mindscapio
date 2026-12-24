import { computed, Scroll, signal, Text, View } from "nsh";
import { Button, Field, ScreenHeader } from "../components";
import { students, studentView } from "../services";

const query = signal("");
const gradeFilter = signal(0);

export function StudentList() {
  const grades = computed(() => [0, ...[...new Set(students().map((s) => s.grade))].sort((a, b) => a - b)]);
  const visible = computed(() => {
    const text = query().trim().toLowerCase();
    return students().filter(
      (s) => (gradeFilter() === 0 || s.grade === gradeFilter()) && `${s.name} ${s.studentId}`.toLowerCase().includes(text),
    );
  });

  return (
    <View class="flex-1">
      <ScreenHeader title="Students" />
      <Scroll style={{ flex: 1 }}>
        <View class="gap-3 p-4">
          <Button label="Add student" primary onPress={() => studentView.set({ name: "form", id: null })} />
          <Field label="Search by name or ID" value={query()} onChange={(v) => query.set(v)} />
          <View class="flex-row flex-wrap gap-2">
            <Each of={grades()}>
              {(grade) => (
                <Button label={grade() === 0 ? "All classes" : `Class ${grade()}`} primary={gradeFilter() === grade()} onPress={() => gradeFilter.set(grade())} />
              )}
            </Each>
          </View>
          <Text class="text-sm text-muted-foreground">{`Showing ${visible().length} of ${students().length}`}</Text>
          <If when={visible().length === 0}>
            <Text class="text-muted-foreground">No students match. Change the search or add a student.</Text>
          </If>
          <Each of={visible()}>
            {(student) => (
              <View role="button" onPress={() => studentView.set({ name: "profile", id: student().id })} class="rounded-(--radius) border border-border bg-card p-4 active:bg-accent">
                <Text class="font-semibold text-foreground">{student().name}</Text>
                <Text class="text-sm text-muted-foreground">{`Class ${student().grade} · ID ${student().studentId}`}</Text>
              </View>
            )}
          </Each>
        </View>
      </Scroll>
    </View>
  );
}
