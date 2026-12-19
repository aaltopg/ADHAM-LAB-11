# Visual Identity & Main Hub Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver a coherent 2.5D comic visual system, reusable Adham hero and companion robot components, and a responsive Main Lab Hub without regressing existing game navigation or saves.

**Architecture:** Build a parallel `MainLabHub` that preserves the existing `HomeScreen` props contract. Add design tokens and isolated components first, test the hub behavior, then switch the App import after validation.

**Tech Stack:** React 18, TypeScript 5.7, Vite 6, CSS, Vitest, existing localStorage/IndexedDB integration.

**Spec:** `docs/superpowers/specs/2026-12-19-visual-identity-hub-design.md`

## Global Constraints
- Work only on `feat/visual-identity-hub`, based on `feat/phase-4-game-systems`.
- Do not modify `main`, merge, or deploy.
- Preserve the existing HomeScreen callback contract and save behavior.
- Do not fabricate new Adham likeness/costume art; use the existing portrait until an approved character sheet is supplied.
- Bundle fonts locally; no runtime dependency on remote font downloads.
- Support 320px minimum width, safe areas, portrait/landscape, and prefers-reduced-motion.

## Review Focus
- Existing portrait missing or fails to load: fallback remains legible and layout stable.
- 320px narrow viewport: destination capsules and dock do not overflow.
- 844×390 landscape: primary CTA, Adham, and destinations remain visible without vertical scrolling.
- Reduced-motion enabled: floating robot and ambient effects become static.
- Keyboard-only navigation: dialogs and controls retain focus visibility and sensible focus restoration.

---

### Task 1: Visual tokens and typography

**Files:**
- Create: `src/styles/visual-identity.css`
- Modify: `src/styles.css`
- Modify: `package.json` (local font packages only if package availability and licensing are verified)

**Interfaces:**
- Produces CSS custom properties for the approved palette, typography, outline, shadows, and motion durations.

- [ ] Add tests or static assertions for required token names and exact hex values.
- [ ] Implement token stylesheet with Deep Navy #090B18, Obsidian #10172B, Cyan #00D7E8, Glow Sky #B0F9FF, Purple #BA29E2, Violet #8B4FE3, Gold #FFC66B, Sand #D9A66B, Ink #070B14.
- [ ] Set Cairo as the body/UI family and Lalezar as the display family after locally bundling licensed font files; do not add remote-only @import.
- [ ] Import the stylesheet from the existing global stylesheet.
- [ ] Run `npm run typecheck` and `npm test`.

### Task 2: Reusable Adham hero and companion robot

**Files:**
- Create: `src/app/AdhamHeroCanvas.tsx`
- Create: `src/app/adham-hero.css`
- Create: `src/app/CompanionRobot.tsx`
- Create: `src/app/companion-robot.css`
- Test: `src/app/AdhamHeroCanvas.test.tsx` (or project-standard component test location)

**Interfaces:**
- `AdhamHeroCanvas({ mode?: "explorer" | "inventor" | "champion", className?: string })`
- `CompanionRobot({ mood?: "idle" | "happy" | "thinking", message?: string, compact?: boolean })`

- [ ] Test all three modes, image fallback, accessible image description, and stable asset URL.
- [ ] Implement contain-based framing from `/assets/adham-home-portrait.png`; no face crop or image distortion.
- [ ] Implement mode-specific non-face overlays/labels only; costume-specific art is out of scope until a master sheet is approved.
- [ ] Implement companion robot as inline SVG/CSS with reduced-motion support and optional speech bubble.
- [ ] Run component tests and typecheck.

### Task 3: Main Lab Hub composition

**Files:**
- Create: `src/app/MainLabHub.tsx`
- Create: `src/app/main-lab-hub.css`
- Test: `src/app/MainLabHub.test.tsx`

**Interfaces:**
- Reuse the existing `HomeScreen` Props type contract (export it as `HomeScreenProps` without changing behavior).
- Main hub receives the same props as the existing home screen.

- [ ] Test that Secret Missions calls `onPortals`, Garage calls `onGarage`, Color Forge calls `onStudio`, and all other controls either map to an existing valid destination or are explicitly non-interactive.
- [ ] Test sound/fullscreen pressed states, checkpoint CTA behavior, and accessible labels.
- [ ] Implement three depth layers, four destination capsules, dock, achievements snapshot, and family signature.
- [ ] Ensure no dead links or callbacks wired to unrelated screens.
- [ ] Add portrait/landscape and reduced-motion CSS.
- [ ] Run component tests, full typecheck, and production build.

### Task 4: Safe route migration and quality gate

**Files:**
- Modify: `src/app/App.tsx`
- Modify: `src/app/HomeScreen.tsx` only if extracting/exporting its props type or preserving compatibility.
- Test: existing home/app tests plus new MainLabHub tests.

- [ ] Switch the App import to MainLabHub only after Tasks 1–3 pass.
- [ ] Verify checkpoint resume/new adventure, sound, fullscreen, garage, studio, chapter dialog, and achievement snapshot behavior.
- [ ] Run `npm test`, `npm run typecheck`, and `npm run build`.
- [ ] Capture/inspect screenshots at 390×844 and 844×390; document any device-only validation as pending.
- [ ] Leave branch unmerged and create a Draft PR only after the quality gate passes.

## Execution Notes
- The exact Adham master character sheet is not present in the inspected branch. Preserve the existing portrait; request/attach approved reference art before creating distinct outfit/pose assets.
- No changes to Phaser scene mechanics are part of this P0 package.
