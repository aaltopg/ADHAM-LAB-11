# Source Acquisition & License Inventory

**Project:** ADHAM LAB 11  
**Document ID:** SOURCE-01  
**Status:** Initial research inventory — not an approval to copy or integrate third-party code/assets  
**Last reviewed:** 2026-12-16  
**Target application stack:** React + Vite + TypeScript + Phaser 3 + IndexedDB + Capacitor  
**Repository policy:** Work on a dedicated branch; do not commit to or modify `main` directly.

---

## 1. Purpose and acquisition rules

This inventory records third-party projects that may inform or contribute to ADHAM LAB 11. It separates:

1. **Code reuse** — source code that may legally be copied or adapted, subject to its license.
2. **Design/architecture reference** — patterns to study and reimplement independently.
3. **Assets** — artwork, audio, fonts, characters, and other media, each requiring its own rights check.
4. **Unverified leads** — projects whose canonical source or license has not been established.

No source is approved for wholesale forking. No third-party code or asset has been copied into this repository as part of this document's creation.

### Mandatory intake checks

Before importing any file or asset:

- Confirm the canonical upstream repository and exact commit/tag/branch.
- Record the source file path and immutable upstream commit SHA.
- Inspect the license that applies to that exact snapshot and any nested/package-specific licenses.
- Inspect `NOTICE`, attribution, and asset-credit files.
- Verify asset-level rights separately; a repository code license does not automatically license every image, sound, font, model, or character.
- Record modifications and preserve required copyright/license notices.
- Keep imported material isolated and attributable; do not mix incompatible licenses into the application core.
- Re-check license terms before upgrading to a newer upstream snapshot.

If any of these checks are incomplete, the material remains **HOLD / reference-only**.

---

## 2. Candidate source inventory

| Candidate | Canonical source | Code license / status | Potential value | Decision |
|---|---|---|---|---|
| KiwiPlay | https://github.com/kiwiprojekt/play | MIT; upstream LICENSE inspected | Small game logic examples; PWA/offline caching patterns; local asset organization | **Selective donor candidate**, after commit-pinned file review |
| Beaver Games | https://github.com/NeilFraser/beaver-games | Apache-2.0; README and LICENSE inspected | Small child-friendly game algorithms and mechanics (maze, snake, matching/logic examples) | **Selective donor candidate**, adapt logic rather than transplant UI |
| Kids Zone — last Apache snapshot | https://github.com/YasienDwieb/kids-games/tree/last-apache | Snapshot identified as Apache-2.0 in repository NOTICE; current master is PolyForm Shield 1.0.0 | Progression model, game SDK boundaries, Arabic/English and RTL UX, parent-area concepts | **Architecture reference / conditional code candidate**; strict snapshot and asset separation |
| kid-games (Zola / learning-games report) | Canonical repository not verified | License and source identity not verified | Reported learning-game patterns and accessibility ideas | **HOLD** — do not copy or depend on it until exact upstream URL and license are verified |
| Playbox | Exact source/snapshot not pinned in this inventory | GPL-2.0 reported; exact package and obligations require verification | Possible game/project structure | **HOLD** — no integration until source, scope, and distribution implications are reviewed |
| Carnival Games | Exact source not verified | No clear license grant identified in the reviewed report | General inspiration only | **Reference-only** — do not copy code or assets without explicit permission/license |

---

## 3. Candidate assessments

### 3.1 KiwiPlay — selective game-logic and offline-pattern donor

**Source:** https://github.com/kiwiprojekt/play  
**License:** MIT. The repository LICENSE was inspected; copyright notice identifies kiwiprojekt (2026).

**Observed scope**
- Three small browser games were identified: Memo / memory match, Letters Match, and Space Maze.
- The current project uses plain JavaScript for game implementation; it is not a Phaser 3 foundation.
- A service-worker/precache approach exists for browser/PWA offline behavior.
- The project is useful as a compact reference for game rules and asset organization, not as a drop-in application base.

