import type {
  AnalysisStatus,
  EvidenceItem,
  EvidenceStrength,
  Lesson,
  LessonEvent,
  LessonReport,
  ReviewStatus,
  SupportNeed,
  TeachingAction
} from "@teacher-copilot/schemas";

const DEFAULT_API_BASE_URL = "http://127.0.0.1:8010";

const configuredApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || DEFAULT_API_BASE_URL;

export const apiBaseUrl = configuredApiBaseUrl.replace(/\/$/, "");

interface ApiLesson {
  id: string;
  title: string;
  class_group_id: string;
  teacher_id: string;
  started_at: string;
  analysis_status: AnalysisStatus;
  teacher_review_status: ReviewStatus;
}

interface ApiLessonSource {
  id: string;
  lesson_id: string;
  source_type: string;
  content: string;
  created_at: string;
}

interface ApiAnalysisJob {
  id: string;
  lesson_id: string;
  status: AnalysisStatus;
  current_stage: string;
  trace_id: string;
  created_at: string;
}

interface ApiLessonEvent {
  id: string;
  lesson_id: string;
  time_label: string;
  event_type: string;
  summary: string;
  concept_ids: string[];
}

interface ApiEvidenceItem {
  id: string;
  lesson_id: string;
  source_type: string;
  concept_ids: string[];
  summary: string;
  evidence_strength: EvidenceStrength;
  teacher_review_status: ReviewStatus;
}

interface ApiSupportNeed {
  id: string;
  lesson_id: string;
  scope: SupportNeed["scope"];
  concept_id: string;
  support_type: string;
  evidence_ids: string[];
  evidence_strength: EvidenceStrength;
  display_text: string;
  teacher_review_status: ReviewStatus;
}

interface ApiTeachingAction {
  id: string;
  lesson_id: string;
  action_type: string;
  concept_id: string;
  title: string;
  suggested_content: string;
  evidence_ids: string[];
  teacher_status: TeachingAction["teacherStatus"];
}

interface ApiLessonReport {
  lesson: ApiLesson;
  events: ApiLessonEvent[];
  evidence: ApiEvidenceItem[];
  support_needs: ApiSupportNeed[];
  teaching_actions: ApiTeachingAction[];
  data_sources_used: string[];
  data_sources_missing: string[];
}

export interface LessonSource {
  id: string;
  lessonId: string;
  sourceType: string;
  content: string;
  createdAt: string;
}

export interface AnalysisJob {
  id: string;
  lessonId: string;
  status: AnalysisStatus;
  currentStage: string;
  traceId: string;
  createdAt: string;
}

export interface LessonCreatePayload {
  title: string;
  classGroupId: string;
  teacherId: string;
}

export interface LessonSourcePayload {
  sourceType: string;
  content: string;
}

export interface EvidenceUpdatePayload {
  teacherReviewStatus: ReviewStatus;
  conceptIds?: string[];
  teacherNote?: string;
}

class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers
    }
  });

  if (!response.ok) {
    const detail = await readErrorDetail(response);
    throw new ApiError(detail || `请求失败：HTTP ${response.status}`, response.status);
  }

  return (await response.json()) as T;
}

async function readErrorDetail(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as { detail?: string };
    return payload.detail || "";
  } catch {
    return "";
  }
}

export async function createLesson(payload: LessonCreatePayload): Promise<Lesson> {
  const lesson = await requestJson<ApiLesson>("/api/lessons", {
    method: "POST",
    body: JSON.stringify({
      title: payload.title,
      class_group_id: payload.classGroupId,
      teacher_id: payload.teacherId
    })
  });

  return mapLesson(lesson);
}

export async function listLessons(): Promise<Lesson[]> {
  const lessons = await requestJson<ApiLesson[]>("/api/lessons");
  return lessons.map(mapLesson);
}

export async function addLessonSource(
  lessonId: string,
  payload: LessonSourcePayload
): Promise<LessonSource> {
  const source = await requestJson<ApiLessonSource>(`/api/lessons/${lessonId}/sources`, {
    method: "POST",
    body: JSON.stringify({
      source_type: payload.sourceType,
      content: payload.content
    })
  });

  return mapLessonSource(source);
}

