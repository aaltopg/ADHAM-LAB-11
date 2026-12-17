# ADHAM LAB 11 — Task Board
Last verified: 2026-12-17

Statuses: `DONE-VERIFIED`, `IN PROGRESS`, `BLOCKED`, `NOT STARTED`, `NEEDS REVIEW`.
A task is DONE-VERIFIED only when evidence is linked.

| ID | Workstream | Task | Status | Evidence / dependency |
|---|---|---|---|---|
| GOV-01 | Governance | Establish durable project control documents | DONE-VERIFIED | Merged PR #6; current `main` commit `4e202c4` |
| GOV-02 | Governance | Reconcile handover notes with current repo, CI, tests, and Dropbox evidence | IN PROGRESS | This branch's takeover report/status update; Dropbox hub still inaccessible |
| ENG-01 | Engineering | Review PR #4 prototype and inspect actual diff/CI | NEEDS REVIEW | PR #4 head `97abcc3`; both latest CI runs pass; product/browser acceptance remains; do not merge without approval |
| ENG-02 | Engineering | Verify install, typecheck, tests, production build | DONE-VERIFIED | Isolated worktree at `97abcc3`: `npm ci`, typecheck, 6 tests, build pass; [CI #50112720935](https://github.com/aaltopg/ADHAM-LAB-11/actions/runs/50112720935) and [CI #50112705032](https://github.com/aaltopg/ADHAM-LAB-11/actions/runs/50112705032) pass |
| ENG-03 | Engineering | Validate touch controls and IndexedDB persistence on Android/browser | BLOCKED | No browser gameplay or Android device validation evidence; device validation requires a suitable device |
| ENG-04 | Engineering | Pin dependency resolution and assess prototype bundle size | DONE-VERIFIED | PR #4 commit `97abcc3` adds `package-lock.json` and `npm ci`; build assessment confirms the ~1.64 MB minified chunk warning remains |
| ART-01 | Character | Audit existing character references and animation assets | BLOCKED | Connected Dropbox root listing/search returned no project files; need hub shared/mounted |
| ART-02 | Character | Define animation asset contract and required states | BLOCKED | Depends on verified source assets and approved character reference; Idle, Walk, Run, Jump, Land, Victory, Damage per Issue #5 |
| ART-03 | World | Create reusable level 01 environment kit and asset manifest | BLOCKED | Depends on accessible assets and confirmed visual direction before production |
| UX-01 | UI/UX | Define menu, level select, HUD, pause, completion, rewards | NOT STARTED | Consistent Arabic/English design system |
| STORY-01 | Story | Write approved story outline, branches, dialogue, family ending | IN PROGRESS | Generic `StoryEngine` exists in PR #4 but is not integrated; authored story and family ending remain |
| GAME-01 | Mini-games | Specify and implement first mini-game(s) | NOT STARTED | No mini-game in PR #4; Dropbox contents cannot be verified until access is available |
| AUDIO-01 | Audio | Define audio plan and produce voice/music/SFX assets | NOT STARTED | No audio deliverables verified; Dropbox hub not visible |
| INT-01 | Integration | Integrate approved assets against stable manifests | BLOCKED | Depends on asset contracts and prototype review |
| QA-01 | QA | Establish browser gameplay smoke test and release checklist | IN PROGRESS | Automated checks pass; interactive browser smoke test and Android validation remain |
| QA-02 | QA | Verify offline behavior, performance, save integrity | BLOCKED | No browser/device evidence; bundle warning and IndexedDB restoration require review |
| REL-01 | Release | Deploy web build and verify Android browser URL | NOT STARTED | Requires passing QA |

## Parallelization
- Character pipeline, world/level art, and UI/UX can proceed in parallel after a shared visual direction and asset contracts are established.
- Story and mini-game design can proceed in parallel with art.
- Engineering should continue from PR #4; do not create a duplicate foundation.
- Integration waits for stable asset names, dimensions, frame rates, anchors, and approved exports.
- Android/release validation waits for a passing web build.

## Required task update format
For each task, record: owner/agent, branch or Dropbox path, exact deliverable, acceptance criteria, status, evidence link, blockers, and next action.
