# Mindscapio

Tuition management app for one teacher (classes 1 to 12), built with Native Shell (NSH).

## Commands
- `nsh run .` runs on this machine
- `nsh run --target web --port 3000` runs in a browser
- `nsh check` type-checks
- `nsh test` runs tests
- `nsh package . --target web -o <folder>` builds the production site

## Architecture
- `src/models` data types
- `src/data` sample data
- `src/services` state, logic and storage
- `src/components` reusable UI
- `src/screens` screens

Screens call services, and only services touch storage. A REST backend would replace the `Storage` calls there.

## Features
Students, classes, subjects, chapters, study materials, homework, MCQ tests and results, attendance, announcements, light and dark themes, local storage, backup copy and import.

## Limitations
- Data stays on one device or browser: no sync or automatic backup. Use Settings to copy a backup.
- No student or teacher logins. Tests are taken on the teacher's device.
- PDFs and images are web links.
- No schedule feature; schedule and recent activity are sample data.
- Classes cannot be renamed or deleted; homework and test details cannot be edited.

## Progress
Phases 1 to 7 are built. Phase 8 is done. Backup is built and needs a manual check.
