from datetime import datetime, timezone
from enum import StrEnum
from uuid import uuid4

from pydantic import BaseModel, Field


def new_id(prefix: str) -> str:
    return f"{prefix}_{uuid4().hex[:12]}"


class AnalysisStatus(StrEnum):
    PENDING = "pending"
    PROCESSING = "processing"
    NEEDS_REVIEW = "needs_review"
    REVIEWED = "reviewed"
    FAILED = "failed"


class ReviewStatus(StrEnum):
    UNREVIEWED = "unreviewed"
    CONFIRMED = "confirmed"
    CORRECTED = "corrected"
    DISMISSED = "dismissed"
    DELETED = "deleted"


class EvidenceStrength(StrEnum):
    HIGH = "high"
    MEDIUM = "medium"
    LOW = "low"
    INSUFFICIENT = "insufficient"


class LessonCreate(BaseModel):
    title: str = Field(min_length=1)
    class_group_id: str = Field(default="class_demo")
    teacher_id: str = Field(default="teacher_demo")
    started_at: datetime | None = None


class Lesson(BaseModel):
    id: str
    title: str
    class_group_id: str
    teacher_id: str
    started_at: datetime
    analysis_status: AnalysisStatus = AnalysisStatus.PENDING
    teacher_review_status: ReviewStatus = ReviewStatus.UNREVIEWED


class LessonSourceCreate(BaseModel):
    source_type: str = Field(default="transcript")
    content: str = Field(min_length=1)


class LessonSource(BaseModel):
    id: str
    lesson_id: str
    source_type: str
    content: str
    created_at: datetime


class AnalysisJob(BaseModel):
    id: str
    lesson_id: str
    status: AnalysisStatus
    current_stage: str
    trace_id: str
    created_at: datetime


class LessonEvent(BaseModel):
    id: str
    lesson_id: str
    time_label: str
    event_type: str
    summary: str
    concept_ids: list[str]


class EvidenceItem(BaseModel):
    id: str
    lesson_id: str
    source_type: str
    concept_ids: list[str]
    summary: str
    evidence_strength: EvidenceStrength
    teacher_review_status: ReviewStatus = ReviewStatus.UNREVIEWED


class SupportNeed(BaseModel):
    id: str
    lesson_id: str
    scope: str
    concept_id: str
    support_type: str
    evidence_ids: list[str]
    evidence_strength: EvidenceStrength
    display_text: str
    teacher_review_status: ReviewStatus = ReviewStatus.UNREVIEWED


class TeachingAction(BaseModel):
    id: str
    lesson_id: str
    action_type: str
    concept_id: str
    title: str
    suggested_content: str
    evidence_ids: list[str]
    teacher_status: str = "proposed"


class LessonReport(BaseModel):
    lesson: Lesson
    events: list[LessonEvent]
    evidence: list[EvidenceItem]
    support_needs: list[SupportNeed]
    teaching_actions: list[TeachingAction]
    data_sources_used: list[str]
    data_sources_missing: list[str]


class EvidenceUpdate(BaseModel):
    teacher_review_status: ReviewStatus
    concept_ids: list[str] | None = None
    teacher_note: str | None = None


def utc_now() -> datetime:
    return datetime.now(timezone.utc)
