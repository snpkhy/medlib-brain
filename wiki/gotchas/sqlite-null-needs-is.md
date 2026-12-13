---
title: "In SQLite a bound NULL never matches with ="
type: gotcha
status: verified
updated: 2026-12-13
sources:
  - medlib:apps/bot/src/services/catalog.ts
  - medlib:apps/bot/test/catalog.test.ts
---

# In SQLite a bound NULL never matches with `=`

**Trap:** the bot catalog has a «Без курсу» (No course) shelf for materials whose `course` is
NULL, and «Інше» (Other) for materials whose `type` is NULL. A query like
`WHERE course = ?` bound to `null` returns nothing, because `NULL = NULL` is not true in SQL. The
shelf looks empty although such materials exist.

**Do instead:** compare with `IS`: `WHERE m.course IS ?1 AND m.type IS ?3`. `IS` works like `=`
for numbers and text and also matches NULL to NULL, so one query serves both a real course and
«Без курсу». Test the NULL case explicitly, as `test/catalog.test.ts` does.

In callback data the NULL course is `c0` and the NULL type is `t-`
(see [[telegram-callback-data-64-bytes]]).

## Related

- [[catalog-lists-an-album-once]]
- [[glossary]]
