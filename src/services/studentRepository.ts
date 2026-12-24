import { SAMPLE_STUDENTS } from "../data";
import type { Student } from "../models";

export interface StudentRepository {
  save(student: Student): Promise<void>;
  remove(id: string): Promise<void>;
  initial(): Student[];
}

// In memory for now. Storage or a REST API can implement the same interface.
export const studentRepository: StudentRepository = {
  initial: () => [...SAMPLE_STUDENTS],
  save: async () => {},
  remove: async () => {},
};
