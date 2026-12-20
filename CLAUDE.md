# CLAUDE.md — Steady Strides (`D:\Orca\NonProfitWebsite`)

## 1. Mandatory Startup & Prompt Rule (This Repo)
- **First read `.dev/agents/AGENTS.md`** (in a git worktree where `.dev/` is not present, read `D:\Orca\NonProfitWebsite\.dev\agents\AGENTS.md`).
- **All prompts sent out in this repo** (Kiro, Claude subagents, Codex workers, or background terminal runs) **MUST start at the top with:**
  `First read .dev/agents/AGENTS.md`
  followed by the required skills: **`ponytail`**, **`caveman`**, **`fast-sh` (`fastsh`)**, **`billion-context`** (plus **`frontend-design`** for UI/design tasks).
- **Mandatory Orca Messaging Rule (Dispatched Prompts):** Every outgoing prompt dispatched to a worker/worktree MUST instruct the agent to use the Orca messaging system (`orca orchestration send`) to message the coordinator/caller upon **completion**, **blockers/decisions**, or **any concerns / notable observations** it noticed (e.g. `orca orchestration send --to "<caller-handle>" --type status --subject "<TASK-ID>: <status>" --body "<summary, PR/branch, verification, concerns/observations>"`).
- **Project context status:** `.dev/context/CONTEXT.md` is currently a stub (no application code exists yet) and will be populated once actual implementation begins.

---

## 2. Opus + Haiku Subagent Architecture
Global settings (`~/.claude/settings.json`) enforce `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS=5`, `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH=1`, and `CLAUDE_CODE_SUBAGENT_MODEL=haiku`. Follow this topology strictly:

### Role Split
- **Opus (Supervisor — this session):**
  - Owns requirements, task decomposition, architecture, acceptance criteria, reviewing results, final verification, `git commit` / `git push`, and reporting.
  - Up to 2 independent Opus sessions may run if independent workstreams justify it; each manages up to 5 concurrent subagents.
  - Handles tiny or tightly sequential edits directly instead of delegating.
- **Haiku (`haiku-scout` & `haiku-worker`):**
  - **Always pass `model: haiku` explicitly** when invoking `haiku-scout` or `haiku-worker`.
  - Use `haiku-scout` (read-only) instead of the built-in Explore agent for codebase searches and file discovery.
  - Use `haiku-worker` for bounded, independently verifiable coding tasks, tests, and isolated fixes.
- **Sonnet (`sonnet-specialist`):**
  - Escalate with **`model: sonnet` explicitly** only when Haiku cannot complete a task reliably or fails verification.

### Subagent Guardrails
- Never trust a subagent's self-report without running verification yourself.
- Subagents must never spawn nested subagents, run `git commit` / `git push`, or edit outside their assigned `Owns` paths.
- On any ambiguity (especially brand, owner copy, or medical/statistical claims), stop and return `DECISION NEEDED: <question>`.

### Worker Prompt Contract (7 Parts + Top Rule)
Every dispatched prompt must include:
1. Top line: `First read .dev/agents/AGENTS.md` + skills (`ponytail`, `caveman`, `fast-sh`, `billion-context`, plus `frontend-design` for UI/design).
2. Specific objective
3. Exact file paths owned (`Owns`)
4. Existing decisions to respect (`docs/owner-content-brief.md`, `docs/planning.md`, `.kiro/specs/` once created)
5. Required changes & out-of-scope boundaries
6. Acceptance criteria
7. Verification commands (batched via `fastsh`)

---

## 3. Multi-Account Codex Fleet (Reuse Authenticated Homes)
- **Never** use `orca orchestration worker-start --agent codex` (all structured chat workers share one global Codex account).
- **Always** reuse the 3 separate authenticated Codex homes via Orca worktrees named `ajamal7`, `BAGEL`, and `LXNK4386`:
  - `ajamal7` -> `~/.codex-ajamal7`
  - `BAGEL` -> `~/.codex-bagel`
  - `LXNK4386` -> `~/.codex-lxnk4386`
- The PowerShell profile (`Resolve-FibrilCodexHome` + `Start-CodexFleet`) automatically routes `CODEX_HOME` based on the worktree path name and launches `codex --dangerously-bypass-approvals-and-sandbox` via `orca terminal create --keep-open`.
- Run `Start-CodexFleet -BaseBranch main` from `D:\Orca\NonProfitWebsite` when ready to spin up the 3 Codex terminals.

---

## 4. Source of Truth Order
1. `docs/owner-content-brief.md` (verbatim owner copy — never paraphrase)
2. `docs/remaining-tasks.md` (single source of truth for **remaining** code, legal, admin/owner dashboard, and content tasks — check this whenever asked "what do we have to do?")
3. `docs/planning.md` (architecture, tokens, feature flags, unverified stats warnings)
4. `.kiro/specs/steady-strides-site/` (once Kiro generates `requirements.md`, `design.md`, `tasks.md`)
5. `.dev/agents/AGENTS.md` & this `CLAUDE.md`
