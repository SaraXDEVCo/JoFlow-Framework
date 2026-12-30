# AGENTS.md — JoFlow-Framework

## Overview
**JoFlow-Framework** (by **SaraX Dev Co**) is a metadata-driven **Low-Code Web Framework** built on **.NET 10 / C#** and **TypeScript**, using **Clean Architecture** and **Modular Monolith** boundaries[cite: 2]. It runs out of the box with **SQLite** and supports **PostgreSQL** and **SQL Server** via **EF Core**[cite: 2]. Changes here affect downstream applications and modules, so keep boundaries explicit and avoid leaking commercial domain logic into the framework[cite: 2].

## Repository Layout
- `src/01.Core/`: Domain primitives, contracts, metadata definitions, and abstractions[cite: 1, 2].
- `src/02.Modules/`: Isolated framework and feature modules with explicit manifests and dependencies[cite: 2].
- `src/03.Infrastructure/`: EF Core providers (SQLite default, PostgreSQL, SQL Server), RBAC, audit trail, auth, and background jobs[cite: 2].
- `src/04.Presentation/`: Web UI (TypeScript, RTL/LTR) and host entry points (e.g., `src/Hosts/JoFlow.Web`)[cite: 2].
- `tests/`: Unit, integration, and architecture tests[cite: 2].
- `.github/`: Workflows, issue/PR templates, and repository assets[cite: 2].
- Root build files: `Directory.Build.props`, `Directory.Packages.props`, `JoFlow.slnx`, `.editorconfig`[cite: 1, 2].

## Commands
Run commands from the repository root unless noted otherwise:
- Restore: `dotnet restore`[cite: 2]
- Build: `dotnet build JoFlow.slnx` (respecting `TreatWarningsAsErrors` and Nullable rules)[cite: 1, 2]
- Test: `dotnet test JoFlow.slnx` (target specific test projects for fast loops)
- Format check: `dotnet format JoFlow.slnx --verify-no-changes`
- Frontend lint/format: run ESLint / Prettier in the TypeScript workspace as configured
- Pre-commit: `pre-commit run --files <changed files>`

## Read First by Task
- New feature, schema change, module contract, or large refactor: confirm scope in an issue or RFC first[cite: 2].
- Bug fix: locate the root cause and check existing tests before editing.
- Pull request review: verify layer dependencies, RBAC/audit impact, and test coverage[cite: 2].

## Making Changes
- Reuse existing abstractions, DTOs, metadata contracts, and UI tokens before adding new ones[cite: 1, 2].
- Fix issues at the root cause rather than masking them with broad catch blocks, workarounds, or `!important` overrides.
- Keep diffs minimal and scoped; do not reformat or rename unrelated code.
- Enforce **Clean Architecture** dependency direction: inner layers (`01.Core`) must not depend on `03.Infrastructure` or `04.Presentation`[cite: 1, 2].
- Keep user-facing text localization-ready and preserve RTL (Arabic) / LTR (English) layout support[cite: 2].
- Update tests alongside behavior changes; never weaken assertions just to pass CI.
- Add concise comments only when explaining non-obvious invariants or trade-offs; avoid narrating diffs.

## Before Opening a Pull Request
- Run `dotnet build JoFlow.slnx`, relevant `dotnet test` suites, and linters/formatters for touched files[cite: 1, 2].
- Fix every CI failure caused by your changes.
- Review the final diff line by line for debug code, secrets, or unrelated edits.
- Use **Conventional Commits** (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, with `!` for breaking changes) and target the configured branch.

## PR Description Template
<one-line summary of the user-visible change>

- Cause: <why the issue happened or why the change is needed>
- Change: <what changed>
- Verification: <commands/tests run, or "not run">

Closes #<issue>

## Never
- Claim a command, reproduction, or test ran if it did not.
- Put commercial product logic (such as ERP/property-specific business rules) inside the core framework.
- Bypass authorization/RBAC checks or suppress audit logging to make a flow pass.
- Commit secrets, local database files, or generated build artifacts.
