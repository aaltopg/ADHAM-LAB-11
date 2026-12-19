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
- **Canonical character source:** `docs/DESIGN/master-character-reference-sheet.png` is the approved final Master Character Reference Sheet described by the project owner. The exact source image must be placed there unchanged when supplied as a file in this execution context.
- Do not use `adham-home-portrait.png` as the master identity source. It may remain a temporary layout fallback only, clearly separated from the approved character art.
- Derive Explorer, Inventor, and Champion assets from the canonical sheet, preserving face likeness, proportions, approved clothing palette, A11 badges, backpack/gloves/watch details, and pose distinctions. Never fabricate missing visual details.
- If the canonical image file is not available, implement the component interfaces and layout safely, but keep the three master-art outputs explicitly pending; do not claim they were extracted/generated.
- Bundle fonts locally; no runtime dependency on remote font downloads. Verify license and package availability before adding font files/packages.
- Support 320px minimum width, safe areas, portrait/landscape, and prefers-reduced-motion.

## Reference Sheet: Approved Identity Contract
- Approximate height 145 cm; stylized proportion 7.5 heads.
- Face: Adham's real smiling facial likeness; short black curly hair.
- Skin `#F7C9A9`; hair `#1B181B`; primary jacket/trousers Deep Navy `#1A2A44`.
- Neon accents Purple `#BA29E2`, Cyan `#B0F9FF`; metallic details `#ADB4BB`.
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
- [ ] Add tests/static assertions for token names and exact values.
- [ ] Implement Deep Navy #090B18, Obsidian #10172B, Cyan #00D7E8, Glow Sky #B0F9FF, Purple #BA29E2, Violet #8B4FE3, Gold #FFC66B, Sand #D9A66B, Ink #070B14.
- [ ] Bundle licensed Cairo and Lalezar font files locally; no remote-only imports.
- [ ] Import tokens globally.
- [ ] Run typecheck and tests.

### Task 2: Adham hero states and companion robot
**Files:** create `src/app/AdhamHeroCanvas.tsx`, `src/app/adham-hero.css`, `src/app/CompanionRobot.tsx`, `src/app/companion-robot.css`; component tests.
- [ ] Test Explorer/Inventor/Champion mode selection, fallback behavior, accessible description, and stable asset URLs.
- [ ] Add the canonical master sheet at `docs/DESIGN/master-character-reference-sheet.png` when available; do not create a substitute sheet.
- [ ] Produce separate Explorer, Inventor, Champion image assets directly from the sheet, preserving all identity contract details. Record source and transformations.
- [ ] Until the file is available, implement a safe, non-distorting visual component with an explicit pending-art state; the old portrait may be used only as a temporary neutral fallback and must not be represented as any of the three approved costumes.
- [ ] Implement robot as inline SVG/CSS with reduced-motion support and optional speech bubble.
- [ ] Run component tests and typecheck.

### Task 3: Main Lab Hub composition
**Files:** create `src/app/MainLabHub.tsx`, `src/app/main-lab-hub.css`, component tests.
- [ ] Export/reuse the existing HomeScreen props contract without changing behavior.
- [ ] Test Secret Missions -> `onPortals`, Garage -> `onGarage`, Color Forge -> `onStudio`; destinations without a valid callback remain visibly unavailable/non-interactive.
- [ ] Test sound/fullscreen states, checkpoint CTA, accessibility, and chapter selection.
- [ ] Implement layered lab, hero platform, companion robot, four destination capsules, dock, achievement snapshot, and family signature.
- [ ] Add portrait/landscape, safe-area, 320px, keyboard focus, and reduced-motion behavior.
- [ ] Run component tests, typecheck, and production build.

### Task 4: Safe route migration
**Files:** modify `src/app/App.tsx`; only adjust HomeScreen for type export/compatibility.
- [ ] Switch to MainLabHub only after Tasks 1–3 pass.
- [ ] Verify resume/new adventure, sound, fullscreen, garage, studio, chapter dialog, and achievement snapshot.
- [ ] Run full tests, typecheck, and production build.

### Task 5: QA and review
- [ ] Capture/inspect 390×844 portrait and 844×390 landscape views.
- [ ] Verify 320px narrow viewport, reduced-motion, keyboard focus, missing image fallback, and no clipped hero/dock/CTA.
- [ ] Document Android-device validation as pending unless tested on a real Android browser.
- [ ] Record asset provenance and any art items still pending.
- [ ] Leave branch unmerged and do not deploy. Create a Draft PR only after the quality gate passes.

- Dropbox source discovery (2026-12-19): the approved visual assets are present under `/ADHAM LAB 11 — PRODUCTION HUB/03 — VISUAL ASSETS/`. Candidate master/reference files include `A AltopG - Character_reference_sheet_for_boy_c2ee7969_2K.jpg` and `A AltopG - Adham Lab 11_ Young Explorer Reference Sheet.png`; do not assume these are interchangeable. Two Gallery source files were found: `A AltopG - Gallery_1797512094919.jpg` and `A AltopG - Gallery_28.jpg`. Project owner confirms the concept board is the nine-screen board and the master reference sheet is the intended Adham identity source. The Dropbox connector can preview and generate temporary download links, but the current GitHub connector only writes UTF-8/base64 blobs and no binary-transfer bridge is available in this execution environment; archival into `docs/DESIGN/` remains pending a verified binary transfer. Do not substitute the older portrait.
- Task 1 progress: `src/styles/visual-identity.css` created and imported from `src/main.tsx` (commits `7e5474d`, `3f99acd`). Local font files were not found in Dropbox; typography currently defines Lalezar/Cairo-first font stacks with system fallbacks, so licensed local font bundling remains pending. No local typecheck/test/build was run in this session.

## Execution Notes
- The project owner confirms the Master Character Reference Sheet is approved and final. The file itself was not returned by the connected Dropbox search or available as a current-session attachment at execution start. This is an asset-availability blocker only for the exact character-sheet archival and derived art generation, not for the UI architecture.
- No changes to Phaser scene mechanics are part of this P0 package.
