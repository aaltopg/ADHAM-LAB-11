# ADHAM LAB 11 — Next Action / Handover
Last verified: 2026-12-17

## Current handover checkpoint
The project is an existing repository and production hub, not a greenfield build. The five control documents are being introduced on branch `chore/project-control-handover`. No changes to `main` are authorized.

## Immediate next action
**Complete an evidence-based review of PR #4 and establish a verified prototype baseline.**

1. Inspect the complete PR #4 diff and changed files.
2. Inspect latest CI/workflow results; distinguish passing CI from checks not run.
3. Run or verify install, typecheck, tests, and production build in an isolated branch/workspace. Do not execute unrelated infrastructure scripts.
4. Check whether the prototype actually runs and inspect Phaser scene, touch controls, and IndexedDB save/load implementation.
5. Produce a concise review with file/line evidence, test logs, risks, and exact fixes.
6. Do not merge PR #4. Submit findings and recommended changes for Product Owner approval.

## After prototype baseline
1. Audit Dropbox `03 — VISUAL ASSETS` and produce an asset manifest (file, dimensions, format, transparency, intended use, status, provenance).
2. Define stable asset contracts and animation requirements.
3. Start parallel workstreams from Issue #5: character/animation, world art, UI/UX, story/mini-games, engineering, QA.
4. Ensure each workstream writes deliverables to its designated Dropbox folder and records links/status in GitHub.
5. Integrate only approved assets; test browser and Android behavior.
6. Deploy only after release checklist passes and approval is obtained.

## Handover protocol for any Manus account / replacement agent
You are taking over ADHAM LAB 11. Do not start from scratch.
- Read all files in `PROJECT_CONTROL/` first.
- Inspect the actual repository default branch, recent commits, branches, open PRs, issues, and CI.
- Inspect Dropbox `ADHAM LAB 11 — PRODUCTION HUB`, especially relevant deliverable folders.
- Compare documentation with actual evidence; update discrepancies rather than assuming this file is current.
- Resume from this file's Immediate next action unless repository evidence shows it is already completed.
- Never claim completion without verifiable files, commit/PR links, CI results, or QA evidence.
- Do not modify/merge `main`, merge PRs, execute infrastructure scripts, or incur paid costs without explicit Product Owner approval.
- Before stopping or handing off, update all five PROJECT_CONTROL files, commit changes to a feature branch, and report the exact next action.

## Session closeout checklist
- [ ] Save code/docs changes to a named feature branch.
- [ ] Update CURRENT_STATUS.md with verified state and timestamp.
- [ ] Update TASK_BOARD.md with statuses and evidence.
- [ ] Update DECISIONS_LOG.md only for approved decisions.
- [ ] Update NEXT_ACTION.md with one precise next task.
- [ ] Update MASTER_CONTEXT.md if durable project facts changed.
- [ ] Report branch, commit SHA, PR link, tests, blockers, and next action.
