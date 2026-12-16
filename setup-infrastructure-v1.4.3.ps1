[CmdletBinding()]
#Requires -Version 5.1
param(
    [switch]$DryRun,
    [switch]$Apply,
    [switch]$Yes
)

$ErrorActionPreference = "Stop"

$scriptName = "setup-infrastructure-v1.4.3.ps1"

if ($DryRun -and $Apply) {
    throw "Invalid parameter combination: -DryRun and -Apply cannot be used together."
}
if ($Yes -and -not $Apply) {
    throw "-Yes is valid only with -Apply. It cannot authorize a write by itself."
}

# ==============================================================================
# ADHAM LAB 11 - Infrastructure v1.4.3 Setup Script
# Windows PowerShell 5.1+ | Preflight | Dry Run | Safe Write | Per-File Validation | Audit | Git Safety
# Zero automatic git add / commit / push / remote / branch mutations
# ==============================================================================

$expectedFolderName = "ADHAM-LAB-11"
$location = Get-Location
if ($location.Provider.Name -ne 'FileSystem') {
    throw "Unsupported location provider '$($location.Provider.Name)'. Run this script from a Windows FileSystem directory."
}
if ([System.Environment]::OSVersion.Platform -ne [System.PlatformID]::Win32NT) {
    throw "Unsupported operating system. This setup script requires Windows."
}
$currentDir = [System.IO.Path]::GetFullPath($location.ProviderPath)
$currentFolderName = Split-Path -Leaf $currentDir

$excludedHeavyDirs = @(
    ".git",
    "node_modules",
    "android/.gradle",
    "android/local.properties",
    "dist",
    "build"
)

$dirs = @(
    "docs/PRODUCT",
    "docs/ARCHITECTURE",
    "docs/DESIGN",
    "docs/DECISIONS",
    "project-control",
    ".agent/policies",
    ".agent/workflows",
    ".agent/task-templates",
    "src/app",
    "src/core",
    "src/games",
    "src/drawing",
    "src/i18n",
    "src/storage",
    "src/components",
    "src/styles",
    "public/assets",
    "tests",
    "database/schema",
    "database/migrations",
    "database/seed",
    ".github/workflows"
)

$plannedTargets = @(
    ".gitignore",
    "AGENTS.md",
    "CLAUDE.md",
    ".aider.conf.yml",
    ".clinerules",
    "README.md",
    "docs/PRODUCT/PROJECT-SPEC.md",
    "docs/DESIGN/VISUAL-IDENTITY.md",
    "docs/ARCHITECTURE/ROADMAP.md",
    "project-control/PROJECT-STATUS.md",
    "project-control/TASK-REGISTRY.md",
    "project-control/MODEL-EVALUATION.md",
    "project-control/RELEASE-REGISTRY.md",
    "project-control/AGENT-REGISTRY.md",
    "project-control/MODEL-REGISTRY.md",
    "project-control/PROVIDER-REGISTRY.md",
    "project-control/HANDOFF-LOG.md",
    ".github/CODEOWNERS"
)

