# ADHAM LAB 11 — Next Action / Handover
Last verified: 2026-12-17

## Current handover checkpoint
The project is an existing repository and production hub, not a greenfield build. Current `main` is `4e202c4`; the five control documents are merged via PR #6. PR #4 remains a draft prototype at `97abcc3`, not part of `main`. Its lockfile-backed `npm ci`, typecheck, six unit tests, production build, and both latest CI runs pass; the build still emits a large-chunk warning. No PR was merged and `main` is unchanged.

The Dropbox connector is enabled, but its connected root is empty and no `ADHAM` files were found. The production hub cannot be inspected until it is shared/mounted or its folder access is provided. Treat prior Dropbox inventory claims as unverified until then.

## Immediate next action
**Unblock the Dropbox asset audit, then continue the prototype acceptance and production workstreams.**

1. Make `ADHAM LAB 11 — PRODUCTION HUB` visible in the connected Dropbox account (share/mount the folder or provide its Dropbox folder link), then inventory file names, dimensions, formats, transparency, intended use, provenance, and status.
2. Review PR #4 as a prototype, not a release. Verify browser gameplay and IndexedDB restoration; connect the story engine to the narrative flow; decide whether to address the remaining large bundle. The lockfile and deterministic CI install are now implemented. Keep PR #4 unmerged pending Product Owner acceptance.
3. Establish character/animation, environment, and UI asset contracts from verified sources and the approved visual direction; do not regenerate the supplied character reference or launch paid generation.
4. Author the branching story and unconditional-love ending, define the first mini-game, and prepare the audio plan; integrate only approved assets.
5. Run browser, Android, touch, offline, save/load, and performance QA; deploy only after the release checklist and required approval.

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
- Inspect Dropbox `ADHAM LAB 11 — PRODUCTION HUB`, especially relevant deliverable folders; if it is not visible, request access instead of relying on old notes.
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
