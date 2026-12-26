# Tasks

## T01 — Extract design references

- Status: DONE
- Objective: Capture every Figma image and record inventory.
- Dependencies: none
- Acceptance: screenshots stored, inventory written
- Figma: 1:3, 1:9, 1:12, 1:15, 1:18, 1:21, 1:24, 1:27
- Commit: pending

## T02 — Initialize application

- Status: DONE
- Objective: Create Next.js, TypeScript, Tailwind and git.
- Dependencies: T01
- Acceptance: `pnpm dev` starts, strict TypeScript enabled
- Commit: pending

## T03 — Design tokens and primitives

- Status: DONE
- Dependencies: T02
- Acceptance: tokens match sampled colours, buttons and labels reusable
- Commit: pending

## T04 — Navigation and footer

- Status: DONE
- Dependencies: T03
- Acceptance: desktop and mobile nav, anchors, Escape close
- Figma: 1:3, 1:9
- Commit: pending

## T05 — Hero rotation

- Status: DONE
- Dependencies: T03
- Acceptance: rotating word, 2.5s, reduced motion, pause control
- Figma: 1:3, 1:9, 1:18
- Commit: pending

## T06 — Before/after and carousel

- Status: DONE
- Dependencies: T03
- Acceptance: slider 0–100, keyboard, no carousel drag conflict
- Figma: 1:3, 1:9, 1:21
- Commit: pending

## T07 — Offer models

- Status: DONE
- Dependencies: T03
- Acceptance: three models, duration updates copy and form
- Figma: 1:3, 1:9, 1:24
- Commit: pending

## T08 — Quotation form and API

- Status: DONE
- Dependencies: T07
- Acceptance: validation, uploads, success/failure, mocked email
- Figma: 1:3, 1:9, 1:27
- Commit: pending

## T09 — Portfolio and privacy pages

- Status: DONE
- Dependencies: T06
- Acceptance: filters, empty state, privacy route
- Figma: 1:12, 1:15
- Commit: pending

## T10 — Tests, SEO, visual review

- Status: DONE
- Dependencies: T04–T09
- Acceptance: unit/e2e pass, production build succeeds
- Commit: pending
