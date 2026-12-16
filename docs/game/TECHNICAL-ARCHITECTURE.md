# Technical Architecture — Prototype v0.1

- React 18: application shell and touch HUD.
- Phaser 3.90: single scene, Arcade Physics, collectibles, collision, and exit gate.
- Capacitor 7: Android packaging target (`com.adhamlab.eleven`).
- IndexedDB via `idb`: local progress persistence.
- Vite 6 + TypeScript 5.7: development/build pipeline.

The game scene is mounted once by the React shell and destroyed on unmount. The shell communicates with the scene through narrow touch-control methods and scene events (`score`, `complete`). No remote service is required for the prototype.

## Known limitations
- Art is procedural placeholder geometry, not final production art.
- No sound, save-slot system, localization, pause menu, or Android APK has been validated yet.
- Dependency versions are declared, but no lockfile is included because package resolution/install has not been run in this environment.
