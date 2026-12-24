import type { Student, StudentDraft, StudentErrors } from "../models";

export const isDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

export function validateStudent(draft: StudentDraft, others: Student[]): StudentErrors {
  const errors: StudentErrors = {};
  const studentId = draft.studentId.trim().toLowerCase();
  const grade = Number(draft.grade);

  if (!draft.name.trim()) errors.name = "Name is required";
  if (!studentId) errors.studentId = "Student ID is required";
  else if (others.some((s) => s.studentId.toLowerCase() === studentId)) errors.studentId = "Student ID is already used";
  if (!Number.isInteger(grade) || grade < 1 || grade > 12) errors.grade = "Enter a class from 1 to 12";
  if (!draft.guardianName.trim()) errors.guardianName = "Guardian name is required";
  if (!/^\+?\d{7,15}$/.test(draft.guardianPhone.replace(/[\s-]/g, ""))) errors.guardianPhone = "Enter a valid phone number";
  if (!isDate(draft.enrolledOn.trim())) errors.enrolledOn = "Use the format YYYY-MM-DD";
  return errors;
}
