# Module: repository root

## Purpose

The repository root owns the Teacher Copilot monorepo workspace, shared configuration, local Docker preview entrypoints, and top-level documentation links. Work here when changing workspace scripts, dependency policy, repository-wide ignores, or project-level structure.

## Important Files

- `README.md`: Project overview, main languages, MVP flow, local development commands, and Docker preview URLs.
- `package.json`: npm workspace definitions and shared frontend scripts.
- `package-lock.json`: Locked JavaScript dependency graph for the workspaces.
- `pyproject.toml`: Python package metadata and backend/worker dependencies.
- `tsconfig.base.json`: Shared TypeScript compiler defaults.
- `.dockerignore`: Docker build context exclusions for local image builds.
- `PROJECT_CODE_STRUCTURE.md`: Repository module map and documentation index.

## Main APIs And Commands

- `npm run dev:web`: Starts the teacher-facing Next.js app locally.
- `npm run dev:admin`: Starts the admin Next.js app locally.
- `npm run typecheck`: Runs TypeScript checks across frontend workspaces.
- `./scripts/check-python.sh`: Compiles Python backend and worker packages.
- `docker compose -f infra/docker-compose.local.yml up -d --build`: Builds and starts the local product preview.

## Data Flow And Integrations

The root ties together the teacher web app, admin console, FastAPI backend, AI worker, shared schemas, prompt assets, Docker Compose files, and product/design documentation. The local Docker preview runs the visible product surface on `localhost:3000` and `localhost:3001`, with the API exposed on `127.0.0.1:8010`.

## Tests

Repository-level verification currently uses TypeScript typechecking, Python compilation, manual HTTP checks, and Docker Compose startup checks. Dedicated automated frontend/API tests have not been added yet.

## Maintenance Notes

Keep root-level scripts and documentation aligned with the actual module boundaries. Product safety principles still apply at the repository level: this system supports teachers with evidence and suggestions; it must not introduce ranking, labeling, or teacher-performance evaluation workflows.
