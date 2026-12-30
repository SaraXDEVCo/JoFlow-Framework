# CLAUDE.md

@AGENTS.md

## Claude-Specific Notes
- Follow every architectural boundary, command, and PR rule defined in `AGENTS.md`[cite: 1, 2].
- Keep changes strictly scoped to **JoFlow-Framework** (`.NET 10` / `C#`, `TypeScript`, `EF Core` with `SQLite` default, `Clean Architecture` / `Modular Monolith`, `RBAC`, audit trail, and `RTL/LTR`)[cite: 1, 2].
- Do not introduce commercial domain logic from **JoSuit ERP** or **JoProp** into the open-source core[cite: 1, 2].
- Prefer targeted reads and minimal diffs; verify build/test commands before claiming they ran[cite: 1, 2].
