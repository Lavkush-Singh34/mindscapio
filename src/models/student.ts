export interface Student {
  id: string;
  studentId: string;
  name: string;
  grade: number;
  subjects: string[];
  guardianName: string;
  guardianPhone: string;
  enrolledOn: string;
  notes: string;
}

export interface StudentDraft {
  studentId: string;
  name: string;
  grade: string;
  subjects: string;
  guardianName: string;
  guardianPhone: string;
  enrolledOn: string;
  notes: string;
}

export type StudentErrors = Partial<Record<keyof StudentDraft, string>>;
