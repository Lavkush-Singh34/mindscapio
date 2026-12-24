import { Storage } from "nsh";
import { SAMPLE_STUDENTS } from "../data";
import type { Student } from "../models";

export interface StudentRepository {
  load(): Promise<Student[]>;
  saveAll(students: Student[]): Promise<void>;
}

const KEY = "mindscapio.students.v1";

export const isStudent = (value: unknown): value is Student => {
  const s = value as Partial<Student> | null;
  if (!s || typeof s !== "object" || typeof s.grade !== "number" || !Array.isArray(s.subjects)) return false;
  const texts = [s.id, s.studentId, s.name, s.guardianName, s.guardianPhone, s.enrolledOn, s.notes];
  return texts.every((text) => typeof text === "string");
};

// A REST API repository can implement the same interface later.
export const studentRepository: StudentRepository = {
  async load() {
    const raw = await Storage.getItem(KEY);
    if (raw === null) return [...SAMPLE_STUDENTS];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isStudent)) throw new Error("Invalid student data");
    return parsed;
  },
  async saveAll(students) {
    await Storage.setItem(KEY, JSON.stringify(students));
  },
};
