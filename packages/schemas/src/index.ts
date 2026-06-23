export type AnalysisStatus = "pending" | "processing" | "needs_review" | "reviewed" | "failed";

export type ReviewStatus = "unreviewed" | "confirmed" | "corrected" | "dismissed" | "deleted";

export type EvidenceStrength = "high" | "medium" | "low" | "insufficient";

export interface Lesson {
  id: string;
  title: string;
  classGroupId: string;
  teacherId: string;
  startedAt: string;
  analysisStatus: AnalysisStatus;
  teacherReviewStatus: ReviewStatus;
}

export interface LessonEvent {
  id: string;
  lessonId: string;
  timeLabel: string;
  eventType: string;
  summary: string;
  conceptIds: string[];
}

export interface EvidenceItem {
  id: string;
  lessonId: string;
  sourceType: string;
  conceptIds: string[];
  summary: string;
  evidenceStrength: EvidenceStrength;
  teacherReviewStatus: ReviewStatus;
}

export interface SupportNeed {
  id: string;
  lessonId: string;
  scope: "concept" | "class_group" | "group" | "student";
  conceptId: string;
  supportType: string;
  evidenceIds: string[];
  evidenceStrength: EvidenceStrength;
  displayText: string;
  teacherReviewStatus: ReviewStatus;
}

export interface TeachingAction {
  id: string;
  lessonId: string;
  actionType: string;
  conceptId: string;
  title: string;
  suggestedContent: string;
  evidenceIds: string[];
  teacherStatus: "proposed" | "accepted" | "edited" | "dismissed" | "completed";
}

export interface LessonReport {
  lesson: Lesson;
  events: LessonEvent[];
  evidence: EvidenceItem[];
  supportNeeds: SupportNeed[];
  teachingActions: TeachingAction[];
  dataSourcesUsed: string[];
  dataSourcesMissing: string[];
}
