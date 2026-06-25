from collections.abc import Iterator
from contextlib import contextmanager
import logging
import time

from psycopg import OperationalError, connect
from psycopg.rows import dict_row

from app.core.config import get_settings


logger = logging.getLogger(__name__)


@contextmanager
def get_connection() -> Iterator:
    connection = connect(get_settings().database_url, row_factory=dict_row)
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def init_db(max_attempts: int = 30, delay_seconds: float = 1.0) -> None:
    for attempt in range(1, max_attempts + 1):
        try:
            with get_connection() as connection:
                with connection.cursor() as cursor:
                    cursor.execute(
                        """
                        CREATE TABLE IF NOT EXISTS lessons (
                            id TEXT PRIMARY KEY,
                            title TEXT NOT NULL,
                            class_group_id TEXT NOT NULL,
                            teacher_id TEXT NOT NULL,
                            started_at TIMESTAMPTZ NOT NULL,
                            analysis_status TEXT NOT NULL,
                            teacher_review_status TEXT NOT NULL,
                            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                        )
                        """
                    )
                    cursor.execute(
                        """
                        CREATE TABLE IF NOT EXISTS lesson_sources (
                            id TEXT PRIMARY KEY,
                            lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
                            source_type TEXT NOT NULL,
                            content TEXT NOT NULL,
                            created_at TIMESTAMPTZ NOT NULL
                        )
                        """
                    )
                    cursor.execute(
                        """
                        CREATE TABLE IF NOT EXISTS analysis_jobs (
                            id TEXT PRIMARY KEY,
                            lesson_id TEXT NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
                            status TEXT NOT NULL,
                            current_stage TEXT NOT NULL,
                            trace_id TEXT NOT NULL,
                            created_at TIMESTAMPTZ NOT NULL
                        )
                        """
                    )
                    cursor.execute(
                        """
                        CREATE TABLE IF NOT EXISTS lesson_reports (
                            lesson_id TEXT PRIMARY KEY REFERENCES lessons(id) ON DELETE CASCADE,
                            report JSONB NOT NULL,
                            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                            updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                        )
                        """
                    )
                    cursor.execute(
                        """
                        CREATE INDEX IF NOT EXISTS idx_lessons_started_at
                        ON lessons (started_at DESC)
                        """
                    )
                    cursor.execute(
                        """
                        CREATE INDEX IF NOT EXISTS idx_sources_lesson_id
                        ON lesson_sources (lesson_id)
                        """
                    )
                    cursor.execute(
                        """
                        CREATE INDEX IF NOT EXISTS idx_jobs_lesson_id
                        ON analysis_jobs (lesson_id)
                        """
                    )
            logger.info("Database schema is ready")
            return
        except OperationalError:
            if attempt == max_attempts:
                raise
            logger.info("Database not ready, retrying schema setup (%s/%s)", attempt, max_attempts)
            time.sleep(delay_seconds)
