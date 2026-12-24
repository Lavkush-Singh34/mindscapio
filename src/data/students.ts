import type { Student } from "../models";

const sample = (n: number, name: string, grade: number, subjects: string[]): Student => ({
  id: `seed-${n}`,
  studentId: `S00${n}`,
  name,
  grade,
  subjects,
  guardianName: `Guardian of ${name}`,
  guardianPhone: `900000000${n}`,
  enrolledOn: "2026-04-01",
  notes: "",
});

export const SAMPLE_STUDENTS: Student[] = [
  sample(1, "Asha Verma", 10, ["Maths", "Science"]),
  sample(2, "Rohan Singh", 8, ["English"]),
  sample(3, "Meera Nair", 12, ["Physics", "Maths"]),
  sample(4, "Kabir Khan", 5, ["Maths"]),
];
