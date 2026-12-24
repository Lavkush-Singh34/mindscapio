import { signal } from "nsh";
import type { Student, StudentDraft, StudentErrors } from "../models";
import { studentRepository } from "./studentRepository";
import { validateStudent } from "./validation";

export type StudentView =
  | { name: "list" }
  | { name: "profile"; id: string }
  | { name: "form"; id: string | null };

export const students = signal<Student[]>(studentRepository.initial());
export const studentView = signal<StudentView>({ name: "list" });
export const studentError = signal("");

export const findStudent = (id: string | null) => students().find((s) => s.id === id);

export const emptyDraft = (): StudentDraft => ({
  studentId: "", name: "", grade: "", subjects: "",
  guardianName: "", guardianPhone: "", enrolledOn: "", notes: "",
});

export const toDraft = (s: Student): StudentDraft => ({
  ...s,
  grade: String(s.grade),
  subjects: s.subjects.join(", "),
});

export async function saveStudent(draft: StudentDraft, id: string | null): Promise<StudentErrors> {
  const errors = validateStudent(draft, students().filter((s) => s.id !== id));
  if (Object.keys(errors).length > 0) return errors;

  const student: Student = {
    id: id ?? `student-${Date.now()}`,
    studentId: draft.studentId.trim(),
    name: draft.name.trim(),
    grade: Number(draft.grade),
    subjects: draft.subjects.split(",").map((x) => x.trim()).filter(Boolean),
    guardianName: draft.guardianName.trim(),
    guardianPhone: draft.guardianPhone.trim(),
    enrolledOn: draft.enrolledOn.trim(),
    notes: draft.notes.trim(),
  };
  try {
    await studentRepository.save(student);
    students.update((list) => (id ? list.map((s) => (s.id === id ? student : s)) : [...list, student]));
    studentError.set("");
    studentView.set({ name: "profile", id: student.id });
  } catch {
    studentError.set("Could not save the student. Try again.");
  }
  return {};
}

export async function deleteStudent(id: string): Promise<void> {
  try {
    await studentRepository.remove(id);
    studentView.set({ name: "list" });
    students.update((list) => list.filter((s) => s.id !== id));
    studentError.set("");
  } catch {
    studentError.set("Could not delete the student. Try again.");
  }
}
