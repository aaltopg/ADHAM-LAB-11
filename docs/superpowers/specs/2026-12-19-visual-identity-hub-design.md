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
- Canonical archival destination: `docs/DESIGN/master-character-reference-sheet.png`. The exact original file must be copied unchanged when made available in the active execution context.
- No CompanionRobot component currently exists on the Phase 4 base branch.

## Approved Master Character Identity Contract
- Approximate height: 145 cm; stylized body proportion: 7.5 heads.
- Face: preserve Adham's actual smiling likeness; short black curly hair.
- Skin `#F7C9A9`; hair `#1B181B`; jacket/trousers `#1A2A44`.
- Neon Purple `#BA29E2`, Cyan `#B0F9FF`; metallic `#ADB4BB`.
- White sneakers `#FFFFFF` with navy and neon sole accents.
- Required luminous `A11` badge on left chest and technical backpack.
- Half-finger tactical gloves and illuminated smartwatch.
- Explorer: full outfit, backpack, exploration gloves; use reference poses 1 and 2.
- Inventor: technical work gloves, no heavy backpack, touch-control display; use Creator's Garage reference.
- Champion: victory pose and joyful expression; use Victory animation and Birthday Finale references.
- Preserve the source sheet unchanged. Every derivative must be a separate asset with documented source and transformations.

## Asset availability rule
The owner confirms approval, but the original image file was not available in the active repository inspection or connected Dropbox search at the time this spec was updated. Do not fabricate or approximate character-specific details. Implement component contracts and layout using an explicit pending-art state until the exact file is attached or placed at the canonical path. The old portrait may be a neutral temporary fallback only; it is not approved master art and must not be presented as any costume state.

## Visual system
- Palette: Deep Navy #090B18; Obsidian #10172B; Neon Cyan #00D7E8; Glow Sky #B0F9FF; Neon Purple #BA29E2; Ultra Violet #8B4FE3; Warm Gold #FFC66B; Sand Gold #D9A66B; Ink Outline #070B14.
- Typography: Lalezar for display headings; Cairo 400/600/700/900 for UI and body. Fonts must be bundled locally with verified licensing.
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
