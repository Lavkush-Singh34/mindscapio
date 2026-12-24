import { Scroll, signal, Text, View } from "nsh";
import { Button, Field, ScreenHeader } from "../components";
import type { StudentDraft, StudentErrors } from "../models";
import { emptyDraft, findStudent, saveStudent, studentError, studentView, toDraft } from "../services";

const FIELDS: { key: keyof StudentDraft; label: string }[] = [
  { key: "name", label: "Name" },
  { key: "studentId", label: "Student ID" },
  { key: "grade", label: "Class (1 to 12)" },
  { key: "subjects", label: "Subjects, separated by commas" },
  { key: "guardianName", label: "Guardian name" },
  { key: "guardianPhone", label: "Guardian phone" },
  { key: "enrolledOn", label: "Enrollment date (YYYY-MM-DD)" },
  { key: "notes", label: "Notes" },
];

export function StudentForm(props: { id: string | null }) {
  const existing = findStudent(props.id);
  const draft = signal<StudentDraft>(existing ? toDraft(existing) : emptyDraft());
  const errors = signal<StudentErrors>({});

  const submit = async () => errors.set(await saveStudent(draft(), props.id));
  const cancel = () => studentView.set(props.id ? { name: "profile", id: props.id } : { name: "list" });

  return (
    <View class="flex-1">
      <ScreenHeader title={props.id ? "Edit student" : "New student"} />
      <Scroll style={{ flex: 1 }}>
        <View class="gap-3 p-4">
          <Each of={FIELDS}>
            {(field) => (
              <Field
                label={field().label}
                value={draft()[field().key]}
                error={errors()[field().key]}
                onChange={(value) => draft.update((d) => ({ ...d, [field().key]: value }))}
              />
            )}
          </Each>
          <Text class="text-foreground">{studentError()}</Text>
          <Button label="Save student" primary onPress={submit} />
          <Button label="Cancel" onPress={cancel} />
        </View>
      </Scroll>
    </View>
  );
}
