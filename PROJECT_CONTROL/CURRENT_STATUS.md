# ADHAM LAB 11 — Current Status
Last verified: 2026-12-17

## Overall status
Existing technical foundation and visual assets are present. The complete game is NOT finished. Current release target remains a browser-based Android-compatible web game.

## GitHub
- Repository: `aaltopg/ADHAM-LAB-11` (private)
- Default branch: `main`
- Latest inspected main README: title only; not yet a project handover guide.
- Open, unmerged PRs:
  - #1 `Chore/GitHub actions powershell validation` — infrastructure/validation work; review before any merge.
  - #2 `docs: add source acquisition and license inventory`.
  - #3 `fix: preserve the exact legacy README in v1.4.3` — stacked on PR #1 branch; review only, do not execute its PowerShell script.
  - #4 `feat: establish playable ADHAM LAB 11 game prototype` — prototype foundation; draft PR.
- Open Issue #5: parallel production control tower covering character/animation, world art, UI/UX, engineering/integration, QA/release.
- No PROJECT_CONTROL files existed on main during initial inspection. This handover set is being added on branch `chore/project-control-handover`.

## Dropbox
Hub: `ADHAM LAB 11 — PRODUCTION HUB`
- `03 — VISUAL ASSETS`: populated with character reference/turnaround and animation-related visual files.
- `04 — MINI GAMES`: inspected and empty.
- `05 — AUDIO & STORY`: inspected and empty.
- Other production folders were not fully audited in this status pass.

## Completed / available (verified existence, not final acceptance)
- GitHub repository and production Dropbox hub exist.
- Character visual references and sprite/animation-related files are present in Dropbox.
- A prototype implementation is described in PR #4, but its runtime, tests, and build must be independently verified.
- Parallel workstream plan exists in Issue #5.

## In progress / pending verification
- PR #4 review, CI results, and Android touch/persistence validation.
- Asset inventory: dimensions, transparency, frame alignment, character consistency, licensing/provenance.
- Stable asset contracts for animation, level art, UI, and integration.
- Story, branching dialogue, mini-game designs, and audio deliverables.
- Browser and Android QA; offline behavior and performance.
- Deployment of the final web build.

## Important gaps
- No complete game/release candidate has been verified.
- Mini-games and audio/story folders inspected were empty.
- No verified final hosting URL.
- No completed Android device test evidence.
- No verified offline acceptance test.

## Safety gates
- Do not merge PRs or push changes to main without explicit Product Owner approval.
- Do not execute setup scripts or spend money without explicit approval.
- Use feature branches and pull requests for changes.
