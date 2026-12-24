import { expect, open, test } from "nsh/test";

test("wide screens navigate from the sidebar", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800 });
  expect(app.texts()).toContain("Total students");
  await app.press("Attendance");
  expect(app.texts()).toContain("Choose a class to mark attendance.");
});

test("phones reach other sections through More", async () => {
  const app = await open("./App.tsx", { width: 390, height: 844 });
  await app.press("More");
  await app.press("Tests & Results");
  expect(app.texts()).toContain("Create test");
});

test("the theme can be changed", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800 });
  await app.press("Settings");
  await app.press("Dark");
  expect(app.texts()).toContain("Current theme: Dark");
});

test("students can be filtered, opened and edited", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800 });
  await app.press("Students");
  await app.press("Class 8");
  expect(app.texts()).toContain("Showing 1 of 4");
  await app.press("Rohan Singh");
  await app.press("Edit");
  await app.press("Save student");
  expect(app.texts()).toContain("Student ID: S002");
});

test("an empty student form shows errors", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800 });
  await app.press("Students");
  await app.press("Add student");
  await app.press("Save student");
  expect(app.texts()).toContain("Name is required");
});

test("saved students are loaded", async () => {
  const saved = JSON.stringify([
    { id: "a", studentId: "X1", name: "Saved Student", grade: 7, subjects: [], guardianName: "G", guardianPhone: "9000000000", enrolledOn: "2026-04-01", notes: "" },
  ]);
  const app = await open("./App.tsx", { width: 1200, height: 800, storage: { "mindscapio.students.v1": saved } });
  await app.press("Students");
  expect(app.texts()).toContain("Saved Student");
});

test("unreadable data shows an error", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800, storage: { "mindscapio.students.v1": "broken" } });
  expect(app.texts()).toContain("Could not read saved students. Changes are turned off to protect your records.");
});

test("a chapter can be marked done", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800 });
  await app.press("Classes");
  await app.press("Class 10");
  await app.press("Maths (0 of 1 done)");
  await app.press("Mark done");
  expect(app.texts()).toContain("Completed");
});

test("materials are found by class, subject and chapter", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800 });
  await app.press("Study Materials");
  await app.press("Class 10");
  await app.press("Maths");
  await app.press("Real Numbers");
  expect(app.texts()).toContain("Chapter summary");
});

test("a test is scored automatically", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800 });
  await app.press("Tests & Results");
  await app.press("Start: Maths quiz");
  await app.press("Asha Verma");
  await app.press("Four");
  await app.press("Submit answers");
  expect(app.texts().some((t) => t.startsWith("Asha Verma: 2 of 2"))).toBe(true);
});

test("attendance can be marked", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800 });
  await app.press("Attendance");
  await app.press("Class 10");
  await app.press("Asha Verma: not marked");
  expect(app.texts()).toContain("Asha Verma: present");
});

test("every section opens on a phone", async () => {
  const app = await open("./App.tsx", { width: 390, height: 844 });
  const see = async (path: string[], text: string) => {
    for (const label of path) await app.press(label);
    expect(app.texts()).toContain(text);
  };
  await see(["Students"], "Add student");
  await see(["Classes"], "Add class");
  await see(["Homework"], "Create assignment");
  await see(["More", "Study Materials"], "Search all materials");
  await see(["More", "Attendance"], "Choose a class to mark attendance.");
  await see(["More", "Settings"], "Current theme: System");
  await see(["Dashboard"], "Total students");
});
