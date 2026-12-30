# Continuous Integration (CI) — JoFlow-Framework

This document describes how automated checks, builds, and tests are expected to run in **SaraXDEVCo/JoFlow-Framework**[cite: 1, 3].

## Branch & Merge Workflow
- **`main`**: Protected release branch. Changes should land via reviewed Pull Requests after required checks pass[cite: 1, 3].
- **`develop`** *(when active)*: Integration branch for upcoming changes. Require passing build and test status checks before merging[cite: 1, 3, 4].
- **Merge Queue** *(optional, if enabled in branch protection)*: Queues approved Pull Requests against the latest target branch so failed checks block merging automatically.

## Checks on Pull Requests
Typical PR checks for a **JoFlow-Framework** change include:
- **Formatting & Static Analysis**: `.editorconfig`, C# analyzers, and TypeScript/ESLint lint rules.
- **Restore & Build**: `dotnet restore` and `dotnet build` across `JoFlow.slnx` (with warnings-as-errors alignment per `Directory.Build.props`)[cite: 1, 3].
- **Unit & Architecture Tests**: Fast verification of domain rules, module boundaries, and dependency direction[cite: 1, 3].

## Heavy / Integration Suites
Integration tests (such as EF Core provider checks against SQLite, PostgreSQL, or SQL Server, and end-to-end UI checks) can be separated into manual (`workflow_dispatch`), label-gated, or scheduled runs so routine PRs stay fast[cite: 1, 3].
- If a scheduled or `develop` run fails, fix the issue in a dedicated branch/PR and confirm the workflow turns green before releasing.
- To re-run manually: open the **Actions** tab in GitHub, select the relevant workflow, and click **Run workflow**.

## Repository Configuration Pointers
- Branch protection & merge rules: **Settings → Branches / Rulesets** in GitHub[cite: 1, 3].
- Automation definitions: `.github/workflows/` (add the concrete `.yml` build/test workflows during the CI phase)[cite: 1, 3].
- Build & package policies: `Directory.Build.props`, `Directory.Packages.props`, and `JoFlow.slnx`[cite: 1, 3].