export async function listLessonSources(lessonId: string): Promise<LessonSource[]> {
  const sources = await requestJson<ApiLessonSource[]>(`/api/lessons/${lessonId}/sources`);
  return sources.map(mapLessonSource);
}

export async function createAnalysisJob(lessonId: string): Promise<AnalysisJob> {
  const job = await requestJson<ApiAnalysisJob>(`/api/lessons/${lessonId}/analysis-jobs`, {
    method: "POST"
  });

  return mapAnalysisJob(job);
}

export async function getLessonReport(lessonId: string): Promise<LessonReport> {
  const report = await requestJson<ApiLessonReport>(`/api/lessons/${lessonId}/report`);
  return mapLessonReport(report);
}

export async function updateEvidence(
  evidenceId: string,
  payload: EvidenceUpdatePayload
): Promise<EvidenceItem> {
  const evidence = await requestJson<ApiEvidenceItem>(`/api/evidence/${evidenceId}`, {
    method: "PATCH",
    body: JSON.stringify({
      teacher_review_status: payload.teacherReviewStatus,
      concept_ids: payload.conceptIds,
      teacher_note: payload.teacherNote
    })
  });

  return mapEvidence(evidence);
}

function mapLesson(lesson: ApiLesson): Lesson {
  return {
    id: lesson.id,
    title: lesson.title,
    classGroupId: lesson.class_group_id,
    teacherId: lesson.teacher_id,
    startedAt: lesson.started_at,
    analysisStatus: lesson.analysis_status,
    teacherReviewStatus: lesson.teacher_review_status
  };
}

function mapLessonSource(source: ApiLessonSource): LessonSource {
  return {
    id: source.id,
    lessonId: source.lesson_id,
    sourceType: source.source_type,
    content: source.content,
    createdAt: source.created_at
  };
}

function mapAnalysisJob(job: ApiAnalysisJob): AnalysisJob {
  return {
    id: job.id,
    lessonId: job.lesson_id,
    status: job.status,
    currentStage: job.current_stage,
    traceId: job.trace_id,
    createdAt: job.created_at
  };
}

function mapLessonEvent(event: ApiLessonEvent): LessonEvent {
  return {
    id: event.id,
    lessonId: event.lesson_id,
    timeLabel: event.time_label,
    eventType: event.event_type,
    summary: event.summary,
    conceptIds: event.concept_ids
  };
}

function mapEvidence(evidence: ApiEvidenceItem): EvidenceItem {
  return {
    id: evidence.id,
    lessonId: evidence.lesson_id,
    sourceType: evidence.source_type,
    conceptIds: evidence.concept_ids,
    summary: evidence.summary,
    evidenceStrength: evidence.evidence_strength,
    teacherReviewStatus: evidence.teacher_review_status
  };
}

function mapSupportNeed(need: ApiSupportNeed): SupportNeed {
  return {
    id: need.id,
    lessonId: need.lesson_id,
    scope: need.scope,
    conceptId: need.concept_id,
    supportType: need.support_type,
    evidenceIds: need.evidence_ids,
    evidenceStrength: need.evidence_strength,
    displayText: need.display_text,
    teacherReviewStatus: need.teacher_review_status
  };
}

function mapTeachingAction(action: ApiTeachingAction): TeachingAction {
  return {
    id: action.id,
    lessonId: action.lesson_id,
    actionType: action.action_type,
    conceptId: action.concept_id,
    title: action.title,
    suggestedContent: action.suggested_content,
    evidenceIds: action.evidence_ids,
    teacherStatus: action.teacher_status
  };
}

function mapLessonReport(report: ApiLessonReport): LessonReport {
  return {
    lesson: mapLesson(report.lesson),
    events: report.events.map(mapLessonEvent),
    evidence: report.evidence.map(mapEvidence),
    supportNeeds: report.support_needs.map(mapSupportNeed),
    teachingActions: report.teaching_actions.map(mapTeachingAction),
    dataSourcesUsed: report.data_sources_used,
    dataSourcesMissing: report.data_sources_missing
  };
}
