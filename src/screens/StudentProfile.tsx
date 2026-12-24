import { Scroll, Text, View } from "nsh";
import { AlertDialog } from "nsh/base";
import { Button, ScreenHeader } from "../components";
import { attendance, deleteStudent, findStudent, results, studentError, studentView, summarize } from "../services";

export function StudentProfile(props: { id: string }) {
  const student = () => findStudent(props.id);

  const confirmDelete = async () => {
    const { action } = await AlertDialog.show({
      title: `Delete ${student()?.name}?`,
      actions: [
        { label: "Cancel", role: "cancel", id: "cancel" },
        { label: "Delete", role: "destructive", id: "delete" },
      ],
    });
    if (action === "delete") await deleteStudent(props.id);
  };

  const rows = () => {
    const s = student();
    if (!s) return [];
    return [
      `Student ID: ${s.studentId}`,
      `Class: ${s.grade}`,
      `Subjects: ${s.subjects.join(", ") || "None"}`,
      `Guardian: ${s.guardianName}, ${s.guardianPhone}`,
      `Enrolled: ${s.enrolledOn}`,
      `Notes: ${s.notes || "None"}`,
      `Attendance: ${summarize(attendance.data().map((d) => d.marks[s.id]))}`,
      ...attendance.data().filter((d) => d.marks[s.id]).map((d) => `${d.date}: ${d.marks[s.id]}`),
      ...results.data().filter((r) => r.studentId === s.id).map((r) => `${r.takenOn}, ${r.title}: ${r.score} of ${r.total}`),
    ];
  };

  return (
    <View class="flex-1">
      <ScreenHeader title={student()?.name ?? "Student"} />
      <Scroll style={{ flex: 1 }}>
        <View class="gap-3 p-4">
          <Each of={rows()}>{(row) => <Text class="text-foreground">{row()}</Text>}</Each>
          <Text class="text-foreground">{studentError()}</Text>
          <Button label="Edit" primary onPress={() => studentView.set({ name: "form", id: props.id })} />
          <Button label="Delete" onPress={confirmDelete} />
          <Button label="Back to list" onPress={() => studentView.set({ name: "list" })} />
        </View>
      </Scroll>
    </View>
  );
}
