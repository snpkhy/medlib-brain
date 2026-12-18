---
title: "0013: Editors assign subjects to courses"
type: decision
status: verified
updated: 2026-12-13
sources:
  - medlib:apps/api/migrations/0008_subject_courses.sql
  - medlib:packages/shared/src/validate.ts
---

# 0013: Editors assign subjects to courses

**Status:** Accepted · 2026-12-13

## Context

Students should see the subjects of their own course (year of study 1–6), not the whole list. Some
subjects are taught over several years, e.g. anatomy on courses 1 and 2.

## Decision

- A subject has a list of courses, many to many, in the `subject_courses` table. An empty list is
  valid: the subject is on no course yet.
- Editors put subjects on courses in the admin's "Курси" section. The migration adds no rows and
  does not guess courses from names.
- `PUT /v1/admin/subjects/<id>/courses` replaces the whole list; the validator takes whole numbers
  1–6, each once.
- The catalog lists `courses` only for subjects on at least one course. The static study-app build
  has no courses and shows every subject.

## Alternatives rejected

- One course per subject — wrong for subjects taught over several years.
- A JSON column on `subjects`, as for exam subjects — a table lets the database check 1–6 and
  uniqueness, and lets later queries ask "which subjects are on course N".
- Filling courses in the migration from subject names — a wrong guess would hide a subject from
  students without anyone noticing.

## Consequences

- Until an editor sets courses, no subject is on any course; the app must treat "no courses" as
  "show under all courses".
- Bot subjects (`apps/bot` D1) are a different table with other ids and have no courses list.

## Related

- [[content-model]] · [[content-api]] · [[glossary]]
