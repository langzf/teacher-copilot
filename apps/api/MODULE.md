# Module: apps/api

## Purpose

`apps/api` owns the FastAPI backend for the MVP vertical slice. It exposes health checks, lesson creation, lesson source upload, analysis job creation, report retrieval, and evidence review updates.

## Important Files

- `apps/api/app/main.py`: FastAPI app factory, CORS setup, database schema initialization, and router registration.
- `apps/api/app/core/config.py`: Environment-backed settings.
- `apps/api/app/core/logging.py`: Basic logging configuration.
- `apps/api/app/db.py`: PostgreSQL connection helper and local schema initializer.
- `apps/api/app/models/contracts.py`: Pydantic API contracts for lessons, jobs, reports, evidence, support needs, and teaching actions.
- `apps/api/app/routers/health.py`: `/health` endpoint.
- `apps/api/app/routers/lessons.py`: MVP lesson/report/evidence routes backed by the lesson store.
- `apps/api/app/storage/lesson_store.py`: PostgreSQL persistence for lessons, sources, analysis jobs, reports, and evidence review updates.
- `apps/api/Dockerfile`: Local API container image using Python 3.13 slim and Uvicorn.

## Main APIs And Functions

- `GET /health`
- `POST /api/lessons`
- `GET /api/lessons`
- `GET /api/lessons/{lesson_id}`
- `POST /api/lessons/{lesson_id}/sources`
- `GET /api/lessons/{lesson_id}/sources`
- `POST /api/lessons/{lesson_id}/analysis-jobs`
- `GET /api/analysis-jobs/{job_id}`
- `GET /api/lessons/{lesson_id}/report`
- `PATCH /api/evidence/{evidence_id}`
- `build_mock_report`: Creates deterministic report data for the first vertical slice.

## Data Flow And Integrations

The current API stores lesson records, sources, analysis jobs, and reports in PostgreSQL. Reports are persisted as JSONB to keep the MVP schema compact while preserving the report contract. Analysis job creation still synchronously creates a mock report with one event, one evidence item, one support need, and one teaching action.

In the local Docker preview, the API runs inside the `api` service, listens on container port `8000`, and is exposed on host port `8010`. The compose environment provides `DATABASE_URL`, `REDIS_URL`, and `OBJECT_STORAGE_PATH`; the API initializes its PostgreSQL tables during startup.

## Tests

No dedicated API tests yet. `scripts/check-python.sh` compiles the Python files. Manual HTTP checks verified `/health`, the lesson-to-report vertical slice, evidence review persistence, source retrieval, and reading the same report after an API container restart.

## Maintenance Notes

Keep persistence behind storage modules and preserve the non-labeling language and evidence-backed report structure when expanding report storage beyond JSONB.
