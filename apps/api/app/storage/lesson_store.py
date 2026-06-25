from typing import Any

from psycopg.types.json import Jsonb

from app.db import get_connection
from app.models.contracts import (
    AnalysisJob,
    AnalysisStatus,
    EvidenceItem,
    EvidenceUpdate,
    Lesson,
    LessonReport,
    LessonSource,
    ReviewStatus,
)


def create_lesson(lesson: Lesson) -> Lesson:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO lessons (
                    id,
                    title,
                    class_group_id,
                    teacher_id,
                    started_at,
                    analysis_status,
                    teacher_review_status
                )
                VALUES (%s, %s, %s, %s, %s, %s, %s)
                """,
                (
                    lesson.id,
                    lesson.title,
                    lesson.class_group_id,
                    lesson.teacher_id,
                    lesson.started_at,
                    lesson.analysis_status.value,
                    lesson.teacher_review_status.value,
                ),
            )
    return lesson


def list_lessons() -> list[Lesson]:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                """
                SELECT *
                FROM lessons
                ORDER BY started_at DESC, created_at DESC
                LIMIT 50
                """
            )
            return [_lesson_from_row(row) for row in cursor.fetchall()]


def get_lesson(lesson_id: str) -> Lesson | None:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute("SELECT * FROM lessons WHERE id = %s", (lesson_id,))
            row = cursor.fetchone()
            return _lesson_from_row(row) if row else None


def update_lesson_status(
    lesson_id: str,
    *,
    analysis_status: AnalysisStatus | None = None,
    teacher_review_status: ReviewStatus | None = None,
) -> Lesson | None:
    current = get_lesson(lesson_id)
    if current is None:
        return None

    next_analysis_status = analysis_status or current.analysis_status
    next_review_status = teacher_review_status or current.teacher_review_status

    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                """
                UPDATE lessons
                SET analysis_status = %s,
                    teacher_review_status = %s,
                    updated_at = NOW()
                WHERE id = %s
                RETURNING *
                """,
                (next_analysis_status.value, next_review_status.value, lesson_id),
            )
            row = cursor.fetchone()
            return _lesson_from_row(row) if row else None


def create_lesson_source(source: LessonSource) -> LessonSource:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO lesson_sources (id, lesson_id, source_type, content, created_at)
                VALUES (%s, %s, %s, %s, %s)
                """,
                (
                    source.id,
                    source.lesson_id,
                    source.source_type,
                    source.content,
                    source.created_at,
                ),
            )
    return source


def list_lesson_sources(lesson_id: str) -> list[LessonSource]:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                """
                SELECT *
                FROM lesson_sources
                WHERE lesson_id = %s
                ORDER BY created_at ASC
                """,
                (lesson_id,),
            )
            return [_source_from_row(row) for row in cursor.fetchall()]


def lesson_has_sources(lesson_id: str) -> bool:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                "SELECT EXISTS(SELECT 1 FROM lesson_sources WHERE lesson_id = %s)",
                (lesson_id,),
            )
            row = cursor.fetchone()
            return bool(row and row["exists"])


def create_analysis_job(job: AnalysisJob) -> AnalysisJob:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO analysis_jobs (
                    id,
                    lesson_id,
                    status,
                    current_stage,
                    trace_id,
                    created_at
                )
                VALUES (%s, %s, %s, %s, %s, %s)
                """,
                (
                    job.id,
                    job.lesson_id,
                    job.status.value,
                    job.current_stage,
                    job.trace_id,
                    job.created_at,
                ),
            )
    return job


def get_analysis_job(job_id: str) -> AnalysisJob | None:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute("SELECT * FROM analysis_jobs WHERE id = %s", (job_id,))
            row = cursor.fetchone()
            return _job_from_row(row) if row else None


def save_report(report: LessonReport) -> LessonReport:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO lesson_reports (lesson_id, report)
                VALUES (%s, %s)
                ON CONFLICT (lesson_id)
                DO UPDATE SET report = EXCLUDED.report,
                              updated_at = NOW()
                """,
                (report.lesson.id, Jsonb(report.model_dump(mode="json"))),
            )
    return report


