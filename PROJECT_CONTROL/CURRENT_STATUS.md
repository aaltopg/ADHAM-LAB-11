# ADHAM LAB 11 — Current Status
Last verified: 2026-12-17

## Overall status
An unmerged technical prototype exists on PR #4. The complete game is NOT finished. Current release target remains a browser-based Android-compatible web game.

## GitHub
- Repository: `aaltopg/ADHAM-LAB-11` (private); default branch `main` at `4e202c4`.
- The five `PROJECT_CONTROL/` documents are already on `main` via merged PR #6. The current README contains only the project title; the main tree has no game application source.
- Open PRs: #1 PowerShell validation (validation checks pass; Kilo Code Review fails); #2 source/license inventory (Gitar passes; Kilo Code Review fails); #3 legacy README preservation stacked on #1 (PowerShell validation and CodeRabbit pass; Kilo Code Review fails); #4 game prototype (open, draft, unmerged).
- PR #4 head `97abcc3` is open, draft, and unmerged. Both GitHub Actions runs triggered by the latest push/PR update passed: [run #50112720935](https://github.com/aaltopg/ADHAM-LAB-11/actions/runs/50112720935) and [run #50112705032](https://github.com/aaltopg/ADHAM-LAB-11/actions/runs/50112705032).
- PR #7 (takeover documentation) remains open; CodeRabbit and Gitar pass, while Kilo Code Review fails. No PR has been merged and `main` remains unchanged.
- Open Issue #5: parallel production control tower for character/animation, world art, UI/UX, engineering/integration, and QA/release.
- PR #6, which introduced the project-control documents, is merged. Do not merge any remaining PR without explicit Product Owner approval.

## Dropbox
Hub: `ADHAM LAB 11 — PRODUCTION HUB`
- The Dropbox connector is enabled and authenticated, but listing the connected root returned no entries and filename search for `ADHAM` returned no files.
- The named hub and its subfolders/assets are not visible or verified in this account context. Earlier notes claiming specific folder contents are not current evidence; repeat the inventory after the hub is shared/mounted.
- A character-reference sheet was attached in the takeover conversation, but no durable Dropbox/GitHub location or provenance was verified.

## Completed / available (verified existence, not final acceptance)
- GitHub repository, project-control files on `main`, Issue #5, and PRs #1–#4 exist.
- PR #4 contains a React/Vite/TypeScript shell, Phaser placeholder shard level, touch/keyboard controls, IndexedDB progress record, generic branching-story engine, tests, and CI workflow.
- At PR #4 head `97abcc3`, `package-lock.json` is committed and CI uses `npm ci`. In an isolated worktree, clean install, typecheck, all 6 unit tests, and production build passed; Vite still warns about a ~1.64 MB minified JS chunk.
- Parallel workstream plan exists in Issue #5.

## In progress / pending verification
- PR #4 product/technical acceptance; browser gameplay smoke test and IndexedDB load/save verification.
- Android browser touch validation and performance check.
- Asset inventory: dimensions, transparency, frame alignment, character consistency, licensing/provenance, after Dropbox access is restored.
- Stable asset contracts for animation, level art, UI, and integration.
- Story, branching dialogue, mini-game designs, and audio deliverables.
- Browser and Android QA; offline behavior, save integrity, and performance.
- Deployment of the final web build.

## Important gaps
- No complete game/release candidate has been verified.
- The prototype branch is unmerged; no final visual assets, authored narrative, mini-game, or audio deliverables are verified.
- Connected Dropbox root/search showed no project hub or files.
- No verified final hosting URL.
- No completed Android device test evidence.
- No verified offline acceptance test.
- The production build still reports a ~1.64 MB minified JavaScript chunk; lockfile and deterministic dependency installation are now in place on PR #4.

See [TAKEOVER_REPORT_2026-12-17.md](TAKEOVER_REPORT_2026-12-17.md) for the evidence-based handover summary and recommended sequence.

## Safety gates
- Do not merge PRs or push changes to main without explicit Product Owner approval.
- Do not execute setup scripts or spend money without explicit approval.
- Use feature branches and pull requests for changes.
