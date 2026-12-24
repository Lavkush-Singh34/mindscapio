import { signal } from "nsh";
import type { Student, StudentDraft, StudentErrors } from "../models";
import { studentRepository } from "./studentRepository";
import { validateStudent } from "./validation";

export type StudentView =
  | { name: "list" }
  | { name: "profile"; id: string }
  | { name: "form"; id: string | null };

export const students = signal<Student[]>([]);
export const studentsReady = signal(false);
export const studentView = signal<StudentView>({ name: "list" });
export const studentError = signal("");

// Stays false if loading fails, so unreadable records are never overwritten.
let canSave = false;

async function loadStudents(): Promise<void> {
  try {
    students.set(await studentRepository.load());
    canSave = true;
  } catch {
    studentError.set("Could not read saved students. Changes are turned off to protect your records.");
  }
  studentsReady.set(true);
}

async function persist(next: Student[]): Promise<void> {
  if (!canSave) throw new Error("Saved data is unreadable");
  await studentRepository.saveAll(next);
  students.set(next);
  studentError.set("");
}

void loadStudents();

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
    const list = students();
    await persist(id ? list.map((s) => (s.id === id ? student : s)) : [...list, student]);
    studentView.set({ name: "profile", id: student.id });
  } catch {
    studentError.set("Could not save the student. Try again.");
  }
  return {};
}

export async function deleteStudent(id: string): Promise<void> {
  try {
    await persist(students().filter((s) => s.id !== id));
    studentView.set({ name: "list" });
  } catch {
    studentError.set("Could not delete the student. Try again.");
  }
}
