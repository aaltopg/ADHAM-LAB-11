# ADHAM LAB — Visual Identity & Main Hub Design

## Intent
Establish one coherent Modern 2.5D Comic visual language and replace the current home composition with a responsive, cinematic Main Lab Hub while preserving the existing game navigation, save state, accessibility, and browser-first delivery.

## Goals
- Centralize the approved palette, typography, outlines, glow, panels, and tactile button behavior.
- Establish a single Adham hero component with stable framing and named presentation modes: explorer, inventor, champion.
- Build a layered Main Lab Hub with a companion robot, four primary destinations, chapter access, a station dock, and the required family signature.
- Keep the layout usable at 390×844 portrait and 844×390 landscape, including safe areas and reduced-motion preferences.
- Preserve all existing HomeScreen callbacks and progress/achievement behavior during migration.

## Non-goals
- Rebuild Phaser scenes or mini-games in this P0 package.
- Add account/cloud services, paid assets, APK delivery, or new game mechanics.
- Claim true 3D rendering: the visual target is layered 2.5D/Cel-Shaded presentation in the browser.

## Anti-goals
- No inconsistent mix of unrelated 2D/3D Adham portraits.
- No face distortion, arbitrary crop offsets, or fabricated personal milestones.
- No inaccessible hover-only controls, autoplay audio, or motion that ignores reduced-motion settings.
- No replacement of the production home route until the new hub passes checks.

## Current project findings
- Stack is React 18, TypeScript 5.7, Vite 6, Phaser 3.90; no UI framework is installed.
- The current home is `src/app/HomeScreen.tsx`; it owns chapter dialog state, achievement snapshot, and callbacks.
- Global design tokens and shell rules live in `src/styles.css`; imported by `src/main.tsx`.
- `public/assets/adham-home-portrait.png` exists and is the current portrait source.
- No `CompanionRobot.tsx` exists on the Phase 4 branch; the robot should be implemented as a new isolated component.
- Current branch baseline is `feat/phase-4-game-systems`; implementation branch is `feat/visual-identity-hub`.

## Approaches considered
1. Replace HomeScreen in one pass — fastest, but couples visual redesign to navigation and save behavior and makes regressions harder to isolate.
2. Build a parallel MainLabHub that preserves HomeScreen's public props and existing callbacks, then switch the import after component-level and responsive checks — recommended; safest migration and easy rollback.
3. Keep HomeScreen and layer a large CSS skin over it — minimal code movement, but the current structure is not designed for the requested four-station hub and would preserve layout constraints.

## Chosen approach
Use approach 2. Build the visual system and hero/robot components independently, implement MainLabHub against the existing HomeScreen props contract, then switch App.tsx to the new component only after tests and typecheck pass. Keep a compatibility path until the new hub is validated.

## Visual system
- Palette: Deep Navy #090B18; Obsidian #10172B; Neon Cyan #00D7E8; Glow Sky #B0F9FF; Neon Purple #BA29E2; Ultra Violet #8B4FE3; Warm Gold #FFC66B; Sand Gold #D9A66B; Ink Outline #070B14.
- Typography: Lalezar for display headings; Cairo 400/600/700/900 for UI and body. Fonts must be bundled locally (not runtime-only remote imports) to preserve offline behavior.
- Components: comic-panel glass cards, ink outlines, restrained inner glow, tactile pressed states, visible focus rings, reduced-motion fallbacks.

## Adham hero asset constraint
The existing `adham-home-portrait.png` is the only confirmed Adham portrait asset in the inspected branch. Do not invent a new likeness or claim a newly approved master character sheet. The first implementation will preserve the existing source image and provide stable contain-based framing plus Explorer/Inventor/Champion presentation variants (role labels, pose framing, and non-face overlays only). Costume/pose-specific replacement artwork is a follow-up requiring an approved Adham character reference sheet.

## Main Hub structure
- Background: lab dome, holographic monitors, subtle space window and depth grid using CSS/SVG layers.
- Midground: centered Adham hero on an energy platform; floating companion robot.
- Foreground: four destination capsules: Secret Missions, Visual Vault, Logic Core, Color Forge. Secret Missions routes through existing chapter/portal callback; the other three map only to existing callbacks or safe existing views—no dead buttons.
- Dock: Lab, Garage, Achievements, Birthday 11. Items without an existing destination must be presented as non-interactive/coming later rather than wired to unrelated actions.
- Signature: ENGINEERED WITH LOVE BY DAD. ❤️.

## Integration contract
Keep the current HomeScreen props contract: checkpoint state, sound/fullscreen state and handlers, start/resume/portals, garage/studio, and chapter selection. Preserve local achievement snapshot behavior and chapter dialog focus/close semantics.

## Validation
- Unit/component tests for mode rendering, destination callback mapping, accessible labels, and reduced-motion classes.
- TypeScript typecheck, full Vitest suite, and Vite production build.
- Manual visual review at 390×844 portrait and 844×390 landscape; verify no clipped hero, dock, or primary action.
- Do not claim Android-device validation until a real device/browser run is performed.