$fileContents = @{
".gitignore" = @'
node_modules/
dist/
build/
.env
.env.*
!.env.example
*.log
android/.gradle/
android/local.properties
.DS_Store
Thumbs.db
'@

"AGENTS.md" = @'
# AGENTS.md - ADHAM LAB 11 Model-Agnostic Engineering Constitution

## 1. Core Identity & Product Guardrails
- **Project:** ADHAM LAB 11 - an offline-first 11th-birthday game and creative studio app for Adham.
- **Guiding Principle:** We are building ADHAM LAB 11 - not an AI agents management platform. Keep tooling lean and product-focused.
- **Mandatory Start Screen Signature:** `ENGINEERED WITH LOVE BY DAD. ❤️`
- **Target Platform:** Android APK (Portrait-first) built via Capacitor from Vite, React, TypeScript, and Phaser 3.
- **Child Privacy & ADHD UX:** Zero ads, zero trackers, zero external accounts, untimed/extended timer toggles, reduced-motion toggle, no speed-only punishment, and a guaranteed path to the Level 11 Finale.

## 2. Three-Tier Source of Truth
1. **GitHub Repository (`main` branch):** Sole engineering memory (code, docs, schemas, tasks, decisions). Never rely on chat memory.
2. **Runtime Database (`IndexedDB: adham_lab_11_db` via `idb`):** Offline storage on Adham's device (drawings as `Blob`, progress, shards, badges, settings).
3. **Control Plane (`project-control/`):** Task ownership, status tracking, registries, evaluations, and handoff logs.

## 3. Strict Runtime Boundaries
- **React (`src/app/`, `src/components/`) = Application Shell:** Start Screen, Hub, `EN/AR` toggle (`LTR`/`RTL` + local `Cairo`/`Noto Sans Arabic`), ADHD/Audio settings, Local Gallery, Parent Corner (long-press with confirmation guard), and Level 11 Finale.
- **Phaser 3 (`src/core/`, `src/games/`) = Game Runtime:** Owns `Visual Vault` and `Logic Core` via a single `Phaser.Game` instance controlled by a strict State Machine (`IDLE -> INITIALIZING -> READY -> ACTIVE -> PAUSED -> READY -> DESTROYED`) with clean Vite HMR teardown.
- **HTML5 Canvas (`src/drawing/`) = Creative Runtime:** Owns `Color Forge` (`1080x1920` max export, `touch-action: none`, 30-step stroke-based Undo/Redo, PNG export, compressed WebP/Blob storage, draft recovery).
- **Typed Event Bridge (`src/core/bridge.ts`):** All cross-runtime events carry `eventId`, `sessionId`, and `timestamp`. Processed reward `eventId`s persist inside IndexedDB transactions so rewards are never duplicated.
- **Separated Progress:** Keep `PlayerProgress` (`totalEnergyShards`, `birthdayMilestone`, `finaleUnlocked`, `completedGames`) decoupled from mini-game levels.

## 4. Governance, Control-File Protection & Review Rules
- **Task States:** `READY` -> `IN PROGRESS` -> `IMPLEMENTED` -> `IN REVIEW` -> `APPROVED` -> `MERGED`.
- **Protected Control Files:** During any coding or feature task, agents MUST NOT modify `AGENTS.md`, `CLAUDE.md`, `.aider.conf.yml`, `.clinerules`, `.gitignore`, `.github/CODEOWNERS`, or `project-control/*-REGISTRY.md` unless the task explicitly authorizes an infrastructure update.
- **Branching Rule:** `One Task - One Owner - One Branch - One Commit`. Never push directly to `main`.
- **Bootstrap Exception (INFRA-01):** The initial factory setup and the first commit to `main` by the Human Product Owner (`@aaltopg`) are a one-time bootstrap step. Branch protection and standard task branching apply to every subsequent change.
- **Independent Review:** An author agent NEVER approves its own task. Every task requires independent diff review, passing local checks (`typecheck`, `build`, tests), and Product Owner merge approval.
- **Workstation & APK Gate:** Windows 10 (`HP ZBook 17 G3`, `16GB RAM`, `Quadro M3000M`). Do NOT run heavy Android Emulators alongside active agent sessions. Verify APK build compatibility with Adham's target Android device before starting full app build.
- **MVP Scope Lock:** Do NOT implement `Visual Vault` or any mini-game until `Sprint 01 Gate` passes.
'@

"CLAUDE.md" = @'
# CLAUDE.md - ADHAM LAB 11 Agent Adapter

Follow all engineering rules, boundaries, and governance protocols defined in `AGENTS.md` and `project-control/PROJECT-STATUS.md`.
'@

".aider.conf.yml" = @'
read:
  - AGENTS.md
  - project-control/PROJECT-STATUS.md
'@

".clinerules" = @'
# Cline Rules - ADHAM LAB 11

Read and obey `AGENTS.md` and `project-control/PROJECT-STATUS.md` before proposing or applying any change.
'@

"README.md" = @'
# ADHAM LAB 11

An offline-first 11th-birthday interactive game and creative studio built for Adham.

**ENGINEERED WITH LOVE BY DAD. ❤️**

See `AGENTS.md`, `docs/PRODUCT/PROJECT-SPEC.md`, `docs/DESIGN/VISUAL-IDENTITY.md`, and `docs/ARCHITECTURE/ROADMAP.md` for architecture, visual identity, and execution roadmap.
'@

"docs/PRODUCT/PROJECT-SPEC.md" = @'
# PROJECT-SPEC.md - ADHAM LAB 11

## Product Vision
ADHAM LAB 11 is an offline-first 11th-birthday interactive game and creative studio built for Adham. It provides a safe space to explore, solve visual/logic puzzles, draw, and celebrate reaching Level 11 without ads, trackers, or external accounts.

## Mandatory Start Screen Signature
`ENGINEERED WITH LOVE BY DAD. ❤️`

## Core Modules & Runtime Boundaries
1. **App Shell (`src/app/`, `src/components/`):** Start Screen, Hub, bilingual `EN/AR` switching (`LTR` / `RTL` with local Arabic typography), ADHD/Audio controls, Local Gallery, Parent Corner (long-press protection + confirmation), and Level 11 Finale.
2. **Game Runtime (`src/core/`, `src/games/`):** Single `Phaser.Game` instance with strict state machine (`IDLE -> INITIALIZING -> READY -> ACTIVE -> PAUSED -> READY -> DESTROYED`) and clean Vite HMR teardown for `Visual Vault` and `Logic Core`.
3. **Creative Runtime (`src/drawing/`):** `Color Forge` HTML5 Canvas (`1080x1920` max export, `touch-action: none`, 30-step stroke-based Undo/Redo, PNG export, compressed WebP/Blob storage, draft recovery).
4. **Event Bridge & Offline Persistence (`src/core/bridge.ts`, `src/storage/`):** Typed events (`eventId`, `sessionId`, `timestamp`), transactional reward deduplication in `IndexedDB` (`adham_lab_11_db` via `idb`), and `PlayerProgress` decoupled from mini-game levels.

## ADHD-Friendly & Child Safety Guardrails
- No ads, no tracking, no external accounts.
- Optional untimed / extended timer modes and reduced-motion toggle.
- No speed-only punishment; guaranteed path to the Level 11 Finale.
'@

"docs/DESIGN/VISUAL-IDENTITY.md" = @'
# VISUAL-IDENTITY.md - ADHAM LAB 11

## Character Identity
- **Hero:** `ADHAM - THE YOUNG CREATOR` (11-year-old protagonist grounded in Adham's visual reference).
- **Supporting Cast & Worlds:** Helper Robot companion, Sci-Fi Lab environment, `Visual Vault`, `Logic Core`, `Color Forge`, and `Level 11 Birthday Finale`.

## Aesthetic & Color Palette
- **Theme:** Dark Sci-Fi laboratory & creative universe.
- **Core Palette:** Deep Obsidian / Charcoal background, Neon Purple, Cyan, Electric Blue, and Warm Gold highlights.

## Asset Preparation Rule
- Prepare character sheets, expressions, energy shard icons, and line-art assets cleanly using design tools (`Photoshop`, `Illustrator`, `Cinema 4D`) before wiring them into runtime scenes.
- Do not couple raw visual asset preparation to early runtime scaffolding before `Sprint 01 Gate` passes.
'@

"docs/ARCHITECTURE/ROADMAP.md" = @'
# ROADMAP.md - ADHAM LAB 11 Execution Roadmap

## Core Principle
Build step by step, test each gate, document outcomes, approve, and then move forward. We are building ADHAM LAB 11 - not an AI agents management platform.

## Phases & Gates
1. **Phase 0 - Reference Stabilization:** `PROJECT-SPEC.md`, `AGENTS.md`, `VISUAL-IDENTITY.md`, and `ROADMAP.md`.
2. **Phase 1 (`INFRA-01`) - Factory Setup:** Clean GitHub repository (`https://github.com/aaltopg/ADHAM-LAB-11.git`), non-empty validated control files, `.gitignore`, `CODEOWNERS` (`@aaltopg`), branch protection on `main`, and first clean commit.
3. **Phase 2 (`TASK-01A`) - Workstation & Target Audit:** Audit Windows 10 (`HP ZBook 17 G3`), Node/npm/Git/Java/Gradle/Android SDK/ADB, `OpenCode`, `Ollama`, device memory/storage, and target Android device (`Samsung GT-I9082` / `WebView`) before installing packages or building apps.
4. **Phase 3 (`TASK-01B` / `TASK-01C`) - Agent & Review Verification:** Test `OpenCode` reading `AGENTS.md`, working on a scoped branch, producing a clean diff, passing independent review, and logging empirical evaluation results.
5. **Phase 4 (`TASK-02` & Sprint 01 Gate):** Build the core shell (`React + TS + Vite + Phaser Singleton + Canvas Drawing + IndexedDB + Event Bridge + EN/AR/RTL + Parent Corner + Capacitor`), verify APK compatibility on target hardware, and pass `Sprint 01 Gate` before building mini-games.
'@

"project-control/PROJECT-STATUS.md" = @'
# PROJECT STATUS

PROJECT: ADHAM LAB 11

CURRENT PHASE:
Phase 1 - INFRA-01 (Factory Setup)

INFRASTRUCTURE STATUS:
READY / NOT EXECUTED (Pending script run, manual inspection, and initial commit)

CURRENT TASK:
INFRA-01 (READY)

PROJECT VERSION:
0.1.0-alpha

LAST STABLE COMMIT:
NONE (Remote repository: https://github.com/aaltopg/ADHAM-LAB-11.git; pending initial commit)

ACTIVE AGENT:
None

PENDING REVIEW:
Human Product Owner (@aaltopg)

COMPLETED:
- Phase 0 reference documents drafted (PROJECT-SPEC.md, AGENTS.md, VISUAL-IDENTITY.md, ROADMAP.md)
- GitHub repository created: https://github.com/aaltopg/ADHAM-LAB-11.git

IN PROGRESS:
None

BLOCKED:
None

NEXT ACTION:
Review setup-infrastructure-v1.4.3.ps1 on its isolated branch. Do not execute it or commit directly to main. Complete independent runtime and failure-injection tests, inspect the generated diff, and obtain explicit Product Owner approval before any merge.
'@

"project-control/TASK-REGISTRY.md" = @'
# TASK-REGISTRY.md

Allowed states: `READY`, `IN PROGRESS`, `IMPLEMENTED`, `IN REVIEW`, `APPROVED`, `MERGED`.

| Task ID | Phase | Title | State | Owner | Branch | Gate |
|---|---|---|---|---|---|---|
| `INFRA-01` | Phase 1 | Factory Setup & Initial Main Commit | `READY` | `@aaltopg` | `main` | Non-empty files, clean diff, pushed to main, main protected |
| `TASK-01A` | Phase 2 | Workstation & Target Android WebView Audit | `READY` | `agent-opencode` | `chore/task-01a-env-audit` | Verified environment + WebView report + pinned versions |
| `TASK-01B` | Phase 3 | OpenCode + Model Connection & Governance Test | `READY` | `agent-opencode` | `chore/task-01b-agent-smoke` | Reads AGENTS.md, scoped branch & diff without touching protected files |
| `TASK-01C` | Phase 3 | Small Scoped Coding Task & Independent Review | `READY` | `agent-opencode` | `chore/task-01c-mini-test` | Passes independent review + typecheck/build/tests |
| `TASK-02` | Phase 4 | Core Foundation & Sprint 01 Gate | `READY` | `agent-opencode` | `feat/task-02-foundation` | Passes Sprint 01 Gate & target APK compatibility check |
'@

"project-control/MODEL-EVALUATION.md" = @'
# MODEL-EVALUATION.md

> Record empirical results from real ADHAM LAB 11 tasks. Include exact model name, size/quantization, version, and provider.

| Test Dimension | MiniMax Code | Ollama Model | Gemma 4 (Phone) | Cloud Reviewer |
|---|---|---|---|---|
| Exact Model / Size / Version / Provider | Pending | Pending | Pending | Pending |
| Tool Calling / Runtime Stability | Pending | Pending | Pending | Pending |
| TypeScript Strictness | Pending | Pending | Pending | Pending |
| Phaser 3 Lifecycle | Pending | Pending | Pending | Pending |
| IndexedDB (`idb`) Transactions | Pending | Pending | Pending | Pending |
| Arabic RTL & Mixed Text | Pending | Pending | Pending | Pending |
| Independent Bug Finding | Pending | Pending | Pending | Pending |
'@

"project-control/RELEASE-REGISTRY.md" = @'
# RELEASE-REGISTRY.md

| Release / Milestone | Target | Status | Notes |
|---|---|---|---|
| `0.1.0-alpha` (Sprint 01 Gate) | Core App Shell + Runtimes + Offline DB + APK Check | Pending | No mini-games before Sprint 01 Gate passes |
| `1.0.0-birthday` | Adham 11th Birthday Edition APK | Pending | Must be 100% offline-first with `ENGINEERED WITH LOVE BY DAD. ❤️` |
'@

"project-control/AGENT-REGISTRY.md" = @'
# AGENT-REGISTRY.md

> Separation of concerns: Agents orchestrate files, diffs, and commands. Models provide reasoning. Inference engines execute models.

| Agent ID | Tool | Status | Instruction Entrypoint | Role |
|---|---|---|---|---|
| `agent-opencode` | OpenCode | Installed - Configuration Pending | `AGENTS.md` (native) | Primary CLI Implementation Agent |
| `agent-aider` | Aider | Candidate - Not Verified | `.aider.conf.yml` -> `AGENTS.md` | Independent Diff Reviewer / Refactor |
| `agent-cline` | Cline | Candidate - Not Verified | `.clinerules` -> `AGENTS.md` | Interactive VS Code Inspection |
| `agent-claude-cli` | Claude Code CLI | Optional Backup | `CLAUDE.md` -> `AGENTS.md` | Secondary CLI Agent |
| `human-po` | Ahmed (`@aaltopg`) | Active Owner | All Docs | Product Owner, Architecture & main Merge |
'@

"project-control/MODEL-REGISTRY.md" = @'
# MODEL-REGISTRY.md

> Status reflects verified local/provider readiness, not assumptions.

| Model ID | Exact Variant / Size | Runtime / Host | Status | Intended Scope |
|---|---|---|---|---|
| `minimax-code` | Exact product/model/version TBD in TASK-01A | OpenCode / API / Local-Cloud TBD | Installed/Downloaded - Integration Pending | Coding & TypeScript candidate (verify API, OpenCode link, tool calling) |
| `ollama-local` | Exact model & quantization TBD in TASK-01A | Local (`Ollama` on HP ZBook) | Installed - Model Verification Pending | Small edits, tests, docs (subject to 16GB RAM / Quadro M3000M limits) |
| `gemma-4-mobile` | Exact model/size/quantization/app TBD in TASK-01A | Android Phone | Downloaded - Runtime Verification Pending | Auxiliary notes/ideas only; NOT primary repo coding |
| `qwen-coder` | 7B / 14B quantized | Local (`Ollama`) | Evaluation Candidate | Candidate local coding model if tested |
| `kimi-k3` | ~2.8T MoE (~104B active) | Cloud API | Cloud Candidate - Not Configured | Heavy architecture/review if API & license terms verified |
'@

"project-control/PROVIDER-REGISTRY.md" = @'
# PROVIDER-REGISTRY.md

| Provider ID | Type | Endpoint / Connection | Availability | Prerequisites |
|---|---|---|---|---|
| `prov-minimax` | Model Provider (OpenCode) | Configured in OpenCode | Conditional | Exact model/version, API/endpoint, OpenCode link, and tool-calling verified |
| `prov-ollama-local` | Local Inference Engine | `http://localhost:11434` | Conditional | Ollama installed + model downloaded + service running + sufficient RAM |
| `prov-cloud-reviewer` | Independent Reviewer | Web / API | Conditional | Distinct model/session for independent diff review |
'@

"project-control/HANDOFF-LOG.md" = @'
# HANDOFF-LOG.md

## Entry 001 - Repository Created & Infrastructure v1.4.1 Prepared
- **Date:** 2026-12-15
- **Actor:** Human Product Owner (`@aaltopg`)
- **Status:** READY / NOT EXECUTED
- **Action:** Created GitHub repository `https://github.com/aaltopg/ADHAM-LAB-11.git` and prepared `setup-infrastructure-v1.4.3.ps1` as an isolated candidate with preflight checks, fail-closed workspace scanning, non-overwriting safe file creation, per-file content validation, and post-setup audit.
- **Next Step:** Keep `setup-infrastructure-v1.4.3.ps1` in review. Do not execute it or commit directly to `main`. Complete independent runtime and failure-injection tests, inspect the generated diff, and obtain explicit Product Owner approval before any merge.
'@

".github/CODEOWNERS" = @'
# Require Product Owner review for protected control plane and core files.
# Note: CODEOWNERS works alongside GitHub branch protection / rulesets.
* @aaltopg
'@
}

function Normalize-ComparablePath {
    param([string]$PathValue)
    $resolved = [System.IO.Path]::GetFullPath($PathValue)
    $root = [System.IO.Path]::GetPathRoot($resolved)
    $trimChars = [char[]]@(
        [System.IO.Path]::DirectorySeparatorChar,
        [System.IO.Path]::AltDirectorySeparatorChar
    )

    $withoutTrailing = $resolved.TrimEnd($trimChars)
    $rootWithoutTrailing = if ([string]::IsNullOrEmpty($root)) {
        ""
    } else {
        $root.TrimEnd($trimChars)
    }

    if (-not [string]::IsNullOrEmpty($root) -and
        [string]::Equals($withoutTrailing, $rootWithoutTrailing, [System.StringComparison]::OrdinalIgnoreCase)) {
        return $root
    }

    return [System.IO.Path]::GetFullPath($withoutTrailing)
}

function Get-PathAncestorsWithinRoot {
    <#
    .SYNOPSIS
        Returns Path and its ancestors down to RootNorm, inclusive.
        Returns $null when Path is outside RootNorm.
    .NOTES
        Path-boundary comparison is case-insensitive for Windows filesystem
        semantics. The project-folder name policy remains separately case-sensitive.
        GetFullPath is syntactic; ReparsePoint checks remain mandatory.
    #>
    param(
        [Parameter(Mandatory = $true)][string]$RootNorm,
        [Parameter(Mandatory = $true)][string]$Path
    )

    $fullPath = [System.IO.Path]::GetFullPath($Path)
    $fullRoot = Normalize-ComparablePath -PathValue $RootNorm
    $trimChars = [char[]]@(
        [System.IO.Path]::DirectorySeparatorChar,
        [System.IO.Path]::AltDirectorySeparatorChar
    )
    $rootComparison = $fullRoot.TrimEnd($trimChars)
    $pathComparison = $fullPath.TrimEnd($trimChars)
    $separator = [System.IO.Path]::DirectorySeparatorChar

    if ([string]::Equals($pathComparison, $rootComparison, [System.StringComparison]::OrdinalIgnoreCase)) {
        return @($fullRoot)
    }

    $rootPrefix = if ($fullRoot.EndsWith($separator.ToString(), [System.StringComparison]::Ordinal)) {
        $fullRoot
    } else {
        $fullRoot + $separator
    }
    if (-not $fullPath.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
        return $null
    }

    $items = New-Object 'System.Collections.Generic.List[string]'
    $cursor = $fullPath
    while ($cursor.Length -gt $fullRoot.Length) {
        $items.Add($cursor)
        $parent = [System.IO.Directory]::GetParent($cursor)
        if ($null -eq $parent) { return $null }
        $cursor = $parent.FullName
    }

    if (-not [string]::Equals($cursor, $fullRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
        return $null
    }

    $items.Add($fullRoot)
    return $items.ToArray()
}

function Test-ReparseOrSymlink {
    param([System.IO.FileSystemInfo]$Item)
    if ($null -eq $Item) { return $false }
    $reparseFlag = [System.IO.FileAttributes]::ReparsePoint
    return (($Item.Attributes -band $reparseFlag) -eq $reparseFlag)
}

function Test-ContentValidity {
    param(
        [string]$RelPath,
        [string]$Text
    )
    if ([string]::IsNullOrWhiteSpace($Text)) {
        return $false
    }

    switch ($RelPath) {
        ".gitignore" {
            return (
                ($Text -match "(?m)^node_modules/?\s*$") -and
                ($Text -match "(?m)^\.env\s*$") -and
                ($Text -match "(?m)^\.env\.\*\s*$") -and
                ($Text -match "(?m)^\*\.log\s*$") -and
                ($Text -notmatch "\\\*")
            )
        }
        "AGENTS.md" {
            return (
                ($Text -match "(?m)^#\s+AGENTS\.md") -and
                ($Text -match "(?m)^##\s+1\.\s+Core Identity") -and
                ($Text -match "(?m)^##\s+2\.\s+Three-Tier Source of Truth") -and
                ($Text -match "(?m)^##\s+3\.\s+Strict Runtime Boundaries") -and
                ($Text -match "(?m)^##\s+4\.\s+Governance") -and
                ($Text -match 'Bootstrap Exception') -and
                ($Text -match 'INFRA-01') -and
                ($Text -match "ENGINEERED WITH LOVE BY DAD\.")
            )
        }
        "CLAUDE.md" {
            return (($Text -match "AGENTS\.md") -and ($Text -match "PROJECT-STATUS\.md"))
        }
        ".aider.conf.yml" {
            return (($Text -match "(?m)^read:\s*$") -and ($Text -match "AGENTS\.md"))
        }
        ".clinerules" {
            return (($Text -match "AGENTS\.md") -and ($Text -match "PROJECT-STATUS\.md"))
        }
        "README.md" {
            return (($Text -match "(?m)^#\s+ADHAM LAB 11") -and ($Text -match "ENGINEERED WITH LOVE BY DAD\."))
        }
        "docs/PRODUCT/PROJECT-SPEC.md" {
            return (
                ($Text -match "(?m)^#\s+PROJECT-SPEC\.md") -and
                ($Text -match "(?m)^##\s+Product Vision") -and
                ($Text -match "(?m)^##\s+Core Modules & Runtime Boundaries") -and
                ($Text -match "ENGINEERED WITH LOVE BY DAD\.")
            )
        }
        "docs/DESIGN/VISUAL-IDENTITY.md" {
            return (
                ($Text -match "(?m)^#\s+VISUAL-IDENTITY\.md") -and
                ($Text -match "ADHAM - THE YOUNG CREATOR") -and
                ($Text -match "Neon Purple") -and
                ($Text -match "Cyan")
            )
        }
        "docs/ARCHITECTURE/ROADMAP.md" {
            return (
                ($Text -match "(?m)^#\s+ROADMAP\.md") -and
                ($Text -match "INFRA-01") -and
                ($Text -match "TASK-01A") -and
                ($Text -match "Sprint 01 Gate")
            )
        }
        "project-control/PROJECT-STATUS.md" {
            return (
                ($Text -match "(?m)^# PROJECT STATUS\s*$") -and
                ($Text -match "(?m)^PROJECT:\s+ADHAM LAB 11\s*$") -and
                ($Text -match "(?m)^CURRENT PHASE:\s+") -and
                ($Text -match "(?m)^NEXT ACTION:\s+")
            )
        }
        "project-control/TASK-REGISTRY.md" {
            return (
                ($Text -match "(?m)^#\s+TASK-REGISTRY\.md") -and
                ($Text -match "INFRA-01") -and
                ($Text -match "TASK-01A") -and
                ($Text -match "READY")
            )
        }
        "project-control/MODEL-EVALUATION.md" {
            return (($Text -match "(?m)^#\s+MODEL-EVALUATION\.md") -and ($Text -match "MiniMax Code") -and ($Text -match "Gemma 4"))
        }
        "project-control/RELEASE-REGISTRY.md" {
            return (($Text -match "(?m)^#\s+RELEASE-REGISTRY\.md") -and ($Text -match "0\.1\.0-alpha") -and ($Text -match "1\.0\.0-birthday"))
        }
        "project-control/AGENT-REGISTRY.md" {
            return (($Text -match "(?m)^#\s+AGENT-REGISTRY\.md") -and ($Text -match "agent-opencode") -and ($Text -match "@aaltopg"))
        }
        "project-control/MODEL-REGISTRY.md" {
            return (($Text -match "(?m)^#\s+MODEL-REGISTRY\.md") -and ($Text -match "minimax-code") -and ($Text -match "ollama-local"))
        }
        "project-control/PROVIDER-REGISTRY.md" {
            return (($Text -match "(?m)^#\s+PROVIDER-REGISTRY\.md") -and ($Text -match "prov-minimax") -and ($Text -match "prov-ollama-local"))
        }
        "project-control/HANDOFF-LOG.md" {
            return (($Text -match "(?m)^#\s+HANDOFF-LOG\.md") -and ($Text -match "Entry 001") -and ($Text -match "@aaltopg"))
        }
        ".github/CODEOWNERS" {
            return (($Text -match "(?m)^\*\s+@aaltopg\s*$"))
        }
        default {
            return ($Text.Trim().Length -ge 12)
        }
    }
}

function ConvertTo-CanonicalTemplateText {
    param([Parameter(Mandatory = $true)][string]$Text)

    # Canonical templates use LF regardless of the script file's source newline style.
    $lfText = $Text.Replace("`r`n", "`n").Replace("`r", "`n")
    return $lfText
}

function Get-Sha256Hex {
    param([Parameter(Mandatory = $true)][byte[]]$Bytes)

    $sha = [System.Security.Cryptography.SHA256]::Create()
    try {
        $hash = $sha.ComputeHash($Bytes)
        return ([System.BitConverter]::ToString($hash)).Replace("-", "").ToLowerInvariant()
    } finally {
        $sha.Dispose()
    }
}

function Get-CanonicalTemplateBytes {
    param([Parameter(Mandatory = $true)][string]$RelPath)

    if (-not $fileContents.ContainsKey($RelPath)) {
        return $null
    }

    $canonicalText = ConvertTo-CanonicalTemplateText -Text $fileContents[$RelPath]
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    return $utf8NoBom.GetBytes($canonicalText)
}

function Test-TemplateDiskBytes {
    param(
        [Parameter(Mandatory = $true)][string]$RelPath,
        [Parameter(Mandatory = $true)][byte[]]$DiskBytes
    )

    $templateBytes = Get-CanonicalTemplateBytes -RelPath $RelPath
    if ($null -eq $templateBytes) {
        return $false
    }
    if ($templateBytes.Length -ne $DiskBytes.Length) {
        return $false
    }

    $templateSha = Get-Sha256Hex -Bytes $templateBytes
    $diskSha = Get-Sha256Hex -Bytes $DiskBytes
    if (-not [string]::Equals($templateSha, $diskSha, [System.StringComparison]::OrdinalIgnoreCase)) {
        return $false
    }

    for ($byteIndex = 0; $byteIndex -lt $templateBytes.Length; $byteIndex++) {
        if ($templateBytes[$byteIndex] -ne $DiskBytes[$byteIndex]) {
            return $false
        }
    }

    return $true
}

function Test-LegacyReadmeBytes {
    param([Parameter(Mandatory = $true)][byte[]]$DiskBytes)

    # Exact legacy README from the repository bootstrap commit: UTF-8, no BOM, no trailing newline.
    $legacyBytes = [System.Text.Encoding]::UTF8.GetBytes("# ADHAM-LAB-11")
    if ($DiskBytes.Length -ne $legacyBytes.Length) {
        return $false
    }
    for ($byteIndex = 0; $byteIndex -lt $legacyBytes.Length; $byteIndex++) {
        if ($legacyBytes[$byteIndex] -ne $DiskBytes[$byteIndex]) {
            return $false
        }
    }
    return $true
}

function ConvertTo-GitOriginIdentity {
    param([AllowEmptyString()][string]$RemoteUrl)

    if ([string]::IsNullOrWhiteSpace($RemoteUrl)) {
        return $null
    }

    $value = $RemoteUrl.Trim()
    $canonicalIdentity = "aaltopg/ADHAM-LAB-11"

    if ($value -ceq "https://github.com/aaltopg/ADHAM-LAB-11.git") {
        return [PSCustomObject]@{
            Identity = $canonicalIdentity
            ConnectionType = "HTTPS"
        }
    }
    if ($value -ceq "git@github.com:aaltopg/ADHAM-LAB-11.git") {
        return [PSCustomObject]@{
            Identity = $canonicalIdentity
            ConnectionType = "SCP-style SSH"
        }
    }
    if ($value -ceq "ssh://git@github.com/aaltopg/ADHAM-LAB-11.git") {
        return [PSCustomObject]@{
            Identity = $canonicalIdentity
            ConnectionType = "SSH URL"
        }
    }

    return $null
}

function Redact-GitRemote {
    param([AllowEmptyString()][string]$RemoteUrl)

    if ([string]::IsNullOrWhiteSpace($RemoteUrl)) {
        return "<empty>"
    }

    # Rejected remote values are never displayed. This tool intentionally returns
    # only a fixed redaction marker to avoid leaking credentials or unexpected URLs.
    return "<rejected Git remote; original value withheld>"
}

function Scan-WorkspaceSafely {
    param(
        [string]$RootDir,
        [string[]]$SkipRelDirs
    )

    $directoryLimit = 10000
    $fileLimit = 50000
    $operationLimit = 100000
    $operationCount = 0
    $directoryCount = 0
    $fileCount = 0
    $limitReached = $false
    $limitReason = $null

    $normalizedSkipSet = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
    foreach ($skip in $SkipRelDirs) {
        $cleanSkip = ($skip.Trim('\', '/') -replace '/', '\')
        [void]$normalizedSkipSet.Add($cleanSkip)
    }

    $visitedDirs = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
    $queue = New-Object 'System.Collections.Generic.Queue[string]'
    $unreadable = New-Object 'System.Collections.Generic.List[string]'
    $sensitive = New-Object 'System.Collections.Generic.List[string]'

    $rootNorm = Normalize-ComparablePath -PathValue $RootDir
    $queue.Enqueue($rootNorm)

    while ($queue.Count -gt 0) {
        if ($fileCount -ge $fileLimit) {
            $limitReached = $true
            $limitReason = "file limit 50000 reached"
            break
        }
        if ($directoryCount -ge $directoryLimit) {
            $limitReached = $true
            $limitReason = "directory limit 10000 reached"
            break
        }
        if ($operationCount -ge $operationLimit) {
            $limitReached = $true
            $limitReason = "total operation limit 100000 reached"
            break
        }

        $dirPath = $queue.Dequeue()
        $dirNorm = Normalize-ComparablePath -PathValue $dirPath

        if ($visitedDirs.Contains($dirNorm)) {
            continue
        }
        [void]$visitedDirs.Add($dirNorm)
        $directoryCount++
        $operationCount++

        $dirInfo = $null
        try {
            $operationCount++
            if ($operationCount -ge $operationLimit) {
                $limitReached = $true
                $limitReason = "total operation limit 100000 reached"
                break
            }
            $dirInfo = Get-Item -LiteralPath $dirNorm -Force -ErrorAction Stop
        } catch {
            $unreadable.Add("${dirNorm}: $($_.Exception.Message)")
            continue
        }

        if ($dirNorm -ne $rootNorm -and (Test-ReparseOrSymlink -Item $dirInfo)) {
            continue
        }

        $entries = $null
        try {
            $operationCount++
            if ($operationCount -ge $operationLimit) {
                $limitReached = $true
                $limitReason = "total operation limit 100000 reached"
                break
            }
            $entries = [System.IO.Directory]::GetFileSystemEntries($dirNorm)
        } catch {
            $unreadable.Add("${dirNorm}: $($_.Exception.Message)")
            continue
        }

        foreach ($entryPath in $entries) {
            if ($operationCount -ge $operationLimit) {
                $limitReached = $true
                $limitReason = "total operation limit 100000 reached"
                break
            }
            $entryNorm = Normalize-ComparablePath -PathValue $entryPath
            $relPath = $entryNorm.Substring($rootNorm.Length).TrimStart('\')
            $relSlash = $relPath -replace '\\', '/'

            $isExcludedPath = $false
            foreach ($skipPath in $normalizedSkipSet) {
                if ([string]::Equals($relPath, $skipPath, [System.StringComparison]::OrdinalIgnoreCase) -or
                    $relPath.StartsWith($skipPath + '\', [System.StringComparison]::OrdinalIgnoreCase)) {
                    $isExcludedPath = $true
                    break
                }
            }
            if ($isExcludedPath) {
                continue
            }

            $entryInfo = $null
            try {
                $operationCount++
                $entryInfo = Get-Item -LiteralPath $entryNorm -Force -ErrorAction Stop
            } catch {
                $unreadable.Add("${entryNorm}: $($_.Exception.Message)")
                continue
            }

            if (Test-ReparseOrSymlink -Item $entryInfo) {
                continue
            }

            if ($entryInfo.PSIsContainer) {
                $queue.Enqueue($entryNorm)
            } else {
                $fileCount++
                if ($fileCount -ge $fileLimit) {
                    $limitReached = $true
                    $limitReason = "file limit 50000 reached"
                    break
                }
                $name = $entryInfo.Name
                $ext = $entryInfo.Extension.ToLowerInvariant()
                $isSensitive = (
                    ($name -match '^\.env(\..+)?$' -and $name -ne '.env.example') -or
                    ($ext -in @('.pem', '.key', '.pfx', '.p12', '.keystore', '.jks')) -or
                    ($name -match '(secret|credential|api[-_]?key|token)' -and ($ext -in @('.json', '.txt', '.env', '.yml', '.yaml')))
                )
                if ($isSensitive) {
                    $sensitive.Add($relSlash)
                }
            }
        }
    }

    return [PSCustomObject]@{
        Sensitive  = $sensitive.ToArray()
        Unreadable = $unreadable.ToArray()
        Incomplete = $limitReached
        IncompleteReason = $limitReason
        DirectoryCount = $directoryCount
        FileCount = $fileCount
        OperationCount = $operationCount
    }
}

function Get-TrackedGitState {
    <#
    .SYNOPSIS
        Classifies the production Git diff exit codes; 0 is clean and 1 is changed.
        Any other exit code is an inspection failure and fails closed.
    #>
    param(
        [Parameter(Mandatory = $true)][int]$UnstagedExitCode,
        [Parameter(Mandatory = $true)][int]$StagedExitCode
    )

    if (($UnstagedExitCode -notin @(0, 1)) -or ($StagedExitCode -notin @(0, 1))) {
        throw "Git inspection error: unexpected diff exit codes (unstaged=$UnstagedExitCode, staged=$StagedExitCode)."
    }
    if ($UnstagedExitCode -eq 0 -and $StagedExitCode -eq 0) {
        return "no tracked staged or unstaged changes"
    }
    if ($UnstagedExitCode -eq 1 -and $StagedExitCode -eq 1) {
        return "both staged and unstaged tracked changes"
    }
    if ($UnstagedExitCode -eq 1) {
        return "unstaged tracked changes"
    }
    return "staged tracked changes"
}

function Invoke-Native {
    <#
    .SYNOPSIS
        Executes a native command and captures mixed stdout/stderr on PS 5.1 and 7+.
    .OUTPUTS
        PSCustomObject with Output (string[]) and ExitCode (int).
    .NOTES
        Temporarily neutralizes PowerShell native-stderr promotion where available.
        The caller's LASTEXITCODE value is restored in the caller scope.
    #>
    param(
        [Parameter(Mandatory = $true)][string]$FilePath,
        [string[]]$ArgumentList = @()
    )

    $previousEap = $ErrorActionPreference
    $previousNativePreference = $null
    $hadNativePreference = $false
    $previousExitCode = $null
    $hadPreviousExitCode = $false

    try {
        $previousExitVariable = Get-Variable -Name LASTEXITCODE -Scope 1 -ErrorAction SilentlyContinue
        if ($null -ne $previousExitVariable) {
            $hadPreviousExitCode = $true
            $previousExitCode = $previousExitVariable.Value
        }
    } catch { }

    try {
        $nativePreferenceVariable = Get-Variable -Name PSNativeCommandUseErrorActionPreference -ErrorAction SilentlyContinue
        if ($null -ne $nativePreferenceVariable) {
            $hadNativePreference = $true
            $previousNativePreference = $nativePreferenceVariable.Value
            $PSNativeCommandUseErrorActionPreference = $false
        }
    } catch { }

    $ErrorActionPreference = 'Continue'
    $output = New-Object 'System.Collections.Generic.List[string]'
    $exitCode = -1

    try {
        $rawOutput = & $FilePath @ArgumentList 2>&1
        $exitCode = $LASTEXITCODE
        foreach ($item in @($rawOutput)) {
            if ($null -eq $item) { continue }
            if ($item -is [System.Management.Automation.ErrorRecord]) {
                $output.Add($item.ToString())
            } else {
                $output.Add([string]$item)
            }
        }
    } catch {
        $exitCode = -1
        $output.Add($_.Exception.Message)
    } finally {
        $ErrorActionPreference = $previousEap
        if ($hadNativePreference) {
            $PSNativeCommandUseErrorActionPreference = $previousNativePreference
        }
        if ($hadPreviousExitCode) {
            try {
                Set-Variable -Name LASTEXITCODE -Value $previousExitCode -Scope 1 -Force
            } catch { }
        } else {
            try {
                Remove-Variable -Name LASTEXITCODE -Scope 1 -ErrorAction SilentlyContinue
            } catch { }
        }
    }

    return [PSCustomObject]@{
        Output = $output.ToArray()
        ExitCode = [int]$exitCode
    }
}

$preflightHardFailures = New-Object 'System.Collections.Generic.List[string]'
$preflightWarnings = New-Object 'System.Collections.Generic.List[string]'
$toCreateFiles = New-Object 'System.Collections.Generic.List[string]'
$toSkipFiles = New-Object 'System.Collections.Generic.List[string]'
$legacyReadmePreserved = $false
$rootNorm = Normalize-ComparablePath -PathValue $currentDir
if ([string]::IsNullOrWhiteSpace($rootNorm)) {
    throw "Internal error: rootNorm is empty. Aborting before workspace operations."
}
if (-not (Test-Path -LiteralPath $rootNorm -PathType Container)) {
    throw "Internal error: rootNorm is not an existing directory: $rootNorm"
}

Write-Host "=== 1. PREFLIGHT (READ-ONLY) ===" -ForegroundColor Cyan

# A. Validate all embedded templates before inspecting or changing the workspace.
foreach ($relPath in $plannedTargets) {
    if (-not $fileContents.ContainsKey($relPath)) {
        $preflightHardFailures.Add("Missing embedded template: $relPath")
        continue
    }
    if (-not (Test-ContentValidity -RelPath $relPath -Text $fileContents[$relPath])) {
        $preflightHardFailures.Add("Embedded template failed content validation: $relPath")
    }
}
foreach ($extraKey in $fileContents.Keys) {
    if ($plannedTargets -notcontains $extraKey) {
        $preflightHardFailures.Add("Embedded template has no planned target: $extraKey")
    }
}

# B. Verify exact workspace folder and exact Git root.
if ($currentFolderName -cne $expectedFolderName) {
    $preflightHardFailures.Add("Folder mismatch: current folder '$currentFolderName' ($currentDir); expected '$expectedFolderName'.")
} else {
    Write-Host "[PASS] Workspace folder: $currentDir" -ForegroundColor Green
}

$gitCmd = Get-Command git -CommandType Application -ErrorAction SilentlyContinue
if ($null -eq $gitCmd) {
    $preflightHardFailures.Add("Git CLI is not available in PATH.")
} else {
    $gitVersion = Invoke-Native -FilePath $gitCmd.Path -ArgumentList @('--version')
    if ($gitVersion.ExitCode -ne 0) {
        $preflightHardFailures.Add("git --version failed (exit $($gitVersion.ExitCode)): $($gitVersion.Output -join ' ')")
    } else {
        $inside = Invoke-Native -FilePath $gitCmd.Path -ArgumentList @('rev-parse', '--is-inside-work-tree')
        if ($inside.ExitCode -ne 0 -or $inside.Output.Count -eq 0 -or $inside.Output[0].Trim() -cne 'true') {
            $preflightHardFailures.Add("Current directory is not inside a Git work tree.")
        }

        $repoTop = Invoke-Native -FilePath $gitCmd.Path -ArgumentList @('rev-parse', '--show-toplevel')
        if ($repoTop.ExitCode -ne 0 -or $repoTop.Output.Count -eq 0) {
            $preflightHardFailures.Add("git rev-parse --show-toplevel failed (exit $($repoTop.ExitCode)): $($repoTop.Output -join ' ')")
        } else {
            $repoTopNorm = Normalize-ComparablePath -PathValue (($repoTop.Output -join "`n").Trim())
            if (-not [string]::Equals($repoTopNorm, $rootNorm, [System.StringComparison]::OrdinalIgnoreCase)) {
                $preflightHardFailures.Add("Git root mismatch: workspace '$rootNorm'; Git root '$repoTopNorm'.")
            } else {
                Write-Host "[PASS] Git root: $repoTopNorm" -ForegroundColor Green
            }
        }

        $branch = Invoke-Native -FilePath $gitCmd.Path -ArgumentList @('symbolic-ref', '--short', '-q', 'HEAD')
        if ($branch.ExitCode -ne 0 -or $branch.Output.Count -eq 0) {
            $preflightHardFailures.Add("Unable to resolve the current branch; detached HEAD is not allowed.")
        } elseif ($branch.Output[0].Trim() -cne 'main') {
            $preflightHardFailures.Add("Current branch '$($branch.Output[0].Trim())' is not 'main'.")
        } else {
            Write-Host "[PASS] Git branch: main" -ForegroundColor Green
        }

        $origin = Invoke-Native -FilePath $gitCmd.Path -ArgumentList @('remote', 'get-url', 'origin')
        if ($origin.ExitCode -ne 0 -or $origin.Output.Count -eq 0) {
            $preflightHardFailures.Add("Git origin 'origin' is missing or cannot be read.")
        } else {
            $originUrl = ($origin.Output -join "`n").Trim()
            $originIdentity = ConvertTo-GitOriginIdentity -RemoteUrl $originUrl
            if ($null -eq $originIdentity -or $originIdentity.Identity -ne "aaltopg/ADHAM-LAB-11") {
                $redacted = Redact-GitRemote -RemoteUrl $originUrl
                $preflightHardFailures.Add("Git origin mismatch: $redacted")
            } else {
                Write-Host "[PASS] Git origin: aaltopg/ADHAM-LAB-11 ($($originIdentity.ConnectionType); local configuration validation only)" -ForegroundColor Green
            }
        }

        $unstaged = Invoke-Native -FilePath $gitCmd.Path -ArgumentList @('--no-optional-locks', '--ignore-submodules=none', '-c', 'diff.autoRefreshIndex=false', '-c', 'diff.ignoreSubmodules=none', 'diff', '--quiet')
        $staged = Invoke-Native -FilePath $gitCmd.Path -ArgumentList @('--no-optional-locks', '--ignore-submodules=none', '-c', 'diff.autoRefreshIndex=false', '-c', 'diff.ignoreSubmodules=none', 'diff', '--cached', '--quiet')
        $gitDirtyCheckFailed = $false

        if ($unstaged.ExitCode -eq 0) {
            $hasUnstaged = $false
        } elseif ($unstaged.ExitCode -eq 1) {
            $hasUnstaged = $true
        } else {
            $hasUnstaged = $false
            $gitDirtyCheckFailed = $true
            $preflightHardFailures.Add("Unable to check unstaged tracked changes: git diff --quiet exited $($unstaged.ExitCode): $($unstaged.Output -join ' ')")
        }

        if ($staged.ExitCode -eq 0) {
            $hasStaged = $false
        } elseif ($staged.ExitCode -eq 1) {
            $hasStaged = $true
        } else {
            $hasStaged = $false
            $gitDirtyCheckFailed = $true
            $preflightHardFailures.Add("Unable to check staged tracked changes: git diff --cached --quiet exited $($staged.ExitCode): $($staged.Output -join ' ')")
        }
        if ($hasUnstaged -or $hasStaged) {
            $dirtyParts = New-Object 'System.Collections.Generic.List[string]'
            if ($hasStaged) { $dirtyParts.Add("staged tracked changes") }
            if ($hasUnstaged) { $dirtyParts.Add("unstaged tracked changes") }
            $dirtyText = $dirtyParts -join " and "
            if ($Apply) {
                $preflightHardFailures.Add("Apply blocked by dirty tracked worktree: $dirtyText.")
            } else {
                $preflightWarnings.Add("DryRun detected $dirtyText; -Apply would be blocked.")
            }
        }
    }
}

# C. Check every directory target and every ancestor before creating anything.
$allDirectoryPaths = New-Object 'System.Collections.Generic.HashSet[string]' ([System.StringComparer]::OrdinalIgnoreCase)
foreach ($relDir in $dirs) {
    $fullDir = [System.IO.Path]::GetFullPath((Join-Path -Path $currentDir -ChildPath $relDir))
    $ancestors = Get-PathAncestorsWithinRoot -RootNorm $rootNorm -Path $fullDir
    if ($null -eq $ancestors) {
        $preflightHardFailures.Add("Directory path escapes workspace root: $relDir")
        continue
    }
    foreach ($ancestor in $ancestors) { [void]$allDirectoryPaths.Add($ancestor) }
}
foreach ($relFile in $plannedTargets) {
    $fullFile = [System.IO.Path]::GetFullPath((Join-Path -Path $currentDir -ChildPath $relFile))
    $parentPath = Split-Path -Parent $fullFile
    $ancestors = Get-PathAncestorsWithinRoot -RootNorm $rootNorm -Path $parentPath
    if ($null -eq $ancestors) {
        $preflightHardFailures.Add("File parent path escapes workspace root: $relFile")
        continue
    }
    foreach ($ancestor in $ancestors) { [void]$allDirectoryPaths.Add($ancestor) }
}

foreach ($dirPath in $allDirectoryPaths) {
    if (Test-Path -LiteralPath $dirPath) {
        try { $dirItem = Get-Item -LiteralPath $dirPath -Force -ErrorAction Stop }
        catch { $preflightHardFailures.Add("Cannot inspect directory ancestor '$dirPath': $($_.Exception.Message)"); continue }
        if (Test-ReparseOrSymlink -Item $dirItem) {
            $preflightHardFailures.Add("ReparsePoint/symlink in required directory path; refusing to traverse or write: $dirPath")
        } elseif (-not $dirItem.PSIsContainer) {
            $preflightHardFailures.Add("Required directory path is occupied by a file: $dirPath")
        }
    }
}

# D. Validate every existing target. Any invalid, empty, directory, or linked target is a hard stop.
foreach ($relPath in $plannedTargets) {
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path -Path $currentDir -ChildPath $relPath))
    if (-not (Test-Path -LiteralPath $fullPath)) {
        $toCreateFiles.Add($relPath)
        continue
    }
    try { $item = Get-Item -LiteralPath $fullPath -Force -ErrorAction Stop }
    catch { $preflightHardFailures.Add("Cannot inspect target '$relPath': $($_.Exception.Message)"); continue }
    if (Test-ReparseOrSymlink -Item $item) {
        $preflightHardFailures.Add("Target is a ReparsePoint/symlink; refusing to follow: $relPath")
        continue
    }
    if ($item.PSIsContainer) {
        $preflightHardFailures.Add("Target path exists as a directory, not a file: $relPath")
        continue
    }
    if ($item.Length -le 0) {
        $preflightHardFailures.Add("Existing target is empty (0 bytes); preserved untouched: $relPath")
        continue
    }
    try {
        $existingBytes = [System.IO.File]::ReadAllBytes($fullPath)
    } catch {
        $preflightHardFailures.Add("Cannot read existing target '$relPath': $($_.Exception.Message)")
        continue
    }
    if ($relPath -ceq "README.md" -and (Test-LegacyReadmeBytes -DiskBytes $existingBytes)) {
        $legacyReadmePreserved = $true
        $toSkipFiles.Add($relPath)
        continue
    }
    $canonicalText = ConvertTo-CanonicalTemplateText -Text $fileContents[$relPath]
    if (-not (Test-ContentValidity -RelPath $relPath -Text $canonicalText)) {
        $preflightHardFailures.Add("Embedded template failed canonical content validation; preserved untouched: $relPath")
        continue
    }
    if (-not (Test-TemplateDiskBytes -RelPath $relPath -DiskBytes $existingBytes)) {
        $preflightHardFailures.Add("Existing target differs byte-for-byte from the canonical UTF-8 template; preserved untouched: $relPath")
        continue
    }
    $toSkipFiles.Add($relPath)
}

# E. Safe, non-following workspace scan for symlink/reparse exclusions and sensitive-file warnings.
$scanResult = Scan-WorkspaceSafely -RootDir $currentDir -SkipRelDirs $excludedHeavyDirs
if ($scanResult.Unreadable.Count -gt 0) {
    foreach ($u in $scanResult.Unreadable) { $preflightHardFailures.Add("Workspace scan could not safely inspect: $u") }
}
if ($scanResult.Incomplete) {
    $preflightHardFailures.Add("Workspace safety scan was incomplete and cannot authorize setup: $($scanResult.IncompleteReason); directories=$($scanResult.DirectoryCount), files=$($scanResult.FileCount), operations=$($scanResult.OperationCount). Reduce the workspace scan scope or raise limits only after review, then retry.")
}
foreach ($s in $scanResult.Sensitive) {
    $preflightWarnings.Add("Filename-based heuristic detection: potential sensitive filename detected: $s")
}

if ($preflightHardFailures.Count -gt 0) {
    Write-Host "`nPREFLIGHT HARD FAILURE — NO FILES OR DIRECTORIES WERE CREATED." -ForegroundColor Red
    foreach ($failure in $preflightHardFailures) { Write-Host "  [FAIL] $failure" -ForegroundColor Red }
    Write-Host "Final Status: FAIL" -ForegroundColor Red
    exit 1
}

Write-Host "[PASS] All preflight gates passed. No workspace changes have been made." -ForegroundColor Green
if ($preflightWarnings.Count -gt 0) {
    Write-Host "Warnings:" -ForegroundColor Yellow
    foreach ($warning in $preflightWarnings) { Write-Host "  [WARN] $warning" -ForegroundColor Yellow }
}

# F. Plan output. DryRun is the default; only -Apply may write.
Write-Host "`n=== 2. EXECUTION PLAN ===" -ForegroundColor Cyan
Write-Host "Directories to verify/create ($($dirs.Count)):" -ForegroundColor Gray
foreach ($d in $dirs) { Write-Host "  [DIR ] $d" -ForegroundColor DarkGray }
Write-Host "New files to create ($($toCreateFiles.Count)):" -ForegroundColor Green
foreach ($c in $toCreateFiles) { Write-Host "  [CREATE] $c" -ForegroundColor Green }
Write-Host "Valid existing files to preserve ($($toSkipFiles.Count)):" -ForegroundColor Yellow
foreach ($k in $toSkipFiles) { Write-Host "  [PRESERVE] $k" -ForegroundColor Yellow }

if (-not $Apply) {
    Write-Host "`nDRY RUN COMPLETE — read-only preview. No directories or files were created." -ForegroundColor Cyan
    Write-Host "To execute this exact plan after review, rerun with -Apply (and optionally -Yes)." -ForegroundColor Cyan
    Write-Host "Final Status: DRY-RUN PASS" -ForegroundColor Green
    exit 0
}

if (-not $Yes) {
    $confirmation = Read-Host "`nType YES to create only missing directories/files. Existing files will never be overwritten"
    if ($confirmation -cne "YES") {
        Write-Host "Cancelled. No write operations were performed." -ForegroundColor Yellow
        Write-Host "Final Status: CANCELLED" -ForegroundColor Yellow
        exit 0
    }
}

# Recheck path blockers immediately before first write to reduce TOCTOU exposure.
# These reparse-point checks are mandatory but best-effort; they are not race-proof
# against a concurrently hostile local process.
foreach ($dirPath in $allDirectoryPaths) {
    if (Test-Path -LiteralPath $dirPath) {
        $check = Get-Item -LiteralPath $dirPath -Force -ErrorAction Stop
        if ((Test-ReparseOrSymlink -Item $check) -or (-not $check.PSIsContainer)) {
            throw "Pre-write safety recheck failed at required directory path: $dirPath"
        }
    }
}
foreach ($relPath in $plannedTargets) {
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path $currentDir $relPath))
    $parentPath = Split-Path -Parent $fullPath
    $ancestors = Get-PathAncestorsWithinRoot -RootNorm $rootNorm -Path $parentPath
    if ($null -eq $ancestors) {
        throw "Pre-write parent path escapes workspace root: $relPath"
    }
    foreach ($ancestor in $ancestors) {
        if ($ancestor -eq $rootNorm) { continue }
        if (Test-Path -LiteralPath $ancestor) {
            $check = Get-Item -LiteralPath $ancestor -Force -ErrorAction Stop
            if ((Test-ReparseOrSymlink -Item $check) -or (-not $check.PSIsContainer)) {
                throw "Pre-write ancestor safety recheck failed: $ancestor"
            }
        }
    }
}

try {
    # C9: track every created object before later operations can fail.
$script:createdDirs = New-Object 'System.Collections.Generic.List[string]'
$script:verifiedCreatedDirs = New-Object 'System.Collections.Generic.List[string]'
$script:unverifiedCreatedDirs = New-Object 'System.Collections.Generic.List[string]'
$script:createdFiles = New-Object 'System.Collections.Generic.List[string]'
$script:incompleteFiles = New-Object 'System.Collections.Generic.List[string]'
$script:tempFiles = New-Object 'System.Collections.Generic.List[object]'
$script:tempInvocationId = [Guid]::NewGuid().ToString("N")

# Recheck tracked Git state after confirmation and immediately before the first write.
    # Exit 1 means dirty; any other nonzero exit is an inspection failure. Disable index refresh
    # so this read-only guard cannot update .git/index metadata.
    $preWriteGit = Get-Command git -CommandType Application -ErrorAction Stop
    $preWriteUnstaged = Invoke-Native -FilePath $preWriteGit.Path -ArgumentList @('--no-optional-locks', '--ignore-submodules=none', '-c', 'diff.autoRefreshIndex=false', '-c', 'diff.ignoreSubmodules=none', 'diff', '--quiet')
    $preWriteStaged = Invoke-Native -FilePath $preWriteGit.Path -ArgumentList @('--no-optional-locks', '--ignore-submodules=none', '-c', 'diff.autoRefreshIndex=false', '-c', 'diff.ignoreSubmodules=none', 'diff', '--cached', '--quiet')
    $preWriteTrackedState = Get-TrackedGitState -UnstagedExitCode $preWriteUnstaged.ExitCode -StagedExitCode $preWriteStaged.ExitCode
    if ($preWriteTrackedState -ne "no tracked staged or unstaged changes") {
        throw "Pre-write Git safety check rejected tracked state '$preWriteTrackedState' after confirmation. No setup writes were started; restore a clean tracked worktree and rerun."
    }

    # Revalidate branch identity after confirmation, immediately before any write.
    # The workspace must still be on main; a clean alternate branch is not authorized.
    $preWriteBranch = Invoke-Native -FilePath $preWriteGit.Path -ArgumentList @('symbolic-ref', '--short', '-q', 'HEAD')
    if ($preWriteBranch.ExitCode -ne 0 -or $preWriteBranch.Output.Count -eq 0) {
        throw "Pre-write Git branch inspection failed (exit $($preWriteBranch.ExitCode)): $($preWriteBranch.Output -join ' ')"
    }
    $preWriteBranchName = $preWriteBranch.Output[0].Trim()
    if ($preWriteBranchName -cne 'main') {
        throw "Pre-write Git safety check rejected branch '$preWriteBranchName'; expected 'main'. No setup writes were started."
    }
    
    
} catch {
    Write-Host "`n[FATAL] Pre-write safety checks failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "Final Status: FAIL" -ForegroundColor Red
    exit 99
}

function Invoke-VerifiedTempCleanup {
    foreach ($tempRecord in $script:tempFiles) {
        if (-not (Test-Path -LiteralPath $tempRecord.Path)) {
            continue
        }

        try {
            $tempItem = Get-Item -LiteralPath $tempRecord.Path -Force -ErrorAction Stop
            if ((Test-ReparseOrSymlink -Item $tempItem) -or $tempItem.PSIsContainer) {
                Write-Host "  [UNTRUSTED TEMP] $($tempRecord.Path)" -ForegroundColor Red
                continue
            }

            $tempBytes = [System.IO.File]::ReadAllBytes($tempRecord.Path)
            $tempSha = Get-Sha256Hex -Bytes $tempBytes
            if ($tempBytes.Length -ne $tempRecord.Length -or
                -not [string]::Equals($tempSha, $tempRecord.Sha256, [System.StringComparison]::OrdinalIgnoreCase)) {
                Write-Host "  [UNTRUSTED TEMP] $($tempRecord.Path)" -ForegroundColor Red
                continue
            }
            $creationDeltaSeconds = [Math]::Abs(
                ($tempItem.CreationTimeUtc - $tempRecord.CreatedUtc).TotalSeconds
            )
            if ($creationDeltaSeconds -gt 5) {
                Write-Host "  [UNTRUSTED TEMP] $($tempRecord.Path) (creation timestamp mismatch)" -ForegroundColor Red
                continue
            }

            [System.IO.File]::Delete($tempRecord.Path)
            Write-Host "  [REMOVED TEMP] $($tempRecord.Path)" -ForegroundColor Yellow
        } catch {
            Write-Host "  [TEMP CLEANUP FAILED] $($tempRecord.Path): $($_.Exception.Message)" -ForegroundColor Red
        }
    }
}

try {
    Write-Host "`n=== 3. SAFE WRITE ===" -ForegroundColor Cyan

    # C7: ensure required directories in parent-first order. This avoids relying
    # on implicit parent creation and fails closed if a path becomes a file.
    $orderedDirectoryPaths = @($allDirectoryPaths | Sort-Object { $_.Length }, { $_ })
    foreach ($directoryPath in $orderedDirectoryPaths) {
        if ([string]::Equals($directoryPath, $rootNorm, [System.StringComparison]::OrdinalIgnoreCase)) {
            continue
        }

        if (Test-Path -LiteralPath $directoryPath) {
            $existingDirectory = Get-Item -LiteralPath $directoryPath -Force -ErrorAction Stop
            if ((Test-ReparseOrSymlink -Item $existingDirectory) -or (-not $existingDirectory.PSIsContainer)) {
                throw "Pre-write safety: required directory path is not a safe directory: $directoryPath"
            }
            continue
        }

        $parentDirectory = [System.IO.Directory]::GetParent($directoryPath)
        if ($null -eq $parentDirectory -or -not (Test-Path -LiteralPath $parentDirectory.FullName -PathType Container)) {
            throw "Pre-write safety: parent directory is missing: $directoryPath"
        }
        $parentItem = Get-Item -LiteralPath $parentDirectory.FullName -Force -ErrorAction Stop
        if (Test-ReparseOrSymlink -Item $parentItem) {
            throw "Pre-write safety: parent directory is a ReparsePoint: $($parentDirectory.FullName)"
        }

        # No -Force: parent exists, and an unexpected race should fail closed.
        New-Item -ItemType Directory -Path $directoryPath -ErrorAction Stop | Out-Null
        $relativeDirectory = $directoryPath.Substring($rootNorm.Length).TrimStart('\', '/')
        $script:createdDirs.Add($relativeDirectory)
        $script:unverifiedCreatedDirs.Add($relativeDirectory)

        $createdDirectoryItem = Get-Item -LiteralPath $directoryPath -Force -ErrorAction Stop
        if ((Test-ReparseOrSymlink -Item $createdDirectoryItem) -or (-not $createdDirectoryItem.PSIsContainer)) {
            throw "Immediately after creation, required directory is unsafe or a ReparsePoint: $directoryPath"
        }
        [void]$script:unverifiedCreatedDirs.Remove($relativeDirectory)
        $script:verifiedCreatedDirs.Add($relativeDirectory)
        Write-Host "[CREATED DIR] $relativeDirectory" -ForegroundColor Green
    }

    function Write-NewFileStrict {
        param(
            [Parameter(Mandatory=$true)][string]$RelPath,
            [Parameter(Mandatory=$true)][string]$Content
        )

        $canonicalText = ConvertTo-CanonicalTemplateText -Text $Content
        if (-not (Test-ContentValidity -RelPath $RelPath -Text $canonicalText)) {
            throw "Embedded content failed validation immediately before write: $RelPath"
        }

        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
        $canonicalBytes = $utf8NoBom.GetBytes($canonicalText)
        $canonicalSha = Get-Sha256Hex -Bytes $canonicalBytes

        $full = [System.IO.Path]::GetFullPath((Join-Path -Path $currentDir -ChildPath $RelPath))
        $parent = Split-Path -Parent $full
        $parentItem = Get-Item -LiteralPath $parent -Force -ErrorAction Stop
        if ((Test-ReparseOrSymlink -Item $parentItem) -or (-not $parentItem.PSIsContainer)) {
            throw "Unsafe parent directory immediately before write: $RelPath"
        }

        if (Test-Path -LiteralPath $full) {
            throw "CreateNew refused to overwrite a path that appeared during execution: $RelPath. Stop and re-run preflight."
        }

        $tempName = ".$([System.IO.Path]::GetFileName($full)).$($script:tempInvocationId).tmp"
        $tempFull = [System.IO.Path]::Combine($parent, $tempName)
        $stream = $null
        $writer = $null
        $tempRecord = $null

        try {
            $stream = [System.IO.File]::Open(
                $tempFull,
                [System.IO.FileMode]::CreateNew,
                [System.IO.FileAccess]::Write,
                [System.IO.FileShare]::None
            )

            $tempRecord = [PSCustomObject]@{
                Path        = $tempFull
                FinalPath   = $full
                CreatedUtc  = [System.DateTime]::UtcNow
                Length      = $canonicalBytes.Length
                Sha256      = $canonicalSha
            }
            $script:tempFiles.Add($tempRecord)
            $script:incompleteFiles.Add($RelPath)

            $tempItem = Get-Item -LiteralPath $tempFull -Force -ErrorAction Stop
            $tempRecord.CreatedUtc = $tempItem.CreationTimeUtc
            if ((Test-ReparseOrSymlink -Item $tempItem) -or $tempItem.PSIsContainer) {
                throw "Immediately after temp creation, temp path is a ReparsePoint or wrong object type: $RelPath"
            }

            $writer = New-Object System.IO.StreamWriter($stream, $utf8NoBom)
            $writer.Write($canonicalText)
            $writer.Flush()

            if ($stream -is [System.IO.FileStream]) {
                $stream.Flush($true)
            }

            $writer.Dispose()
            $writer = $null
            $stream.Dispose()
            $stream = $null

            $closedTemp = Get-Item -LiteralPath $tempFull -Force -ErrorAction Stop
            if ((Test-ReparseOrSymlink -Item $closedTemp) -or $closedTemp.PSIsContainer) {
                throw "Temp file became a reparse point or wrong object type before move: $RelPath"
            }

            $tempBytes = [System.IO.File]::ReadAllBytes($tempFull)
            $tempSha = Get-Sha256Hex -Bytes $tempBytes
            if ($tempBytes.Length -ne $canonicalBytes.Length -or
                -not [string]::Equals($tempSha, $canonicalSha, [System.StringComparison]::OrdinalIgnoreCase)) {
                throw "Temp file integrity verification failed before move: $RelPath"
            }

            if (Test-Path -LiteralPath $full) {
                throw "Destination appeared during execution; no overwrite was performed: $RelPath"
            }

            $parentItem = Get-Item -LiteralPath $parent -Force -ErrorAction Stop
            if ((Test-ReparseOrSymlink -Item $parentItem) -or (-not $parentItem.PSIsContainer)) {
                throw "Destination parent became unsafe before move: $RelPath"
            }

            try {
                [System.IO.File]::Move($tempFull, $full)
            } catch [System.IO.IOException] {
                if (Test-Path -LiteralPath $full) {
                    throw "Move refused because the destination appeared or is occupied; no overwrite was performed: $RelPath"
                }
                throw
            } catch [System.UnauthorizedAccessException] {
                throw "Move failed because access was denied; no overwrite was attempted: $RelPath"
            }

            [void]$script:incompleteFiles.Remove($RelPath)
            $script:createdFiles.Add($RelPath)
            Write-Host "[CREATED FILE] $RelPath" -ForegroundColor Green
        } finally {
            if ($null -ne $writer) {
                try { $writer.Dispose() } catch { }
            }
            if ($null -ne $stream) {
                try { $stream.Dispose() } catch { }
            }
        }
    }

foreach ($relPath in $plannedTargets) {
    if ($toCreateFiles.Contains($relPath)) {
        Write-NewFileStrict -RelPath $relPath -Content $fileContents[$relPath]
    } else {
        Write-Host "[PRESERVED] $relPath" -ForegroundColor Yellow
    }
}

# G. Independent post-setup audit: every declared directory and every planned file.
Write-Host "`n=== 4. POST-SETUP AUDIT ===" -ForegroundColor Cyan
$auditErrors = New-Object 'System.Collections.Generic.List[string]'

foreach ($requiredPath in $allDirectoryPaths) {
    if ([string]::Equals($requiredPath, $rootNorm, [System.StringComparison]::OrdinalIgnoreCase)) {
        continue
    }
    if (-not (Test-Path -LiteralPath $requiredPath)) {
        $relativeRequired = $requiredPath.Substring($rootNorm.Length).TrimStart('\', '/')
        $auditErrors.Add("Missing required directory or ancestor: $relativeRequired"); continue
    }
    $requiredItem = Get-Item -LiteralPath $requiredPath -Force -ErrorAction Stop
    if ((Test-ReparseOrSymlink -Item $requiredItem) -or (-not $requiredItem.PSIsContainer)) {
        $relativeRequired = $requiredPath.Substring($rootNorm.Length).TrimStart('\', '/')
        $auditErrors.Add("Required directory or ancestor is wrong type or ReparsePoint: $relativeRequired"); continue
    }
}

foreach ($relDir in $dirs) {
    $fullDir = [System.IO.Path]::GetFullPath((Join-Path -Path $currentDir -ChildPath $relDir))
    if (-not (Test-Path -LiteralPath $fullDir)) {
        $auditErrors.Add("Missing directory: $relDir"); continue
    }
    $dirItem = Get-Item -LiteralPath $fullDir -Force -ErrorAction Stop
    if ((Test-ReparseOrSymlink -Item $dirItem) -or (-not $dirItem.PSIsContainer)) {
        $auditErrors.Add("Directory missing, wrong type, or ReparsePoint: $relDir"); continue
    }
    Write-Host "[DIR AUDIT OK] $relDir" -ForegroundColor Green
}
foreach ($relPath in $plannedTargets) {
    $fullPath = [System.IO.Path]::GetFullPath((Join-Path -Path $currentDir -ChildPath $relPath))
    if (-not (Test-Path -LiteralPath $fullPath)) {
        $auditErrors.Add("Missing target file: $relPath"); continue
    }
    $item = Get-Item -LiteralPath $fullPath -Force -ErrorAction Stop
    if ((Test-ReparseOrSymlink -Item $item) -or $item.PSIsContainer) {
        $auditErrors.Add("Target has wrong type or is ReparsePoint: $relPath"); continue
    }
    if ($item.Length -le 0) {
        $auditErrors.Add("Target is empty (0 bytes): $relPath"); continue
    }
    try {
        $diskBytes = [System.IO.File]::ReadAllBytes($fullPath)
    } catch {
        $auditErrors.Add("Cannot read target for exact audit: $relPath ($($_.Exception.Message))"); continue
    }
    $readmeAuditPassed = $false
    if ($relPath -ceq "README.md" -and $legacyReadmePreserved) {
        $readmeAuditPassed = Test-LegacyReadmeBytes -DiskBytes $diskBytes
    } else {
        $readmeAuditPassed = Test-TemplateDiskBytes -RelPath $relPath -DiskBytes $diskBytes
    }
    if (-not $readmeAuditPassed) {
        $auditErrors.Add("On-disk bytes differ from the expected canonical template or preserved legacy README: $relPath"); continue
    }
    Write-Host "[FILE AUDIT OK] $relPath ($($item.Length) bytes)" -ForegroundColor Green
}

Write-Host "`nPOST-SETUP SUMMARY:" -ForegroundColor Cyan
Write-Host "  Created files: $($script:createdFiles.Count)" -ForegroundColor Gray
Write-Host "  Preserved files: $($toSkipFiles.Count)" -ForegroundColor Gray
Write-Host "  Created directories: $($script:createdDirs.Count)" -ForegroundColor Gray
Write-Host "  Verified created directories: $($script:verifiedCreatedDirs.Count)" -ForegroundColor Gray
Write-Host "  Unverified created directories: $($script:unverifiedCreatedDirs.Count)" -ForegroundColor Gray

if ($auditErrors.Count -gt 0) {
    Write-Host "`nPOST-SETUP AUDIT FAILED:" -ForegroundColor Red
    foreach ($e in $auditErrors) { Write-Host "  [FAIL] $e" -ForegroundColor Red }
    throw "Post-setup audit failed. Review the audit errors above."
}

# H. Git read-only snapshot. Check each native command's exit code.
Write-Host "`n=== 5. GIT READ-ONLY SNAPSHOT ===" -ForegroundColor Cyan
$gitCommand = Get-Command git -CommandType Application -ErrorAction Stop
$status = Invoke-Native -FilePath $gitCommand.Path -ArgumentList @('--no-optional-locks', 'status', '--porcelain=v1', '--untracked-files=all')
if ($status.ExitCode -ne 0) { throw "git status --no-optional-locks --porcelain=v1 --untracked-files=all failed (exit $($status.ExitCode)): $($status.Output -join ' ')" }
if ($status.Output.Count -gt 0) { $status.Output | ForEach-Object { Write-Host "  $_" } }
else { Write-Host "  (clean working tree)" -ForegroundColor Gray }

$origin = Invoke-Native -FilePath $gitCommand.Path -ArgumentList @('remote', 'get-url', 'origin')
if ($origin.ExitCode -ne 0 -or $origin.Output.Count -eq 0) {
    throw "Final Git inspection failed: origin URL could not be read (exit $($origin.ExitCode)): $($origin.Output -join ' ')"
}
$originUrl = ($origin.Output -join "`n").Trim()
$originIdentity = ConvertTo-GitOriginIdentity -RemoteUrl $originUrl
if ($null -eq $originIdentity -or $originIdentity.Identity -ne "aaltopg/ADHAM-LAB-11") {
    throw "Final Git inspection failed: origin identity is invalid or unavailable."
}
Write-Host "Origin (read-only): aaltopg/ADHAM-LAB-11 ($($originIdentity.ConnectionType))" -ForegroundColor Gray

$repoTopFinal = Invoke-Native -FilePath $gitCommand.Path -ArgumentList @('rev-parse', '--show-toplevel')
if ($repoTopFinal.ExitCode -ne 0 -or $repoTopFinal.Output.Count -eq 0) {
    throw "Final Git inspection failed: repository root could not be resolved (exit $($repoTopFinal.ExitCode)): $($repoTopFinal.Output -join ' ')"
}
$repoTopFinalNorm = Normalize-ComparablePath -PathValue ($repoTopFinal.Output -join "`n").Trim()
$rootMatchesFinal = [string]::Equals($repoTopFinalNorm, $rootNorm, [System.StringComparison]::OrdinalIgnoreCase)
if (-not $rootMatchesFinal) { throw "Final Git inspection failed: repository root does not match the selected workspace." }

$branchFinal = Invoke-Native -FilePath $gitCommand.Path -ArgumentList @('symbolic-ref', '--short', '-q', 'HEAD')
if ($branchFinal.ExitCode -ne 0 -or $branchFinal.Output.Count -eq 0) {
    throw "Final Git inspection failed: current branch could not be resolved (exit $($branchFinal.ExitCode)): $($branchFinal.Output -join ' ')"
}
$branchFinalName = $branchFinal.Output[0].Trim()

$unstagedFinal = Invoke-Native -FilePath $gitCommand.Path -ArgumentList @('--no-optional-locks', '--ignore-submodules=none', '-c', 'diff.autoRefreshIndex=false', '-c', 'diff.ignoreSubmodules=none', 'diff', '--quiet')
$stagedFinal = Invoke-Native -FilePath $gitCommand.Path -ArgumentList @('--no-optional-locks', '--ignore-submodules=none', '-c', 'diff.autoRefreshIndex=false', '-c', 'diff.ignoreSubmodules=none', 'diff', '--cached', '--quiet')
$trackedFinalState = Get-TrackedGitState -UnstagedExitCode $unstagedFinal.ExitCode -StagedExitCode $stagedFinal.ExitCode

$generatedUntracked = New-Object 'System.Collections.Generic.List[string]'
foreach ($statusLine in $status.Output) {
    if ($statusLine -match '^\?\?\s+(.+)$') {
        $untrackedPath = $Matches[1].Trim('"')
        $isGenerated = $false
        foreach ($createdFile in $script:createdFiles) {
            if ([string]::Equals($untrackedPath, $createdFile, [System.StringComparison]::OrdinalIgnoreCase)) {
                $isGenerated = $true
                break
            }
        }
        if ($isGenerated) { $generatedUntracked.Add($untrackedPath) }
    }
}

Write-Host "`nGIT FINAL SUMMARY:" -ForegroundColor Cyan
Write-Host "  Sanitized Git root match: $rootMatchesFinal" -ForegroundColor Gray
Write-Host "  Branch: $branchFinalName" -ForegroundColor Gray
Write-Host "  Canonical origin identity: $(if ($null -ne $originIdentity) { $originIdentity.Identity } else { '<rejected or unavailable>' })" -ForegroundColor Gray
Write-Host "  Tracked-change state: $trackedFinalState" -ForegroundColor Gray
if ($generatedUntracked.Count -gt 0) {
    Write-Host "  Untracked generated files: $($generatedUntracked -join ', ')" -ForegroundColor Yellow
} else {
    Write-Host "  Untracked generated files: none recorded" -ForegroundColor Gray
}

if ($trackedFinalState -ne "no tracked staged or unstaged changes") {
    throw "Final Git inspection found tracked changes ($trackedFinalState); PASS is not permitted."
}
if ($preflightWarnings.Count -gt 0) { Write-Host "`nFinal Status: WARNING (completed with non-blocking sensitive-file notices)" -ForegroundColor Yellow }
else { Write-Host "`nFinal Status: PASS" -ForegroundColor Green }
} catch {
    Write-Host "`n[FATAL] Execution failed: $($_.Exception.Message)" -ForegroundColor Red
    if ($script:tempFiles.Count -gt 0) {
        Write-Host "`nTEMP FILE RECOVERY — verifying ownership and integrity before cleanup:" -ForegroundColor Yellow
        Invoke-VerifiedTempCleanup
    }
    if ($script:createdDirs.Count -gt 0 -or $script:createdFiles.Count -gt 0) {
        Write-Host "`nPARTIAL STATE — created before failure (no rollback performed):" -ForegroundColor Yellow
        foreach ($directory in $script:createdDirs) {
            if ($script:verifiedCreatedDirs.Contains($directory)) {
                Write-Host "  [CREATED DIR VERIFIED] $directory" -ForegroundColor Yellow
            } elseif ($script:unverifiedCreatedDirs.Contains($directory)) {
                Write-Host "  [CREATED DIR UNVERIFIED] $directory" -ForegroundColor Red
            } else {
                Write-Host "  [CREATED DIR] $directory" -ForegroundColor Yellow
            }
        }
        foreach ($file in $script:createdFiles) {
            Write-Host "  [CREATED FILE] $file" -ForegroundColor Yellow
        }
        Write-Host "Inspect the workspace before retrying. No automatic rollback was performed." -ForegroundColor Yellow
    } elseif ($script:tempFiles.Count -eq 0) {
        Write-Host "No new files or directories were recorded before failure." -ForegroundColor Yellow
    }
    if ($script:incompleteFiles.Count -gt 0) {
        Write-Host "`nUNCOMPLETED TARGETS:" -ForegroundColor Red
        foreach ($file in $script:incompleteFiles) {
            Write-Host "  [INCOMPLETE] $file" -ForegroundColor Red
        }
    }
    Write-Host "Final Status: FAIL" -ForegroundColor Red
    exit 99
}
