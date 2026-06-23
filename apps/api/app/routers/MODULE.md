# Module: apps/api/app/routers

## Purpose

This directory owns HTTP route handlers for the FastAPI MVP API.

## Important Files

- `apps/api/app/routers/health.py`: Exposes `GET /health`.
- `apps/api/app/routers/lessons.py`: Exposes lesson creation, source upload, analysis job creation, report retrieval, and evidence update routes.
- `apps/api/app/routers/__init__.py`: Router package marker.

## Main APIs And Functions

- `create_lesson`
- `list_lessons`
- `get_lesson`
- `add_lesson_source`
- `create_analysis_job`
- `get_analysis_job`
- `get_lesson_report`
- `update_evidence`
- `build_mock_report`

## Data Flow And Integrations

The routes read and write in-memory stores in `lessons.py`. `create_analysis_job` currently builds a mock report synchronously.

## Tests

Manual HTTP checks verified `/health`, lesson creation, source upload, analysis job creation, and report retrieval.

## Maintenance Notes

Keep route responses aligned with `apps/api/app/models/contracts.py` and later shared schema mapping.
