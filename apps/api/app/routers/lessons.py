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


router = APIRouter(tags=["lessons"])

LESSONS: dict[str, Lesson] = {}
SOURCES: dict[str, list[LessonSource]] = {}
JOBS: dict[str, AnalysisJob] = {}
REPORTS: dict[str, LessonReport] = {}


@router.post("/lessons", response_model=Lesson)
def create_lesson(payload: LessonCreate) -> Lesson:
    lesson = Lesson(
        id=new_id("lesson"),
        title=payload.title,
        class_group_id=payload.class_group_id,
        teacher_id=payload.teacher_id,
        started_at=payload.started_at or utc_now(),
    )
    LESSONS[lesson.id] = lesson
    SOURCES[lesson.id] = []
    return lesson


@router.get("/lessons", response_model=list[Lesson])
def list_lessons() -> list[Lesson]:
    return list(LESSONS.values())


@router.get("/lessons/{lesson_id}", response_model=Lesson)
def get_lesson(lesson_id: str) -> Lesson:
    lesson = LESSONS.get(lesson_id)
    if lesson is None:
        raise HTTPException(status_code=404, detail="Lesson not found")
    return lesson


@router.post("/lessons/{lesson_id}/sources", response_model=LessonSource)
def add_lesson_source(lesson_id: str, payload: LessonSourceCreate) -> LessonSource:
    if lesson_id not in LESSONS:
        raise HTTPException(status_code=404, detail="Lesson not found")
    source = LessonSource(
        id=new_id("source"),
        lesson_id=lesson_id,
        source_type=payload.source_type,
        content=payload.content,
        created_at=utc_now(),
    )
    SOURCES.setdefault(lesson_id, []).append(source)
    return source


@router.post("/lessons/{lesson_id}/analysis-jobs", response_model=AnalysisJob)
def create_analysis_job(lesson_id: str) -> AnalysisJob:
    lesson = LESSONS.get(lesson_id)
    if lesson is None:
        raise HTTPException(status_code=404, detail="Lesson not found")
    if not SOURCES.get(lesson_id):
        raise HTTPException(status_code=400, detail="At least one lesson source is required")

    job = AnalysisJob(
        id=new_id("job"),
        lesson_id=lesson_id,
        status=AnalysisStatus.NEEDS_REVIEW,
        current_stage="report_assembly",
        trace_id=new_id("trc"),
        created_at=utc_now(),
    )
    JOBS[job.id] = job
    LESSONS[lesson_id] = lesson.model_copy(update={"analysis_status": AnalysisStatus.NEEDS_REVIEW})
    REPORTS[lesson_id] = build_mock_report(LESSONS[lesson_id])
    return job


@router.get("/analysis-jobs/{job_id}", response_model=AnalysisJob)
def get_analysis_job(job_id: str) -> AnalysisJob:
    job = JOBS.get(job_id)
    if job is None:
        raise HTTPException(status_code=404, detail="Analysis job not found")
    return job


@router.get("/lessons/{lesson_id}/report", response_model=LessonReport)
def get_lesson_report(lesson_id: str) -> LessonReport:
    report = REPORTS.get(lesson_id)
    if report is None:
        raise HTTPException(status_code=404, detail="Lesson report not found")
    return report


@router.patch("/evidence/{evidence_id}", response_model=EvidenceItem)
def update_evidence(evidence_id: str, payload: EvidenceUpdate) -> EvidenceItem:
    for lesson_id, report in REPORTS.items():
        for index, item in enumerate(report.evidence):
            if item.id == evidence_id:
                updated = item.model_copy(
                    update={
                        "teacher_review_status": payload.teacher_review_status,
                        "concept_ids": payload.concept_ids or item.concept_ids,
                    }
                )
                report.evidence[index] = updated
                REPORTS[lesson_id] = report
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
