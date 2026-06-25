# Module: apps/api/app

## Purpose

This package contains the FastAPI application, runtime configuration, PostgreSQL initialization, Pydantic contracts, storage helpers, and route registration.

## Important Files

- `apps/api/app/main.py`: FastAPI app, CORS middleware, database initialization lifespan hook, and router registration.
- `apps/api/app/core/config.py`: Environment-backed runtime settings.
- `apps/api/app/core/logging.py`: Basic logging setup.
- `apps/api/app/db.py`: PostgreSQL connection helper plus idempotent schema setup.
- `apps/api/app/models/contracts.py`: Pydantic models and enums used by API routes.
- `apps/api/app/routers/health.py`: Health check route.
- `apps/api/app/routers/lessons.py`: Lesson, source, job, report, and evidence routes.
- `apps/api/app/storage/lesson_store.py`: Persistence functions for lesson workflow data.

## Main APIs And Functions

- `app`: FastAPI application object.
- `lifespan`: Initializes the database schema on application startup.
- `init_db`: Creates local PostgreSQL tables and indexes if needed.
- `get_settings`: Cached settings loader.
- Pydantic contracts such as `Lesson`, `LessonReport`, `EvidenceItem`, `SupportNeed`, and `TeachingAction`.

## Data Flow And Integrations

Routes delegate persistence to `apps/api/app/storage/lesson_store.py`. PostgreSQL stores lesson metadata, transcript sources, analysis jobs, and JSONB lesson reports. Evidence review updates mutate the persisted report JSON and synchronize support-need and lesson review status.

## Tests

Python compilation is checked by `scripts/check-python.sh`. Manual Docker checks verified database initialization and report persistence across API restart.

## Maintenance Notes

Keep the startup schema idempotent for local Docker usage. When the schema grows beyond MVP JSONB storage, introduce migrations before real pilot data is collected.
