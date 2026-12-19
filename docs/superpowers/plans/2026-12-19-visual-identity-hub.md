# Visual Identity & Main Hub Implementation Plan

> **Execution:** Inline execution on the approved feature branch. Apply TDD to behavior and component work; validate each task before moving on.

**Goal:** Deliver the approved Modern 2.5D Comic visual system, three consistent Adham presentation states grounded in the approved master reference, a companion robot, and a responsive Main Lab Hub without regressing navigation or saves.

**Architecture:** Build a parallel `MainLabHub` that preserves the existing `HomeScreen` props contract. Add tokens and reusable visual components first, test the hub behavior, then switch the App import only after validation.

**Tech Stack:** React 18, TypeScript 5.7, Vite 6, CSS, Vitest, existing localStorage/IndexedDB integration.

**Spec:** `docs/superpowers/specs/2026-12-19-visual-identity-hub-design.md`

## Global Constraints
- Work only on `feat/visual-identity-hub`, based on `feat/phase-4-game-systems`.
- Do not modify `main`, merge, or deploy.
- Preserve the existing HomeScreen callback contract and save behavior.
- **Canonical character source (immutable):** `docs/DESIGN/Character_reference_sheet_for_boy_c2ee7969_2K.jpg` — Git blob SHA `092aa749a2296de081580d62747b7b643c3f0301`. It already exists on this branch; do not rename, convert, overwrite, or recreate it.
- **Separate nine-screen concept board:** `docs/DESIGN/Gallery_20261213_1797172375.jpg` — Git blob SHA `499050e30637a39973e41473d7cd23c73425cfbd`. Use it as screen/world composition reference, not as a substitute for the character sheet.
- Do not use `adham-home-portrait.png` as the master identity source. It may remain a temporary layout fallback only, clearly separated from the approved character art.
- Derive Explorer and Champion crops from the canonical character sheet. Derive the Inventor presentation from the Adham figure in the approved Creator's Garage panel on the nine-screen concept board. Preserve the same face likeness, proportions, A11 identity, approved palette, and pose distinctions; record each source and crop. Never fabricate missing visual details.
- If any approved source is unavailable, keep that mode in an explicit pending-art state; never substitute an unrelated portrait or invent missing character details.
- Bundle fonts locally; no runtime dependency on remote font downloads. Verify license and package availability before adding font files/packages.
- Support 320px minimum width, safe areas, portrait/landscape, and prefers-reduced-motion.

## Reference Sheet: Approved Identity Contract
- Approximate height 145 cm; stylized proportion 7.5 heads.
- Face: Adham's real smiling facial likeness; short black curly hair.
- Exact approved identity palette: Main Outfit `#1A2A44`; Purple `#BA29E2`; Cyan `#B0F9FF`; Warm Gold `#FFC66B`; Skin `#F7C9A9`; Metallic `#ADB4BB`; Hair `#1B181B`; Shoes `#FFFFFF`.
- Sneakers white `#FFFFFF` with navy and neon sole accents.
- Mandatory luminous `A11` badge on the left chest and on the technical backpack.
- Half-finger tactical gloves and illuminated smartwatch.
- Explorer: full outfit, backpack and exploration gloves (reference poses 1 and 2).
- Inventor: technical work gloves, no heavy backpack, touch-control display; use the Creator's Garage reference pose.
- Champion: victory/celebration pose and joyful expression; use the Victory animation and Birthday Finale references.
- Keep the supplied sheet as an immutable documentation source. Derived crops/renders are separate production assets with provenance recorded.

---

### Task 1: Visual tokens and typography
**Files:** create `src/styles/visual-identity.css`; modify `src/styles.css`; modify package/font assets only after license verification.
- [x] Add tests/static assertions for token names and exact values.
- [x] Implement interface foundation Deep Navy #090B18, Obsidian #10172B, Ink #070B14 plus exact identity palette #1A2A44, #BA29E2, #B0F9FF, #FFC66B, #F7C9A9, #ADB4BB, #1B181B, #FFFFFF.
- [x] Set local-first Lalezar display-heading and Cairo UI/body font stacks; no remote-only imports.
- [ ] Bundle licensed local font files after source/license verification (not available in the current asset set).
- [x] Import tokens globally.
- [x] Run typecheck and tests.

