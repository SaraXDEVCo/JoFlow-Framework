<div align="center">

<h1>JoFlow Framework</h1>

<p><strong>Low-Code Web Framework For Real World Applications, In .NET 10 And TypeScript</strong></p>

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License: MIT"></a>
  <a href="https://dotnet.microsoft.com/"><img src="https://img.shields.io/badge/.NET-10.0-512BD4?logo=dotnet" alt=".NET 10"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://www.sqlite.org/"><img src="https://img.shields.io/badge/Database-SQLite%20%7C%20PostgreSQL%20%7C%20SQL%20Server-003B57" alt="Databases"></a>
</p>

<br />

<img src=".github/hero-image.png" alt="JoFlow Framework Workspace" width="100%" />

<br /><br />

<p>
  <a href="https://github.com/SaraXDEVCo/JoFlow-Framework">Website</a> -
  <a href="https://github.com/SaraXDEVCo/JoFlow-Framework/wiki">Documentation</a>
</p>

</div>

---

## JoFlow Framework

Full-stack web application framework that uses **.NET 10 (C#)** and **Entity Framework Core** on the server side with a **TypeScript** client layer. Built for real-world business applications, modular monoliths, and metadata-driven workflows.

## Philosophy

> The best code is the one that is not written

Started as an engineering foundation by **SaraX Dev Co**, **JoFlow** draws inspiration from semantic modeling and explicit contracts: defining what business entities, schemas, permissions, and workflows *mean* so applications stay consistent, auditable, and extensible without turning into tangled scripts. Real-world systems are not for the light-hearted — when you are ready to ship production apps with strict boundaries, **JoFlow** is built for the job.

## Key Features

- **Full-Stack Framework:** Covers server domain/application logic, APIs, and client workspace tooling under one cohesive architecture.
- **Zero-Config SQLite Default:** Runs immediately out of the box with local SQLite, and scales to PostgreSQL or SQL Server via EF Core.
- **Built-in Admin Interface:** Pre-built workspace for managing schemas, modules, roles, and system logs.
- **Role-Based Permissions (RBAC):** Fine-grained user, role, and action permissions with auditability.
- **Auto-Generated REST API:** Expose models, queries, and mutations consistently from metadata definitions.
- **Customizable Forms and Views:** Extensible schemas, validation pipelines, and RTL/LTR localization support.
- **Report & Audit Foundations:** Structured query filters, activity trails, and observable execution boundaries.

## Screenshots

> Add workspace, schema builder, and RBAC screenshots under `.github/screenshots/` as UI gates complete.

## Production Setup

### Managed Hosting

Managed cloud hosting and deployment automation are planned as part of the **SaraX Dev Co** ecosystem for teams that prefer zero-maintenance operations, upgrades, and monitoring.

### Self Hosting

#### Docker

Prerequisites: `docker`, `docker-compose`, `git`.

```bash
git clone [https://github.com/SaraXDEVCo/JoFlow-Framework.git](https://github.com/SaraXDEVCo/JoFlow-Framework.git)
cd JoFlow-Framework
docker compose up -d
After a couple of minutes, the workspace should be accessible on http://localhost:8080.

Development Setup
Local
Prerequisites: .NET 10 SDK and Node.js (LTS).

Bash
git clone [https://github.com/SaraXDEVCo/JoFlow-Framework.git](https://github.com/SaraXDEVCo/JoFlow-Framework.git)
cd JoFlow-Framework
dotnet restore
dotnet build
dotnet run --project src/Hosts/JoFlow.Web
Verify SDK and dependencies via dotnet --info.

Start the API and web host locally.

Create or initialize your workspace database (SQLite by default; switch provider via configuration).

Open http://localhost:5000 (or the configured Kestrel port) in your browser to verify the app.

Learning and Community
Documentation: Architecture notes, module contracts, and ADRs in the repository wiki/docs.

Discussions & Issues: Track bugs, RFCs, and module proposals directly in GitHub Issues.

Engineering Standards: Strict Clean Architecture, Nullable, central package management, and architectural tests.

Contributing
Code of Conduct

Report Security Vulnerabilities

Pull Request Requirements

License (MIT)
