# Module: apps/api/app/storage

## Purpose

`apps/api/app/storage` owns persistence helpers for the FastAPI application. Work here when changing how lesson workflow data is stored, loaded, or updated in PostgreSQL.

## Important Files

- `apps/api/app/storage/__init__.py`: Storage package marker.
- `apps/api/app/storage/lesson_store.py`: PostgreSQL persistence functions for lessons, lesson sources, analysis jobs, lesson reports, and evidence review state.

## Main APIs And Functions

- `create_lesson`, `list_lessons`, `get_lesson`, `update_lesson_status`
- `create_lesson_source`, `list_lesson_sources`, `lesson_has_sources`
- `create_analysis_job`, `get_analysis_job`
- `save_report`, `get_report`, `update_evidence_review`

## Data Flow And Integrations

The lesson store uses `app.db.get_connection` to connect to PostgreSQL. Lesson metadata, sources, and jobs are stored in relational tables. `LessonReport` objects are stored as JSONB so the MVP can persist the full report contract while keeping schema changes small. Evidence review updates modify the report JSONB and synchronize support-need plus lesson-level review status.

## Tests

Covered by Python compilation in `scripts/check-python.sh` and manual Docker API checks for creation, source listing, report persistence, evidence review persistence, and API restart recovery.

## Maintenance Notes

Keep storage functions returning Pydantic contract objects, not raw database rows. If the report data model becomes query-heavy, split JSONB report sections into relational tables behind this module before exposing new route behavior.