### Task 2: Adham hero states and companion robot
**Files:** create `src/app/AdhamHeroCanvas.tsx`, `src/app/adham-hero.css`, `src/app/CompanionRobot.tsx`, `src/app/companion-robot.css`; component tests.
- [x] Test Explorer/Inventor/Champion mode selection, fallback behavior, accessible description, and stable asset URLs.
- [x] Confirm canonical master sheet exists at `docs/DESIGN/Character_reference_sheet_for_boy_c2ee7969_2K.jpg` (SHA `092aa749a2296de081580d62747b7b643c3f0301`); preserve it unchanged.
- [x] Produce separate Explorer and Champion crops from the master sheet, plus the Inventor crop from the Creator's Garage concept board. Record each source and transformation in `public/assets/CHARACTER-ART-PROVENANCE.md`.
- [x] Keep a safe, non-distorting pending-art fallback in the component and switch to approved assets only when available; never represent the old portrait as one of the three approved costumes.
- [x] Implement robot as inline SVG/CSS with reduced-motion support and optional speech bubble.
- [x] Run component tests and typecheck.

### Task 3: Main Lab Hub composition
**Files:** create `src/app/MainLabHub.tsx`, `src/app/main-lab-hub.css`, component tests.
- [x] Export/reuse the existing HomeScreen props contract without changing behavior.
- [x] Test Secret Missions -> `onPortals`, Garage -> `onGarage`, Color Forge -> `onStudio`; destinations without a valid callback remain visibly unavailable/non-interactive.
- [x] Test sound/fullscreen states, checkpoint CTA, accessibility, and chapter selection.
- [x] Implement layered lab, hero platform, companion robot, four destination capsules, dock, achievement snapshot, and family signature.
- [x] Add portrait/landscape, safe-area, 320px, keyboard focus, and reduced-motion behavior.
- [x] Run component tests, typecheck, and production build.

### Task 4: Safe route migration
**Files:** modify `src/app/App.tsx`; only adjust HomeScreen for type export/compatibility.
- [x] Switch to MainLabHub only after Tasks 1–3 pass.
- [x] Verify start/resume callback selection, sound/fullscreen controls, garage/studio/chapter callback routing, and achievement snapshot listeners.
- [x] Run full tests, typecheck, and production build.

### Task 5: QA and review
- [x] Capture and inspect the 390×844 portrait view in local Chromium; 844×390 landscape and 320px narrow-view checks remain pending.
- [ ] Run additional QA for 320px narrow viewport, 844×390 landscape, reduced-motion, keyboard focus, and failed-image onError behavior; component pending-art fallback and 390×844 portrait layout are covered.
- [x] Document Android-device validation as pending; no real Android browser test was performed in this pass.
- [x] Record the three derived assets and their source/crop provenance in `public/assets/CHARACTER-ART-PROVENANCE.md`.
- [x] Leave branch unmerged and do not deploy. No PR was created; remaining mobile/Android QA is still a quality-gate item.

- Asset verification (2026-12-19): the master character sheet and nine-screen concept board were fetched and visually inspected directly from this GitHub branch. Master source: `docs/DESIGN/Character_reference_sheet_for_boy_c2ee7969_2K.jpg` (blob SHA `092aa749a2296de081580d62747b7b643c3f0301`). Concept board: `docs/DESIGN/Gallery_20261213_1797172375.jpg` (blob SHA `499050e30637a39973e41473d7cd23c73425cfbd`). The previous binary-transfer blocker is resolved for these two assets. Keep them distinct and immutable.
- P0 execution update (2026-12-19): tokens are globally imported; exact palette assertions pass. Lalezar/Cairo-first stacks are defined, but no licensed local font files were found or bundled. Explorer and Champion crops are from the master sheet; Inventor is from the Creator's Garage concept-board panel. All three crops and provenance are present under `public/assets/`. `MainLabHub` is wired into `App.tsx`; callback routing, checkpoint selection, chapter callback helper, sound/fullscreen controls, and unavailable destinations are tested. Latest local verification: 79 tests across 13 files, TypeScript typecheck, and production build pass. Local Chromium portrait review was captured at 390×844; real Android and landscape/320px checks remain pending. `npm ci` reported 4 dependency vulnerabilities; no automated dependency fixes were applied. Build still warns that the Phaser chunk is approximately 1.48 MB (340 kB gzip).

## Execution Notes
- The approved master character sheet and nine-screen concept board were available in the local feature-branch checkout and visually inspected. Both source boards remain unchanged.
- Local branch HEAD `553b1d3` (`feat(p0): add visual identity and main lab hub`, authored by the project owner at 2026-12-19 16:03 +02:00) was found on the local branch at inspection time; it is one commit ahead of `origin/feat/visual-identity-hub`. This pass did not create that commit, push, open a PR, merge, or deploy; the follow-up fixes in this working tree remain uncommitted.
- The existing local checkout is on `feat/visual-identity-hub`; the `main` branch was not modified. Pre-existing untracked `.buildkite/` and `setup-infrastructure-v1.4.2.ps1` were left untouched.
- No changes to Phaser scene mechanics were made as part of this P0 package.