def get_report(lesson_id: str) -> LessonReport | None:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute("SELECT report FROM lesson_reports WHERE lesson_id = %s", (lesson_id,))
            row = cursor.fetchone()
            return LessonReport.model_validate(row["report"]) if row else None


def update_evidence_review(evidence_id: str, payload: EvidenceUpdate) -> EvidenceItem | None:
    with get_connection() as connection:
        with connection.cursor() as cursor:
            cursor.execute("SELECT lesson_id, report FROM lesson_reports ORDER BY updated_at DESC")
            rows = cursor.fetchall()

            for row in rows:
                report = LessonReport.model_validate(row["report"])
                for index, item in enumerate(report.evidence):
                    if item.id != evidence_id:
                        continue

                    updated = item.model_copy(
                        update={
                            "teacher_review_status": payload.teacher_review_status,
                            "concept_ids": payload.concept_ids or item.concept_ids,
                        }
                    )
                    evidence = list(report.evidence)
                    evidence[index] = updated
                    report = report.model_copy(update={"evidence": evidence})
                    report = _sync_review_status(report)

                    cursor.execute(
                        """
                        UPDATE lesson_reports
                        SET report = %s,
                            updated_at = NOW()
                        WHERE lesson_id = %s
                        """,
                        (Jsonb(report.model_dump(mode="json")), row["lesson_id"]),
                    )
                    cursor.execute(
                        """
                        UPDATE lessons
                        SET teacher_review_status = %s,
                            updated_at = NOW()
                        WHERE id = %s
                        """,
                        (report.lesson.teacher_review_status.value, row["lesson_id"]),
                    )
                    return updated
    return None


def _sync_review_status(report: LessonReport) -> LessonReport:
    evidence_status_by_id = {item.id: item.teacher_review_status for item in report.evidence}
    support_needs = []

    for need in report.support_needs:
        linked_statuses = [
            evidence_status_by_id[evidence_id]
            for evidence_id in need.evidence_ids
            if evidence_id in evidence_status_by_id
        ]
        if linked_statuses and all(status != ReviewStatus.UNREVIEWED for status in linked_statuses):
            support_needs.append(
                need.model_copy(update={"teacher_review_status": _combine_review_status(linked_statuses)})
            )
        else:
            support_needs.append(need)

    lesson_review_status = _combine_review_status(
        [item.teacher_review_status for item in report.evidence]
    )
    lesson = report.lesson.model_copy(update={"teacher_review_status": lesson_review_status})
    return report.model_copy(update={"lesson": lesson, "support_needs": support_needs})


def _combine_review_status(statuses: list[ReviewStatus]) -> ReviewStatus:
    if not statuses or any(status == ReviewStatus.UNREVIEWED for status in statuses):
        return ReviewStatus.UNREVIEWED
    if any(status == ReviewStatus.CORRECTED for status in statuses):
        return ReviewStatus.CORRECTED
    if all(status == ReviewStatus.DISMISSED for status in statuses):
        return ReviewStatus.DISMISSED
    return ReviewStatus.CONFIRMED


def _lesson_from_row(row: dict[str, Any]) -> Lesson:
    return Lesson(
        id=row["id"],
        title=row["title"],
        class_group_id=row["class_group_id"],
        teacher_id=row["teacher_id"],
        started_at=row["started_at"],
        analysis_status=AnalysisStatus(row["analysis_status"]),
        teacher_review_status=ReviewStatus(row["teacher_review_status"]),
    )


def _source_from_row(row: dict[str, Any]) -> LessonSource:
    return LessonSource(
        id=row["id"],
        lesson_id=row["lesson_id"],
        source_type=row["source_type"],
        content=row["content"],
        created_at=row["created_at"],
    )


def _job_from_row(row: dict[str, Any]) -> AnalysisJob:
    return AnalysisJob(
        id=row["id"],
        lesson_id=row["lesson_id"],
        status=AnalysisStatus(row["status"]),
        current_stage=row["current_stage"],
        trace_id=row["trace_id"],
        created_at=row["created_at"],
    )
