# Fixing a Reported Bug

Complete these steps before writing code. All rules in [AGENTS.md](AGENTS.md) still apply to the change itself.

1. **Verify the issue is still active**: Check the target branch (e.g., `main` or `develop`) and inspect history with `git log -p` on the affected lines and `git log -S '<expression>'` to trace where the behavior was introduced. Confirm the code is not already fixed, unreachable, or superseded by a newer path. If the issue no longer reproduces, stop and report that instead of altering code to match the report.
2. **Reproduce with minimal scope**: Reproduce the failure using the reported steps under a standard user context (with SQLite local dev or targeted integration tests). If you do not have a running environment or database harness, state that explicitly in the pull request. Never claim you reproduced, tested, or verified something you did not run.
3. **Trace the full contract end-to-end**: Inspect the entire flow before editing either side—frontend TypeScript client, API endpoints/DTOs, application handlers, module contracts, domain logic, and EF Core/RBAC/audit hooks. Mismatched values usually originate upstream of where the exception surfaces; fix the root cause where the invalid contract or state is produced.
