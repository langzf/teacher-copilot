# Module: infra

## Purpose

`infra` owns local development infrastructure configuration.

## Important Files

- `infra/docker-compose.yml`: Defines local PostgreSQL and Redis services for future persistence and job queue work.

## Main Commands

- `docker compose -f infra/docker-compose.yml up -d`

## Data Flow And Integrations

The current API scaffold still uses in-memory stores. PostgreSQL and Redis are provisioned here for the next implementation step.

## Tests

Docker Compose was not started during this scaffold pass.

## Maintenance Notes

Keep local infrastructure minimal until the MVP vertical slice needs persistence and asynchronous jobs.
