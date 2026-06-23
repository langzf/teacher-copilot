# Module: apps/api/app

## Purpose

This package contains the FastAPI application, runtime configuration, Pydantic contracts, and route registration.

## Important Files

- `apps/api/app/main.py`: FastAPI app, CORS middleware, and router registration.
- `apps/api/app/core/config.py`: Environment-backed runtime settings.
- `apps/api/app/core/logging.py`: Basic logging setup.
- `apps/api/app/models/contracts.py`: Pydantic models and enums used by API routes.
- `apps/api/app/routers/health.py`: Health check route.
- `apps/api/app/routers/lessons.py`: Lesson, source, job, report, and evidence routes.

## Main APIs And Functions

- `app`: FastAPI application object.
- `get_settings`: Cached settings loader.
- Pydantic contracts such as `Lesson`, `LessonReport`, `EvidenceItem`, `SupportNeed`, and `TeachingAction`.

## Data Flow And Integrations

Routes currently use in-memory dictionaries. This keeps the first vertical slice simple while preserving API contract shape.

## Tests

Python compilation is checked by `scripts/check-python.sh`.

## Maintenance Notes

Move persistence behind repository classes before connecting PostgreSQL.
