# ADHAM LAB 11 — Task Board
Last verified: 2026-12-17

Statuses: `DONE-VERIFIED`, `IN PROGRESS`, `BLOCKED`, `NOT STARTED`, `NEEDS REVIEW`.
A task is DONE-VERIFIED only when evidence is linked.

| ID | Workstream | Task | Status | Evidence / dependency |
|---|---|---|---|---|
| GOV-01 | Governance | Establish durable project control documents | IN PROGRESS | This branch: chore/project-control-handover |
| ENG-01 | Engineering | Review PR #4 prototype and inspect actual diff/CI | NEEDS REVIEW | PR #4; do not merge without approval |
| ENG-02 | Engineering | Verify install, typecheck, tests, production build | NOT STARTED | Depends on safe isolated checkout/CI evidence |
| ENG-03 | Engineering | Validate touch controls and IndexedDB persistence on Android | NOT STARTED | Device validation required |
| ART-01 | Character | Audit existing character references and animation assets | NOT STARTED | Dropbox 03 — VISUAL ASSETS |
| ART-02 | Character | Define animation asset contract and required states | NOT STARTED | Idle, Walk, Run, Jump, Land, Victory, Damage per Issue #5 |
| ART-03 | World | Create reusable level 01 environment kit and asset manifest | NOT STARTED | Moodboard/visual direction proof before large batches |
| UX-01 | UI/UX | Define menu, level select, HUD, pause, completion, rewards | NOT STARTED | Consistent Arabic/English design system |
| STORY-01 | Story | Write approved story outline, branches, dialogue, family ending | NOT STARTED | Core message in MASTER_CONTEXT.md |
| GAME-01 | Mini-games | Specify and implement first mini-game(s) | NOT STARTED | Dropbox 04 folder currently empty |
| AUDIO-01 | Audio | Define audio plan and produce voice/music/SFX assets | NOT STARTED | Dropbox 05 folder currently empty |
| INT-01 | Integration | Integrate approved assets against stable manifests | BLOCKED | Depends on asset contracts and prototype review |
| QA-01 | QA | Establish browser gameplay smoke test and release checklist | NOT STARTED | CI + manual QA |
| QA-02 | QA | Verify offline behavior, performance, save integrity | NOT STARTED | Depends on integrated build |
| REL-01 | Release | Deploy web build and verify Android browser URL | NOT STARTED | Requires passing QA |

## Parallelization
- Character pipeline, world/level art, and UI/UX can proceed in parallel after a shared visual direction and asset contracts are established.
- Story and mini-game design can proceed in parallel with art.
- Engineering should continue from PR #4; do not create a duplicate foundation.
- Integration waits for stable asset names, dimensions, frame rates, anchors, and approved exports.
- Android/release validation waits for a passing web build.

## Required task update format
For each task, record: owner/agent, branch or Dropbox path, exact deliverable, acceptance criteria, status, evidence link, blockers, and next action.
