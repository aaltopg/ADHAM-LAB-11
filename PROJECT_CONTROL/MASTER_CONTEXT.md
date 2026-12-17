# ADHAM LAB 11 — Master Context
Last verified: 2026-12-17
Repository: https://github.com/aaltopg/ADHAM-LAB-11
Production hub: Dropbox / ADHAM LAB 11 — PRODUCTION HUB

## Product vision
ADHAM LAB 11 is a personalized interactive web game for Adham's 11th birthday. Adham is the hero. The experience should tell his story through cinematic comic-style visuals, interactive storytelling, branching choices, exploration, puzzles, and mini-games.

The final emotional message is that his parents love him and are proud of him unconditionally; winning or losing does not change that.

## Delivery target
- A web link that opens directly in an Android mobile browser; no APK requirement for the current delivery.
- Intro screen and adventure launch.
- Branching interactive story.
- Consistent character and environment visuals.
- Touch-friendly mini-games.
- Local progress/save behavior.
- Final family message.
- Maintainable source, asset provenance/licensing, audio/story documentation, QA evidence, and Android browser validation.

## Approved technical direction
- React + Vite + TypeScript for the application shell.
- Phaser 3 for game scenes and mechanics.
- IndexedDB for local progress persistence (prototype direction).
- Capacitor Android configuration exists in the prototype, but APK packaging is not the current delivery target.
- GitHub is the source of truth for code, documentation, tasks, and project decisions.
- Dropbox is the production asset repository for visual, audio, and other large deliverables.
- ChatGPT coordinates requirements and production; Manus is a replaceable execution/project-management agent, not the sole project memory.

## Creative direction
The project brief specifies a 3D Comic / 2.5D visual experience. A later storyboard direction recorded in project conversation specifies Modern Flat Comic + Ink Outline + Halftone with layered depth, and Arabic typography using Lalezar/Changa Bold for headings and Cairo/Tajawal for body text. Treat these as project context; confirm the currently approved visual reference before producing large batches.

## Existing project structure / production organization
- 00 — PROJECT BRIEF
- 01 — PRODUCTION MANAGEMENT
- 03 — VISUAL ASSETS
- 04 — MINI GAMES
- 05 — AUDIO & STORY
- 06 — QA & REVIEW
- 99 — APPROVED FINAL ASSETS

## Current verified baseline (2026-12-17)
- Private GitHub repository exists; default branch is `main`.
- `main` has at least the initial repository and uploaded project files; README.md currently contains only the project title.
- PR #4, `feat/game-prototype-foundation`, is open and unmerged. Its description reports a React/Vite/TypeScript shell, Phaser side-scrolling vertical slice, keyboard/touch controls, collectibles, exit gate, IndexedDB persistence, Capacitor config, tests and CI workflow. Its own description says local checks were not run and Android device validation remains required. Treat implementation claims as pending independent verification.
- PRs #1, #2, and #3 are also open and unmerged. Do not merge any PR without explicit Product Owner approval.
- GitHub Issue #5, “Production control tower: parallel art, game, UI, and QA workstreams,” is open and contains the approved parallel workstream plan.
- Dropbox production hub exists. The inspected `03 — VISUAL ASSETS` folder contains character reference, turnaround, and animation-related image files.
- The inspected `04 — MINI GAMES` and `05 — AUDIO & STORY` folders were empty at the time of verification.
- The five PROJECT_CONTROL files are being introduced on a separate branch; they are not yet part of main.

## Operating principles
1. Do not restart or duplicate existing work.
2. Verify repository state, branches, PRs, Dropbox assets, and CI before making claims.
3. Never modify or merge into `main` without explicit approval.
4. Do not execute infrastructure/setup scripts without explicit approval.
5. Do not incur paid subscriptions, purchases, or paid asset-generation costs without approval.
6. Do not overwrite approved assets. Keep source files and provenance.
7. Report completion only with evidence: commit/file path, test result, build result, or QA record.
8. Keep the experience free, mobile-first, touch-friendly, offline-capable where feasible, with no ads or tracking.
9. Preserve the core emotional message.

## Source-of-truth hierarchy
1. Actual GitHub repository and commit/PR/CI state.
2. Actual Dropbox files and verified deliverables.
3. This PROJECT_CONTROL documentation.
4. Prior AI summaries and conversation notes.

If documents conflict with repository or asset evidence, record the discrepancy and ask for approval before changing product direction.
