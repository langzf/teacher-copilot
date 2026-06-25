# Module: infra

## Purpose

`infra` owns local development and local product-preview infrastructure configuration.

## Important Files

- `infra/docker-compose.yml`: Defines local PostgreSQL and Redis services for development.
- `infra/docker-compose.local.yml`: Builds and runs the local product preview with web, admin, API, PostgreSQL, Redis, and an optional worker profile.

## Main Commands

- `docker compose -f infra/docker-compose.yml up -d`
- `docker compose -f infra/docker-compose.local.yml up -d --build`
- `docker compose -f infra/docker-compose.local.yml --profile worker build`
- `docker compose -f infra/docker-compose.local.yml down`

## Data Flow And Integrations

The local product preview uses PostgreSQL for MVP lesson, source, job, report, and evidence review persistence. Redis is provisioned for the later asynchronous job queue step.

The local product preview exposes:

- Teacher web app: `http://localhost:3000`
- Admin console: `http://localhost:3001`
- API health: `http://127.0.0.1:8010/health`

Dockerfiles use mirror-backed default base images to avoid local Docker Hub timeout issues in this environment: Node 24 Alpine for frontend apps and Python 3.13 slim for API/worker images.

## Tests

`docker compose -f infra/docker-compose.local.yml up -d` was verified with the web, admin, API, PostgreSQL, and Redis services running. Manual checks verified the API health endpoint, both frontend HTTP responses, the API lesson-to-report vertical slice, evidence review persistence, and report recovery after API restart through host port `8010`.

## Maintenance Notes

Keep local infrastructure minimal. PostgreSQL is now part of the usable MVP path; Redis should remain idle until asynchronous jobs are introduced.