**Potential use in ADHAM LAB 11**
- Study and selectively adapt isolated game rules after pinning exact source files and commit.
- Reimplement the game scenes using Phaser 3 rather than importing KiwiPlay's DOM-oriented presentation layer.
- Treat its service-worker setup as a web/PWA reference only. Capacitor's packaged local assets have a different offline model and must be tested on-device.
- IndexedDB persistence remains an ADHAM LAB 11 responsibility; its presence has not been established here.

**Restrictions / open checks**
- Pin the exact upstream commit before copying any file.
- Preserve MIT copyright and license notices in redistributed source.
- Review each asset's provenance and license independently.
- No KiwiPlay code or assets have been imported.

**Decision:** Selective donor candidate; no wholesale fork.

### 3.2 Beaver Games — isolated mechanics and algorithm donor

**Source:** https://github.com/NeilFraser/beaver-games  
**License:** Apache License 2.0. README and LICENSE were inspected.

**Observed scope**
- A collection of small games for young children, implemented in browser-side JavaScript.
- The project is designed to run client-side and can run offline from a local folder.
- Relevant examples include maze and snake mechanics, alongside other small logic games.
- Existing UI/input code is not a Phaser scene architecture and may be coupled to DOM or keyboard behavior.

**Potential use in ADHAM LAB 11**
- Extract understanding of isolated algorithms: movement, grid traversal, collision rules, maze generation/solving, and simple state transitions.
- Port/adapt selected mechanics into typed TypeScript modules and Phaser 3 scenes.
- Keep the application shell, persistence, localization, and progression systems native to ADHAM LAB 11.

**Restrictions / open checks**
- Pin the exact upstream commit and selected file paths before import.
- Preserve Apache-2.0 license and required notices; mark modified files appropriately.
- Check for any file-specific or asset-specific notices before reuse.
- No Beaver Games code or assets have been imported.

**Decision:** Selective mechanics donor; avoid transplanting its UI.

### 3.3 Kids Zone — last-apache snapshot

**Source:** https://github.com/YasienDwieb/kids-games  
**Relevant historical snapshot:** `last-apache`  
**Current branch warning:** `master` is reported as PolyForm Shield 1.0.0 and must not be treated as Apache-licensed.

**License and notices**
- Repository NOTICE identifies the historical `last-apache` snapshot as Apache-2.0 and states that later/current terms differ.
- The NOTICE also reserves specific character and game-art assets, including Lulu the owl, Zain the lion cub, associated character designs/models, game tile covers, clay artwork, 3D models, and painted backdrops.
- Those reserved assets must not be copied or reused without explicit written permission, even when examining the historical code snapshot.
- The historical snapshot includes license/notice/credits material; the exact commit SHA still needs to be pinned before any code import.

**Potential use in ADHAM LAB 11**
- Study progression and reward architecture, game SDK boundaries, parent-area UX, and Arabic/English RTL behavior.
- Consider isolated code only after exact snapshot pinning, file-level review, and confirmation that the code is covered by Apache-2.0.
- Treat migration from React Native / Expo to React web + Phaser as a potentially substantial adaptation, not a drop-in reuse.

**Restrictions / open checks**
- Never source code or assets from current `master` on the assumption that Apache-2.0 applies.
- Use only the exact historical Apache snapshot if approved; retain its LICENSE and NOTICE obligations.
- Exclude all reserved character and artwork assets unless separate written permission is obtained.
- Audit third-party fonts, sounds, and other embedded materials individually.
- No Kids Zone code or assets have been imported.

**Decision:** Architecture reference now; conditional code candidate after commit and file-level legal audit. Reserved assets excluded.

### 3.4 kid-games — unverified lead

A research report described a project named `kid-games` with Zola, educational mini-games, and MIT-licensed code. The canonical upstream repository could not be identified with sufficient confidence during this review.

**Decision:** HOLD. Do not use the reported features, code, or license as established facts. Re-open only when the exact repository URL, commit, LICENSE, and asset credits are available.

