from fastapi import APIRouter, HTTPException

from app.models.contracts import (
    AnalysisJob,
    AnalysisStatus,
    EvidenceItem,
    EvidenceStrength,
    EvidenceUpdate,
    Lesson,
    LessonCreate,
    LessonEvent,
    LessonReport,
    LessonSource,
    LessonSourceCreate,
    ReviewStatus,
    SupportNeed,
    TeachingAction,
    new_id,
    utc_now,
)
from app.storage import lesson_store


router = APIRouter(tags=["lessons"])


@router.post("/lessons", response_model=Lesson)
def create_lesson(payload: LessonCreate) -> Lesson:
    lesson = Lesson(
        id=new_id("lesson"),
        title=payload.title,
        class_group_id=payload.class_group_id,
        teacher_id=payload.teacher_id,
        started_at=payload.started_at or utc_now(),
    )
    return lesson_store.create_lesson(lesson)


@router.get("/lessons", response_model=list[Lesson])
def list_lessons() -> list[Lesson]:
    return lesson_store.list_lessons()


@router.get("/lessons/{lesson_id}", response_model=Lesson)
def get_lesson(lesson_id: str) -> Lesson:
    lesson = lesson_store.get_lesson(lesson_id)
    if lesson is None:
        raise HTTPException(status_code=404, detail="Lesson not found")
    return lesson


@router.post("/lessons/{lesson_id}/sources", response_model=LessonSource)
def add_lesson_source(lesson_id: str, payload: LessonSourceCreate) -> LessonSource:
    if lesson_store.get_lesson(lesson_id) is None:
        raise HTTPException(status_code=404, detail="Lesson not found")
    source = LessonSource(
        id=new_id("source"),
        lesson_id=lesson_id,
        source_type=payload.source_type,
        content=payload.content,
        created_at=utc_now(),
    )
    return lesson_store.create_lesson_source(source)


@router.get("/lessons/{lesson_id}/sources", response_model=list[LessonSource])
def list_lesson_sources(lesson_id: str) -> list[LessonSource]:
    if lesson_store.get_lesson(lesson_id) is None:
        raise HTTPException(status_code=404, detail="Lesson not found")
    return lesson_store.list_lesson_sources(lesson_id)


@router.post("/lessons/{lesson_id}/analysis-jobs", response_model=AnalysisJob)
def create_analysis_job(lesson_id: str) -> AnalysisJob:
    lesson = lesson_store.get_lesson(lesson_id)
    if lesson is None:
        raise HTTPException(status_code=404, detail="Lesson not found")
    if not lesson_store.lesson_has_sources(lesson_id):
        raise HTTPException(status_code=400, detail="At least one lesson source is required")

    job = AnalysisJob(
        id=new_id("job"),
        lesson_id=lesson_id,
        status=AnalysisStatus.NEEDS_REVIEW,
        current_stage="report_assembly",
        trace_id=new_id("trc"),
        created_at=utc_now(),
    )
    lesson_store.create_analysis_job(job)
    updated_lesson = lesson_store.update_lesson_status(
        lesson_id,
        analysis_status=AnalysisStatus.NEEDS_REVIEW,
    )
    if updated_lesson is None:
        raise HTTPException(status_code=404, detail="Lesson not found")
    lesson_store.save_report(build_mock_report(updated_lesson))
    return job


@router.get("/analysis-jobs/{job_id}", response_model=AnalysisJob)
def get_analysis_job(job_id: str) -> AnalysisJob:
    job = lesson_store.get_analysis_job(job_id)
    if job is None:
        raise HTTPException(status_code=404, detail="Analysis job not found")
    return job


@router.get("/lessons/{lesson_id}/report", response_model=LessonReport)
def get_lesson_report(lesson_id: str) -> LessonReport:
    report = lesson_store.get_report(lesson_id)
    if report is None:
        raise HTTPException(status_code=404, detail="Lesson report not found")
    return report


@router.patch("/evidence/{evidence_id}", response_model=EvidenceItem)
def update_evidence(evidence_id: str, payload: EvidenceUpdate) -> EvidenceItem:
    updated = lesson_store.update_evidence_review(evidence_id, payload)
    if updated is not None:
        return updated
    raise HTTPException(status_code=404, detail="Evidence not found")


def build_mock_report(lesson: Lesson) -> LessonReport:
    concept_id = "math.quadratic.discriminant"
    event = LessonEvent(
        id=new_id("evt"),
        lesson_id=lesson.id,
        time_label="08:12",
        event_type="explanation",
        summary="Teacher explained the discriminant and its relationship with roots.",
        concept_ids=[concept_id],
    )
    evidence = EvidenceItem(
        id=new_id("ev"),
        lesson_id=lesson.id,
        source_type="transcript",
        concept_ids=[concept_id],
        summary="A follow-up question focused on how the discriminant maps to root count.",
        evidence_strength=EvidenceStrength.MEDIUM,
    )
    support_need = SupportNeed(
        id=new_id("need"),
        lesson_id=lesson.id,
        scope="class_group",
        concept_id=concept_id,
        support_type="concept_explanation",
        evidence_ids=[evidence.id],
        evidence_strength=EvidenceStrength.MEDIUM,
        display_text="Current evidence suggests this concept may benefit from teacher review.",
    )
    action = TeachingAction(
        id=new_id("act"),
        lesson_id=lesson.id,
        action_type="new_example",
        concept_id=concept_id,
        title="Add a visual example",
        suggested_content=(
            "Use five minutes at the start of the next lesson to review how the "
            "discriminant relates to root count."
        ),
        evidence_ids=[evidence.id],
    )
    return LessonReport(
        lesson=lesson,
        events=[event],
        evidence=[evidence],
        support_needs=[support_need],
        teaching_actions=[action],
        data_sources_used=["transcript"],
        data_sources_missing=["slides", "quiz"],
    )
