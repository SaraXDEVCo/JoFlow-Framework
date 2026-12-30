# Code Review Guide

What maintainers check when reviewing a pull request to **JoFlow-Framework** (`SaraXDEVCo/JoFlow-Framework`). Written for reviewers, contributors, and AI agents. Pair this guide with [AGENTS.md](AGENTS.md) and [bug_fix.md](bug_fix.md).

## Before Reviewing

Verify these prerequisites before diving into line-by-line review. Ask for missing items first:

- UI changes include before/after screenshots or a short video (including RTL/LTR checks when layout is affected).
- Bug fixes reproduce on the target branch using the steps in the PR, or include a clear failure trace/minimal reproduction.
- The PR targets the intended branch (`main` or `develop`) with no unrelated commits (merge commits bringing in the target branch are allowed).
- PR title and authored commits follow **Conventional Commits** (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, with `!` for breaking changes).
- PR description states what broke, why, what changed, and how it was verified—matching the final diff.
- Existing reviewer feedback and linked issues are read before posting new comments.

## What to Look For

### Design

- Does the change belong in the framework core or in a module/downstream app? Keep commercial or product-specific logic out of **JoFlow-Framework**.
- New contracts or public APIs should solve a real need and have at least one concrete caller or test.
- Confirm the problem being solved before judging the implementation; large refactors or new modules require prior agreement.
- Prefer sane defaults over adding configuration flags unless users legitimately disagree.
- Avoid extending deprecated surfaces; extend existing abstractions rather than creating parallel ones.

### Root Cause

- Masking an error does not fix it; trace where the invalid state or contract originates.
- Do not remove guards, authorization checks, or validation rules just to silence a failure.
- Inspect the history of non-obvious code before altering it.
- Place validation in the domain/application boundary so all entry points (API, background jobs, bulk actions) enforce it consistently.
- Check sibling layers and callers (C#, TypeScript, DTOs, schemas) so the fix is not partial.

### Simplicity

- Reuse existing helpers, contracts, DI registrations, and UI tokens before introducing new ones.
- Keep diffs minimal: flat functions, early returns, no speculative abstractions or dead code.
- Leftover debug statements, unused parameters, unreachable branches, and commented-out code are blocking findings.
- Prefer explicit, strongly typed parameters and single, predictable return shapes.
- Avoid hardcoded environment hosts, paths, or privileged user checks.

### Backward Compatibility

- Only break established behavior when the cost of preserving it is clearly higher, and document impacted consumers.
- Deprecate public APIs/contracts with a clear migration path before removal.
- Never silently flip defaults or repurpose existing fields/columns with conflicting semantics.
- Schema or constraint changes that could break existing SQLite/PostgreSQL/SQL Server databases require proper EF Core migrations or data-safe rollout plans.
- Mark breaking changes with `!` (`feat!:`, `fix!:`) and coordinate dependent changes.

### Security

- Enforce business rules, authorization (RBAC), and input validation on the server—never trust client payloads or user IDs.
- Never use blanket bypasses or overly broad role grants to make a workflow pass.
- Require explicit permission checks on protected endpoints and operations; never store or return raw secrets.
- Escape/encode output per context; do not destructively strip user data at storage time.
- Catch specific exceptions, preserve context in audit/error logs, and avoid silent data destruction.

### Performance

- Keep hot paths (request pipeline, auth, boot/hydration) free of unmeasured work.
- Design for scale: avoid N+1 queries, unbounded result sets, missing indexes, and synchronous blocking I/O on long tasks.
- Offload heavy or bulk operations to background jobs/batches.
- Back performance claims with measurable evidence (benchmarks, query plans, bundle deltas).

### Database & EF Core

- Use EF Core models, LINQ/queryable APIs, and explicit transactions rather than ad-hoc raw SQL string concatenation.
- Keep **SQLite** local dev compatibility intact while respecting **PostgreSQL** and **SQL Server** provider differences.
- Ensure pagination queries have deterministic ordering.
- Verify cache invalidation boundaries and scoping before introducing caching.

### UI & Localization (TypeScript / RTL-LTR)

- Use design tokens/CSS variables instead of literal values; avoid inline styles and `!important`.
- Preserve **RTL (Arabic)** and **LTR (English)** layout behavior, keyboard navigation, and clean console output.
- Keep labels concise and user-facing; avoid leaking internal framework jargon into UI copy.
- Translate complete messages with placeholders rather than concatenating fragments.
- Clean up event listeners and subscriptions on component/view teardown.

### Code Quality

- Comments explain *why* (non-obvious invariants or trade-offs), never *what* the code obviously does.
- Keep test harnesses and `if` test hooks out of production code.
- Respect nullable reference types, compiler warnings-as-errors, and formatter/linter rules.

### Tests

- New features require tests that fail without the change.
- Small, obvious fixes or pure documentation/tooling changes do not need artificial tests.
- Tests should verify observable behavior through public boundaries—not just "no exception thrown" or brittle snapshot/SQL assertions.
- Fix flaky tests instead of disabling them; explain any deleted or weakened assertion in the PR.

## Verdict

- Any real required change means **Changes Requested**. Approve only when no blocking issues remain.
- Blocking findings include: crashes/unhandled exceptions, missing auth/RBAC checks, broken architecture boundaries, leftover dead/debug code, duplicate bugs in sibling files, and undocumented breaking changes.
- Verify every symbol, file, and line number you cite in a review.
- Validate automated/bot findings (e.g., Semgrep, linters) with evidence rather than repeating them blindly.

## Writing the Review

- Attach line-level comments to the exact line; include a suggestion block for trivial one-line fixes.
- Keep each comment focused on one issue with a clear, actionable alternative.
- Ground feedback in `AGENTS.md`, this guide, or the linked issue/RFC.
