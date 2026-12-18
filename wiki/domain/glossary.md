---
title: Glossary
type: domain
status: verified
updated: 2026-12-12
sources:
  - medlib:SPEC.md
  - medlib:README.md
  - medlib:packages/shared/src/content.ts
  - medlib:apps/miniapp/scripts/catalog.mjs
  - medlib:apps/api/migrations/0002_users.sql
---

# Glossary

Terms as medlib uses them. Ukrainian first where the product shows Ukrainian.

## Study content

| Term | Meaning |
| ---- | ------- |
| **КРОК / STEP** | Ukrainian licensing exams for medical students. The app calls them КРОК 1 / КРОК 2 in Ukrainian and STEP 1 / STEP 2 in English. Ids `step1`, `step2`. |
| **Mock exam** (пробний іспит) | A timed test on the КРОК tab: random questions from the exam's subjects, 1 minute each, results only at the end. Not an official KROK booklet. |
| **Subject** (предмет) | A school subject, e.g. `anatomy` / Анатомія. Has topics. See [[content-model]]. |
| **Topic** (тема) | A part of a subject with an optional curriculum number (`num`, e.g. "22"), a list of questions and maybe a lesson. |
| **Question** | `q` text, `o` options, `e` one explanation per option, `a` index of the right option, `n` its number in the topic, optional `en` English version. Id `<subject>/<topic>/<n>`. |
| **Lesson** (урок) | Study text read before a topic's test, written in a small Markdown subset ([[0006-lessons-as-markdown-subset]]). |
| **Catalog** | The list of subjects, their topics and the mock exams (`GET /v1/catalog`, or `public/data/index.json`). |
| **Seed** | Copying the questions from `apps/miniapp/public/data` into the content database. |
| **MedQuiz** | The single-file source the question bank was imported from (`scripts/import-medquiz.mjs`). |
| **LocalText** | `{uk, en?}`: Ukrainian is required, English is optional. |

## Materials bot

| Term | Meaning |
| ---- | ------- |
| **Channel** | The private Telegram channel with study files. Only its members may use the bot. |
| **Material** | One indexed channel post: file metadata, title, caption, subject, course, type. |
| **Course** (курс) | Year of study, 1–6, from `#1курс` … `#6курс` or `#курс1`. In the content API a subject has a list of courses ([[content-model]]). |
| **Type** | `лекція` lecture, `методичка` study_guide, `тести` tests, `презентація` presentation, `практична` practical, `конспект` notes, `підручник` textbook, `питання` questions. The DB stores the English key. |
| **Alias** | Another hashtag for a subject, e.g. `#анат`, `#фарма`. |
| **Import by forwarding** | An admin forwards old channel posts to the bot to index them ([[telegram-cannot-read-channel-history]]). |

## People and access

| Term | Meaning |
| ---- | ------- |
| **Owner** | The email in `OWNER_EMAIL`; always an admin, has no row in `users`, nobody can change their role. |
| **admin / editor / viewer** | Roles in the admin: everything incl. users and logs / change content / look only. See [[admin-access-and-roles]]. |
| **Service token** | A Cloudflare Access credential for a program (the MCP server). Acts as an email listed in `ACCESS_SERVICE_TOKENS`. |
| **Bot admin** | A Telegram user id in the bot's `ADMIN_IDS`. Not related to admin roles. |

## Study app

| Term | Meaning |
| ---- | ------- |
| **Mini App** | The study app opened inside Telegram. |
| **initData** | Data Telegram signs and gives a Mini App; the API checks it to know the user ([[progress-sync]]). |
| **State** | Everything the app saves about a user's progress (`apps/miniapp/src/lib/progress.ts`). |
| **resetAt** | When the user last reset progress; other devices drop older progress ([[progress-sync]]). |
| **Лабораторія / Lab** | Tab with the ECG simulator, the 3D atlas and the calculators. |
| **3D atlas** | Models of bones, joints and muscles from BodyParts3D (CC BY-SA 2.1 Japan; credit must stay). |

## Related

- [[content-model]] · [[product-overview]]
