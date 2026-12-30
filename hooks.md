# Hooks & Extension Contracts — JoFlow-Framework

Maintained by **SaraX Dev Co** (`SaraXDEVCo/JoFlow-Framework`). This document defines the extension points and lifecycle hooks modules use to integrate with the **JoFlow-Framework** core without modifying internal framework code.

## Module Metadata

1. `ModuleName` — slug/identifier (e.g., `joflow-core`)
2. `ModuleTitle` — display title (e.g., `JoFlow Core`)
3. `Publisher` — organization or maintainer name (e.g., `SaraX Dev Co`)
4. `Description` — concise summary of module responsibilities
5. `Version` — semantic version (e.g., `0.1.0`)

## Installation

1. `BeforeInstallAsync` — pre-installation validation and dependency checks
2. `AfterInstallAsync` — post-migration seeding and registration

## Enable / Disable Lifecycle

Modules can be disabled or re-enabled on a tenant/site while preserving schema and stored data. Lifecycle hooks control active runtime behavior and customizations.

1. `BeforeDisableAsync` — runs while the module is still active (must be idempotent across repeated migrations)
2. `AfterDisableAsync` — runs after the module becomes inactive
3. `BeforeEnableAsync` — runs while the module is still inactive
4. `AfterEnableAsync` — runs after the module becomes active again

Use explicit customization visibility helpers in `BeforeDisableAsync` and `AfterEnableAsync` so disabled modules do not leak UI or metadata overrides. Enable/disable transitions run inside a single transaction; if a hook fails, the prior state is preserved.

## Client Assets (TypeScript / CSS)

1. `AppIncludeScripts` — scripts bundled into the authenticated application shell
2. `AppIncludeStyles` — stylesheets bundled into the authenticated application shell (e.g., `assets/joflow/css/splash.css`)
3. `WebIncludeScripts` — scripts included on public/portal routes
4. `WebIncludeStyles` — stylesheets included on public/portal routes (including **RTL/LTR** layout tokens)

## Navigation & App Launcher

1. `GetLauncherItems` — returns entries for the application launcher / home screen
2. `CommandSearch` — `Search(query)` returning extra quick-navigation results (`label`, `description`, `route`, `order`)
3. `AppLauncherEntries` — declarative entries (`title`, `icon`, `route`, optional `workspaceRoute`) for placing modules on the launcher screen

### Module Sidebars

A sidebar belongs to a **module** and is shipped as a declarative manifest under the module's metadata directory (e.g., `src/02.Modules/<Module>/Manifests/sidebar.json`). If a module ships no sidebar manifest, the framework computes a fallback sidebar from the module's registered entities, views, reports, and workspaces.

Legacy flat or icon-grid fixtures are deprecated in favor of explicit launcher entries and dock manifests.

### Dock Manifests

The dock (primary navigation rail) is a declarative **manifest**, not a code hook. A module or host ships a dock definition (e.g., `Manifests/dock.json`) whose rows define the default rail entries:

| Row Configuration | Behavior |
|---|---|
| `rail: Inventory` | Selects the `Inventory` rail and opens its landing route |
| `rail: Inventory`, `targetType: Workspace`, `target: Inventory Analytics` | Selects the rail and opens the target workspace |
| `targetType: Workspace`, `target: Tax` | Opens the workspace and resolves the rail from its owning module |
| `targetType: Url`, `url: https://…` | Navigates externally outside the application shell |

Each row carries `icon`, `title`, and optional `hidden` state. User/tenant arrangements may reorder, hide, relabel, or add reachable items, but cannot re-target a row's underlying identity. Companion modules may declare `mountOn` to append rows to a host module's rail in installation order.

## Studio & Boot Payload

1. `StudioBootProviders` — maps a Studio app/module key to a provider returning initial boot data (`window.__JOFLOW_BOOT__` / typed boot payload) prior to first navigation.

## Flow & Automation

1. `FlowAgents` — providers returning registered agent definitions persisted after migrations/installs.
2. `FlowTools` — callable tool definitions exposed as locked capabilities for agents.
3. `FlowOnCompleteHandlers` — completion callbacks invocable when an agent run finishes.

## Notifications

1. `NotificationConfig` — returns notification channels, digest rules, and badge providers for the module.

## Scheduling & Calendar Views

1. `CalendarProviders` — returns holidays, working hours, and availability windows scoped to the current user's permissions.

## Authorization & Query Scoping

1. `QueryScopeFilter<TEntity>` — applies row/tenant/ownership predicates during list, search, and report queries (enforced in EF Core / repository boundaries).
2. `ResourcePermissionCheck<TEntity>` — evaluates record-level authorization before read, update, delete, or transition actions.
