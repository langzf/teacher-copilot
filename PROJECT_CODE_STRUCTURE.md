# Project Code Structure

## Project Purpose

Teacher Copilot is an AI teaching support system for post-class evidence review. The current repository contains the MVP engineering scaffold: a Teacher Copilot web app, an aggregate-only admin console, a FastAPI backend, a Python AI worker, shared TypeScript schemas, prompt assets, infrastructure configuration, and product/architecture documentation.

## Module Map

| Module | Responsibility | Detailed Doc | Key Entry Points | Notes |
| --- | --- | --- | --- | --- |
| `apps/web` | Teacher-facing post-class review workspace with API-backed lesson creation, transcript upload, report generation, and evidence review. | [apps/web/MODULE.md](apps/web/MODULE.md) | `apps/web/app/page.tsx`, `apps/web/lib/api.ts`, `apps/web/app/globals.css` | TypeScript / Next.js |
| `apps/admin` | Aggregate-only admin shell for future governance, permissions, and course trend views. | [apps/admin/MODULE.md](apps/admin/MODULE.md) | `apps/admin/app/page.tsx`, `apps/admin/app/globals.css` | TypeScript / Next.js |
| `apps/api` | FastAPI backend for persisted lessons, sources, analysis jobs, reports, evidence updates, and health checks. | [apps/api/MODULE.md](apps/api/MODULE.md) | `apps/api/app/main.py`, `apps/api/app/routers/lessons.py`, `apps/api/app/storage/lesson_store.py` | Python / FastAPI / PostgreSQL |
| `apps/worker` | AI pipeline worker scaffold with deterministic mock stages for the first vertical slice. | [apps/worker/MODULE.md](apps/worker/MODULE.md) | `apps/worker/worker/main.py`, `apps/worker/worker/pipeline/stages.py`, `apps/worker/worker/providers/mock_llm.py` | Python |
| `packages/schemas` | Shared TypeScript contracts for report, evidence, support need, and teaching action objects. | [packages/schemas/MODULE.md](packages/schemas/MODULE.md) | `packages/schemas/src/index.ts` | TypeScript |
| `packages/prompts` | Prompt and JSON Schema assets for lesson analysis output. | [packages/prompts/MODULE.md](packages/prompts/MODULE.md) | `packages/prompts/lesson-analysis/system.md`, `packages/prompts/lesson-analysis/output-schema.json` | Markdown / JSON |
| repository root | Monorepo workspace, shared dependency policy, top-level commands, and local Docker preview entrypoints. | [MODULE.md](MODULE.md) | `README.md`, `package.json`, `pyproject.toml`, `.dockerignore` | npm / Python / Docker |
| `infra` | Local development and local product-preview infrastructure configuration. | [infra/MODULE.md](infra/MODULE.md) | `infra/docker-compose.yml`, `infra/docker-compose.local.yml` | Docker Compose |
| `scripts` | Lightweight repository verification scripts. | [scripts/MODULE.md](scripts/MODULE.md) | `scripts/check-python.sh` | Shell |
| `apps/web/app` | Next.js App Router page and global styles for the API-backed teacher workspace. | [apps/web/app/MODULE.md](apps/web/app/MODULE.md) | `apps/web/app/page.tsx`, `apps/web/app/layout.tsx` | Submodule of `apps/web` |
| `apps/web/lib` | Browser-side API client and data mapping utilities for the teacher web app. | [apps/web/lib/MODULE.md](apps/web/lib/MODULE.md) | `apps/web/lib/api.ts` | Submodule of `apps/web` |
| `apps/admin/app` | Next.js App Router pages and global styles for the aggregate-only admin console. | [apps/admin/app/MODULE.md](apps/admin/app/MODULE.md) | `apps/admin/app/page.tsx`, `apps/admin/app/layout.tsx` | Submodule of `apps/admin` |
| `apps/api/app` | FastAPI application package with settings, database initialization, contracts, storage, and routers. | [apps/api/app/MODULE.md](apps/api/app/MODULE.md) | `apps/api/app/main.py`, `apps/api/app/db.py`, `apps/api/app/models/contracts.py` | Submodule of `apps/api` |
| `apps/api/app/routers` | HTTP route handlers for health, lessons, reports, jobs, and evidence updates. | [apps/api/app/routers/MODULE.md](apps/api/app/routers/MODULE.md) | `apps/api/app/routers/health.py`, `apps/api/app/routers/lessons.py` | Submodule of `apps/api` |
| `apps/api/app/storage` | PostgreSQL persistence helpers for lesson workflow data and JSONB reports. | [apps/api/app/storage/MODULE.md](apps/api/app/storage/MODULE.md) | `apps/api/app/storage/lesson_store.py` | Submodule of `apps/api` |
| `packages/schemas/src` | TypeScript source exports for shared frontend contracts. | [packages/schemas/src/MODULE.md](packages/schemas/src/MODULE.md) | `packages/schemas/src/index.ts` | Submodule of `packages/schemas` |

## How To Keep This Updated

- Use the `module-docs-sync` skill after code changes.
- Update the affected module's `MODULE.md` when important files, functions, routes, APIs, data models, jobs, or integrations change.
- Update this overview when modules are added, removed, renamed, or their ownership boundaries change.
