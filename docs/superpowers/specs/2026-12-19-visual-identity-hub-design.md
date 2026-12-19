# ADHAM LAB — Visual Identity & Main Hub Design

## Intent
Establish one coherent Modern 2.5D Comic visual language and replace the current home composition with a responsive, cinematic Main Lab Hub while preserving game navigation, save state, accessibility, and browser-first delivery.

## Goals
- Centralize the approved palette, typography, outlines, glow, panels, and tactile button behavior.
- Establish three Adham hero presentation states — Explorer, Inventor, Champion — derived from the project's approved Master Character Reference Sheet.
- Build a layered Main Lab Hub with companion robot, four primary destinations, chapter access, station dock, and family signature.
- Keep the layout usable at 390×844 portrait and 844×390 landscape, with safe areas and reduced-motion support.
- Preserve all existing HomeScreen callbacks and progress/achievement behavior during migration.

## Non-goals
- Rebuild Phaser scenes or mini-games in this P0 package.
- Add account/cloud services, paid assets, APK delivery, or new game mechanics.
- Claim true 3D rendering: target is layered 2.5D/Cel-Shaded presentation in the browser.

## Current project findings
- Stack: React 18, TypeScript 5.7, Vite 6, Phaser 3.90; no UI framework.
- Current home: `src/app/HomeScreen.tsx`; owns chapter dialog state, achievement snapshot, callbacks.
- Global styles: `src/styles.css`; imported by `src/main.tsx`.
- Existing `public/assets/adham-home-portrait.png` is an older manually isolated image with blue edge artifacts. It is not the canonical identity reference and must not be used to derive new costumes.
- The project owner confirms the final approved sheet titled “ADHAM LAB 11 — MASTER CHARACTER REFERENCE SHEET — ENGINEERED WITH LOVE BY DAD. ❤️”.
- Canonical immutable source: `docs/DESIGN/Character_reference_sheet_for_boy_c2ee7969_2K.jpg` (Git blob SHA `092aa749a2296de081580d62747b7b643c3f0301`). The file is already present on `feat/visual-identity-hub`; do not rename, convert, overwrite, or recreate it.
- No CompanionRobot component currently exists on the Phase 4 base branch.

## Approved Master Character Identity Contract
- Approximate height: 145 cm; stylized body proportion: 7.5 heads.
- Face: preserve Adham's actual smiling likeness; short black curly hair.
- Approved identity palette from the reference sheet: Main Outfit `#1A2A44`; Purple `#BA29E2`; Cyan `#B0F9FF`; Warm Gold `#FFC66B`; Skin `#F7C9A9`; Metallic `#ADB4BB`; hair `#1B181B`; shoes `#FFFFFF`.
- White sneakers `#FFFFFF` with navy and neon sole accents.
- Required luminous `A11` badge on left chest and technical backpack.
- Half-finger tactical gloves and illuminated smartwatch.
- Explorer: full outfit, backpack, exploration gloves; use reference poses 1 and 2.
- Inventor: technical work gloves, no heavy backpack, touch-control display; use Creator's Garage reference.
- Champion: victory pose and joyful expression; use Victory animation and Birthday Finale references.
- Preserve the source sheet unchanged. Every derivative must be a separate asset with documented source and transformations.

## Asset availability and provenance
The approved original reference sheet is available at `docs/DESIGN/Character_reference_sheet_for_boy_c2ee7969_2K.jpg` (blob SHA `092aa749a2296de081580d62747b7b643c3f0301`). The approved nine-screen concept board is a separate source at `docs/DESIGN/Gallery_20261213_1797172375.jpg` (blob SHA `499050e30637a39973e41473d7cd23c73425cfbd`). Do not conflate the two files. Keep both originals immutable. Character-specific derivatives, crops, and UI components have not yet been produced; derive them from the reference sheet and record provenance. The old portrait may be a neutral temporary fallback only; it is not approved master art and must not be presented as any costume state.

## Visual system
- Interface foundation: Deep Navy #090B18; Obsidian #10172B; Ink Outline #070B14. Approved character palette: Main Outfit #1A2A44; Purple #BA29E2; Cyan #B0F9FF; Warm Gold #FFC66B; Skin #F7C9A9; Metallic #ADB4BB; Hair #1B181B; Shoes #FFFFFF.
- Typography: Lalezar for display headings; Cairo 400/600/700/900 for UI and body. CSS font-family stacks may reference these families; bundle actual font files locally only after license/source verification, with no remote runtime dependency.
- Components: comic-panel glass cards, ink outlines, restrained inner glow, tactile pressed states, visible focus rings, reduced-motion fallbacks.

## Main Hub structure
- Background: lab dome, holographic monitors, subtle space window and depth grid using CSS/SVG layers.
- Midground: centered Adham hero on energy platform; floating companion robot.
- Foreground: Secret Missions, Visual Vault, Logic Core, Color Forge. Route only through existing callbacks; no unrelated callback mapping.
- Dock: Lab, Garage, Achievements, Birthday 11. Items without existing destinations must be non-interactive/coming later.
- Signature: ENGINEERED WITH LOVE BY DAD. ❤️.

## Integration contract
Keep current HomeScreen props contract: checkpoint state, sound/fullscreen state and handlers, start/resume/portals, garage/studio, chapter selection. Preserve local achievement snapshot behavior and chapter dialog focus/close semantics.

## Validation
- Tests for all three modes, asset fallback, destination callback mapping, accessible labels, and reduced-motion behavior.
- TypeScript typecheck, full Vitest suite, Vite production build.
- Visual review at 390×844 portrait and 844×390 landscape, plus 320px narrow viewport.
- Do not claim Android-device validation until a real device/browser run is performed.
