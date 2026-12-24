import { expect, open, test } from "nsh/test";

test("wide screens navigate from the sidebar", async () => {
  const app = await open("./App.tsx", { width: 1200, height: 800 });
  expect(app.texts()).toContain("Total students");
  await app.press("Attendance");
  expect(app.texts()).toContain("Attendance is not built yet");
});

test("phones reach other sections through More", async () => {
  const app = await open("./App.tsx", { width: 390, height: 844 });
  await app.press("More");
  await app.press("Tests & Results");
  expect(app.texts()).toContain("Tests & Results is not built yet");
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
