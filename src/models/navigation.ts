export type SectionId =
  | "dashboard"
  | "students"
  | "classes"
  | "materials"
  | "homework"
  | "tests"
  | "attendance"
  | "settings";

export interface Section {
  id: SectionId;
  title: string;
  phase: number;
  inBottomBar: boolean;
}

export const SECTIONS: Section[] = [
  { id: "dashboard", title: "Dashboard", phase: 3, inBottomBar: true },
  { id: "students", title: "Students", phase: 3, inBottomBar: true },
  { id: "classes", title: "Classes", phase: 4, inBottomBar: true },
  { id: "materials", title: "Study Materials", phase: 4, inBottomBar: false },
  { id: "homework", title: "Homework", phase: 5, inBottomBar: true },
  { id: "tests", title: "Tests & Results", phase: 5, inBottomBar: false },
  { id: "attendance", title: "Attendance", phase: 6, inBottomBar: false },
  { id: "settings", title: "Settings", phase: 6, inBottomBar: false },
];
