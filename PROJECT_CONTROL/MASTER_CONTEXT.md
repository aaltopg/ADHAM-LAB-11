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
- The private GitHub repository's default branch is `main`, currently at `4e202c4` (`chore: add durable project control and Manus handover docs`).
- The five `PROJECT_CONTROL/` files are already on `main` following merged PR #6. This supersedes earlier notes saying they were only on a branch.
- The `main` tree contains the five control documents, a title-only `README.md`, and `setup-infrastructure-v1.4.1.ps1.txt`. No game application source is on `main`; do not execute the setup script.
- PR #4 (`feat/game-prototype-foundation`) remains open and draft at `97abcc3`. Its branch contains the React/Vite/TypeScript shell, Phaser placeholder shard level, touch/keyboard input, IndexedDB progress record, generic branching-story engine, tests, CI, and a committed `package-lock.json`; CI installs with `npm ci`. It remains unmerged and is not part of `main`.
- Both latest PR #4 GitHub Actions runs passed ([#50112720935](https://github.com/aaltopg/ADHAM-LAB-11/actions/runs/50112720935), [#50112705032](https://github.com/aaltopg/ADHAM-LAB-11/actions/runs/50112705032)). Isolated local `npm ci`, typecheck, six tests, and build passed; the build retains its ~1.64 MB minified chunk warning. See the takeover report for details.
- PRs #1–#3 remain open. PR #6 is merged. GitHub Issue #5, “Production control tower: parallel art, game, UI, and QA workstreams,” remains open.
- The Dropbox connector is enabled, but the connected root listing returned no entries and filename search for `ADHAM` found no files. The named production hub and its contents cannot be verified in the connected account context; previous Dropbox inventory claims need re-verification after access is available.
- A character-reference sheet was attached in the takeover conversation, but no durable Dropbox/GitHub location or provenance was verified.
- The prototype is not the complete game: no final art, integrated narrative UI, mini-game, audio, verified Android device test, offline acceptance, or release URL has been established.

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
