# Module: apps/api

## Purpose

`apps/api` owns the FastAPI backend for the MVP vertical slice. It exposes health checks, lesson creation, lesson source upload, analysis job creation, report retrieval, and evidence review updates.

## Important Files

- `apps/api/app/main.py`: FastAPI app factory, CORS setup, and router registration.
- `apps/api/app/core/config.py`: Environment-backed settings.
- `apps/api/app/core/logging.py`: Basic logging configuration.
- `apps/api/app/models/contracts.py`: Pydantic API contracts for lessons, jobs, reports, evidence, support needs, and teaching actions.
- `apps/api/app/routers/health.py`: `/health` endpoint.
- `apps/api/app/routers/lessons.py`: MVP lesson/report/evidence routes using in-memory stores.

## Main APIs And Functions

- `GET /health`
- `POST /api/lessons`
- `GET /api/lessons`
- `GET /api/lessons/{lesson_id}`
- `POST /api/lessons/{lesson_id}/sources`
- `POST /api/lessons/{lesson_id}/analysis-jobs`
- `GET /api/analysis-jobs/{job_id}`
- `GET /api/lessons/{lesson_id}/report`
- `PATCH /api/evidence/{evidence_id}`
- `build_mock_report`: Creates deterministic report data for the first vertical slice.

## Data Flow And Integrations

The current API stores data in module-level in-memory dictionaries. It is meant to validate the API shape before PostgreSQL persistence is added. Analysis job creation immediately creates a mock report with one event, one evidence item, one support need, and one teaching action.

## Tests

No dedicated API tests yet. `scripts/check-python.sh` compiles the Python files. Manual HTTP checks verified `/health` and the lesson-to-report vertical slice.

## Maintenance Notes

Replace in-memory stores with repositories before real pilot usage. Preserve the non-labeling language and evidence-backed report structure when adding persistence.