### 3.5 Playbox — conditional GPL lead

A prior research report identified Playbox as GPL-2.0. The exact source snapshot, dependency boundaries, and distribution obligations have not been pinned in this inventory.

GPL-2.0 can impose source-disclosure and corresponding-license obligations on distribution of derivative/combined works, depending on how the material is incorporated. Do not copy or link it into the application until the exact license version, file scope, and Android distribution model have been reviewed.

**Decision:** HOLD; not part of the initial implementation plan.

### 3.6 Carnival Games — no verified license grant

The reviewed research did not establish a clear license grant for the relevant code or assets.

**Decision:** Inspiration/reference only. No code, artwork, audio, or other assets may be copied absent explicit permission or a verified applicable license.

---

## 4. Integration strategy

The approved product architecture remains a clean ADHAM LAB 11 application:

- **Application shell:** React + Vite + TypeScript.
- **Game runtime:** Phaser 3; game scenes and mechanics remain independent from React UI.
- **Persistence:** IndexedDB behind a project-owned data layer.
- **Mobile packaging:** Capacitor.
- **Localization:** Arabic and English, with RTL handled as a first-class requirement.
- **Offline:** packaged local assets and explicit offline acceptance tests on the Android target device.

Third-party projects are donors of narrowly scoped ideas or code, not architectural authorities. The ADHAM LAB 11 canonical rules and architecture take precedence.

### Proposed source boundaries

| Layer | Preferred approach | External reuse policy |
|---|---|---|
| React app shell and navigation | Build in-project | No external app-shell import planned |
| Phaser scenes and rendering | Build in-project | Port isolated mechanics only |
| Game rules / algorithms | Typed project modules | Selective MIT / Apache reuse after audit |
| Progression and rewards | Project-owned domain model | Kids Zone may inform architecture |
| IndexedDB and save schema | Build in-project | No persistence dependency assumed from candidates |
| Arabic/English and RTL | Project-owned localization system | UX reference only unless code is separately cleared |
| Art, characters, audio, fonts | Curated asset pipeline | Asset-by-asset license approval mandatory |
| Offline/mobile packaging | Capacitor-first implementation | KiwiPlay PWA patterns are reference-only |

---

## 5. Required evidence before any import

For every proposed imported component, add a record containing:

- Candidate name and upstream URL.
- Upstream commit SHA / tag.
- Exact source path(s).
- Original copyright holder.
- Applicable license and license-file path.
- Required NOTICE / attribution text.
- Asset provenance and license, where applicable.
- Local destination path.
- Adaptations made.
- Reviewer and review date.
- Automated checks and manual tests performed.

A component is **Approved for Import** only when all required evidence is present. “Public on GitHub” is not a license.

---

## 6. Current decisions and status

| ID | Item | Status |
|---|---|---|
| SRC-01 | KiwiPlay | Selective donor candidate; commit/file pinning pending |
| SRC-02 | Beaver Games | Selective donor candidate; commit/file pinning pending |
| SRC-03 | Kids Zone last-apache | Architecture reference; code conditional; reserved assets excluded |
| SRC-04 | kid-games | HOLD — canonical source unverified |
| SRC-05 | Playbox | HOLD — GPL scope/distribution review pending |
| SRC-06 | Carnival Games | Reference-only — no verified license grant |
| SRC-07 | Third-party asset catalog | Not started |
| SRC-08 | Code import into ADHAM LAB 11 | **None performed** |

### Immediate next steps

1. Pin upstream commits for KiwiPlay and Beaver Games, then select the smallest useful files.
2. Pin the exact Kids Zone `last-apache` commit and complete a code-vs-reserved-assets audit.
3. Resolve or formally drop the unverified `kid-games` lead.
4. Create a file-level import manifest before copying anything.
5. Implement the clean project skeleton independently; do not block core architecture on optional donor code.

---

## 7. Change log

- **2026-12-16:** Initial inventory created from the source research and repository/license inspections available to the project. No third-party code/assets imported; no application files changed.
