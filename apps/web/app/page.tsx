"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { EvidenceItem, Lesson, LessonReport, ReviewStatus } from "@teacher-copilot/schemas";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  FolderOpen,
  History,
  Lightbulb,
  ListChecks,
  Loader2,
  RefreshCw,
  SearchCheck,
  Upload,
  XCircle
} from "lucide-react";

import {
  addLessonSource,
  apiBaseUrl,
  createAnalysisJob,
  createLesson,
  getLessonReport,
  listLessonSources,
  listLessons,
  updateEvidence
} from "@/lib/api";
import type { AnalysisJob, LessonSource } from "@/lib/api";

const defaultTranscript = `08:12 老师：今天我们看一元二次方程的判别式，重点是 Δ 和根的数量关系。
12:30 学生：如果 Δ 小于 0，是不是因为开方开不出来，所以没有实数根？
18:40 老师：对，这里可以从平方数非负来理解。我们再看一个例子。
32:05 学生练习时，几位同学把 b² - 4ac 里的符号代错了。`;

const navItems = [
  { label: "课堂", icon: BookOpen, active: true },
  { label: "证据", icon: SearchCheck, active: false },
  { label: "行动", icon: ListChecks, active: false },
  { label: "设置", icon: ClipboardCheck, active: false }
];

const reviewStatusLabel: Record<ReviewStatus, string> = {
  unreviewed: "待复核",
  confirmed: "已确认",
  corrected: "需修正",
  dismissed: "不采用",
  deleted: "已删除"
};

const evidenceStrengthLabel: Record<EvidenceItem["evidenceStrength"], string> = {
  high: "强",
  medium: "中",
  low: "弱",
  insufficient: "不足"
};

type WorkflowStep = "idle" | "lesson" | "source" | "analysis" | "report" | "done";

const workflowSteps: Array<{ id: Exclude<WorkflowStep, "idle" | "done">; label: string }> = [
  { id: "lesson", label: "创建课堂" },
  { id: "source", label: "上传转写" },
  { id: "analysis", label: "生成分析" },
  { id: "report", label: "读取报告" }
];

export default function Home() {
  const [title, setTitle] = useState("一元二次方程判别式");
  const [classGroupId, setClassGroupId] = useState("初三数学 2 班");
  const [teacherId, setTeacherId] = useState("teacher_demo");
  const [transcript, setTranscript] = useState(defaultTranscript);
  const [report, setReport] = useState<LessonReport | null>(null);
  const [lessonSource, setLessonSource] = useState<LessonSource | null>(null);
  const [analysisJob, setAnalysisJob] = useState<AnalysisJob | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [workflowStep, setWorkflowStep] = useState<WorkflowStep>("idle");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoadingLessons, setIsLoadingLessons] = useState(false);
  const [loadingLessonId, setLoadingLessonId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [reviewingAction, setReviewingAction] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("填写课堂信息并上传转写后，即可生成一份待复核报告。");
  const [errorMessage, setErrorMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isBusy = isGenerating || Boolean(loadingLessonId);

  useEffect(() => {
    void refreshLessons({ loadLatest: true, silent: true });
  }, []);

  const evidenceById = useMemo(() => {
    return new Map((report?.evidence ?? []).map((item) => [item.id, item]));
  }, [report]);

  const reviewedEvidenceCount = report?.evidence.filter((item) => item.teacherReviewStatus !== "unreviewed").length ?? 0;
  const pendingEvidenceCount = (report?.evidence.length ?? 0) - reviewedEvidenceCount;
  const lessonSubtitle = report
    ? `${report.lesson.classGroupId} · ${formatDateTime(report.lesson.startedAt)} · 数据源：${formatSourceList(
        report.dataSourcesUsed
      )}`
    : `API：${apiBaseUrl} · 当前报告将在生成后显示`;

  async function refreshLessons(options: { loadLatest?: boolean; silent?: boolean } = {}) {
    if (!options.silent) {
      setIsLoadingLessons(true);
    }

    try {
      const fetchedLessons = await listLessons();
      setLessons(fetchedLessons);

      if (options.loadLatest && fetchedLessons.length > 0) {
        const latestWithReport = fetchedLessons.find((lesson) => lesson.analysisStatus !== "pending");
        if (latestWithReport) {
          await handleOpenLesson(latestWithReport, { refreshAfterLoad: false, silent: true });
        }
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "读取历史课堂失败，请稍后重试。");
    } finally {
      if (!options.silent) {
        setIsLoadingLessons(false);
      }
    }
  }

  async function handleGenerateReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setErrorMessage("请填写课堂标题。");
      return;
    }

    if (!transcript.trim()) {
      setErrorMessage("请粘贴或导入课堂转写内容。");
      return;
    }

    setIsGenerating(true);
    setErrorMessage("");
    setReport(null);
    setLessonSource(null);
    setAnalysisJob(null);

    try {
      setWorkflowStep("lesson");
      setStatusMessage("正在创建课堂记录...");
      const createdLesson = await createLesson({
        title: title.trim(),
        classGroupId: classGroupId.trim() || "class_demo",
        teacherId: teacherId.trim() || "teacher_demo"
      });

      setWorkflowStep("source");
      setStatusMessage("正在上传课堂转写...");
      const createdSource = await addLessonSource(createdLesson.id, {
        sourceType: "transcript",
        content: transcript.trim()
      });
      setLessonSource(createdSource);

      setWorkflowStep("analysis");
      setStatusMessage("正在生成 AI 分析草案...");
      const createdJob = await createAnalysisJob(createdLesson.id);
      setAnalysisJob(createdJob);

      setWorkflowStep("report");
      setStatusMessage("正在读取报告...");
      const generatedReport = await getLessonReport(createdLesson.id);
      setReport(generatedReport);
      setSelectedLessonId(generatedReport.lesson.id);
      setWorkflowStep("done");
      setStatusMessage("报告已生成，请逐条复核证据后再采纳教学建议。");
      void refreshLessons({ silent: true });
    } catch (error) {
      setWorkflowStep("idle");
      setErrorMessage(error instanceof Error ? error.message : "生成报告失败，请稍后重试。");
      setStatusMessage("生成流程已停止，课堂信息仍保留在表单中。");
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleOpenLesson(
    lesson: Lesson,
    options: { refreshAfterLoad?: boolean; silent?: boolean } = {}
  ) {
    setLoadingLessonId(lesson.id);
    setErrorMessage("");

    try {
      const sources = await listLessonSources(lesson.id);
      const latestTranscriptSource =
        sources.filter((source) => source.sourceType === "transcript").at(-1) ?? sources.at(-1) ?? null;

      setTitle(lesson.title);
      setClassGroupId(lesson.classGroupId);
      setTeacherId(lesson.teacherId);
      setLessonSource(latestTranscriptSource);
      setAnalysisJob(null);
      setSelectedLessonId(lesson.id);

      if (latestTranscriptSource) {
        setTranscript(latestTranscriptSource.content);
      }

      const loadedReport = await getLessonReport(lesson.id);
      setReport(loadedReport);
      setWorkflowStep("done");
      setStatusMessage(`已打开历史课堂“${lesson.title}”。`);

      if (options.refreshAfterLoad !== false) {
        void refreshLessons({ silent: true });
      }
    } catch (error) {
      setReport(null);
      setWorkflowStep("idle");
      setStatusMessage("这节课还没有可打开的报告，可以重新上传转写并生成。");
      if (!options.silent) {
        setErrorMessage(error instanceof Error ? error.message : "打开历史课堂失败，请稍后重试。");
      }
    } finally {
      setLoadingLessonId(null);
    }
  }

  async function handleEvidenceReview(evidence: EvidenceItem, teacherReviewStatus: ReviewStatus) {
    const actionKey = `${evidence.id}:${teacherReviewStatus}`;
    setReviewingAction(actionKey);
    setErrorMessage("");

    try {
      const updatedEvidence = await updateEvidence(evidence.id, {
        teacherReviewStatus,
        conceptIds: evidence.conceptIds
      });

      setReport((currentReport) => {
        if (!currentReport) {
          return currentReport;
        }

        return {
          ...currentReport,
          evidence: currentReport.evidence.map((item) =>
            item.id === updatedEvidence.id ? updatedEvidence : item
          )
        };
      });
      setStatusMessage(`证据已标记为“${reviewStatusLabel[teacherReviewStatus]}”。`);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "证据复核失败，请稍后重试。");
    } finally {
      setReviewingAction(null);
    }
  }

  async function handleTranscriptFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const content = await file.text();
      setTranscript(content);
      setStatusMessage(`已读取转写文件：${file.name}`);
      setErrorMessage("");
    } catch {
      setErrorMessage("读取文件失败，请确认文件为文本格式。");
    } finally {
      event.target.value = "";
    }
  }

  function handleResetDraft() {
    setReport(null);
    setLessonSource(null);
    setAnalysisJob(null);
    setSelectedLessonId(null);
    setWorkflowStep("idle");
    setErrorMessage("");
    setStatusMessage("已回到课堂录入状态，可以重新生成报告。");
  }

  function scrollToEvidence(evidenceId: string) {
    document.getElementById(`evidence-${evidenceId}`)?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Teacher Copilot navigation">
        <div className="brand">
          <span className="brand-mark">
            <BookOpen size={20} aria-hidden="true" />
          </span>
          <span>Teacher Copilot</span>
        </div>
        <nav className="nav">
          {navItems.map((item) => (
            <span className={`nav-link${item.active ? " active" : ""}`} key={item.label}>
              <item.icon size={18} aria-hidden="true" />
              <span>{item.label}</span>
            </span>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">课后复盘工作台</p>
            <h1>{report?.lesson.title ?? "创建课堂分析报告"}</h1>
            <p className="subtle">{lessonSubtitle}</p>
          </div>
          <div className="action-row" aria-label="lesson actions">
            <button className="button secondary" type="button" onClick={() => fileInputRef.current?.click()}>
              <Upload size={18} aria-hidden="true" />
              导入转写
            </button>
            <button className="button secondary" type="button" onClick={handleResetDraft} disabled={isBusy}>
              <RefreshCw size={18} aria-hidden="true" />
              重新开始
            </button>
          </div>
        </header>

        <section className="panel setup-panel" aria-labelledby="lesson-form-title">
          <form className="lesson-form" onSubmit={handleGenerateReport}>
            <div className="panel-header compact">
              <div>
                <h2 id="lesson-form-title">课堂资料</h2>
                <p className="subtle">创建课堂、上传转写并生成一份需要教师复核的 AI 报告。</p>
              </div>
              <button className="button" type="submit" disabled={isBusy}>
                {isGenerating ? (
                  <Loader2 className="spin" size={18} aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={18} aria-hidden="true" />
                )}
                {isGenerating ? "生成中" : report ? "重新生成报告" : "生成报告"}
              </button>
            </div>

            <div className="form-grid">
              <label className="field">
                <span>课堂标题</span>
                <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="例如：一元二次方程判别式" />
              </label>
              <label className="field">
                <span>班级 / 课程</span>
                <input value={classGroupId} onChange={(event) => setClassGroupId(event.target.value)} placeholder="例如：初三数学 2 班" />
              </label>
              <label className="field">
                <span>教师标识</span>
                <input value={teacherId} onChange={(event) => setTeacherId(event.target.value)} placeholder="teacher_demo" />
              </label>
            </div>

            <label className="field transcript-field">
              <span>课堂转写</span>
              <textarea
                value={transcript}
                onChange={(event) => setTranscript(event.target.value)}
                placeholder="粘贴课堂语音转写、课后答疑文本或其他课堂互动记录。"
                rows={7}
              />
            </label>

            <input
              ref={fileInputRef}
              className="visually-hidden"
              type="file"
              accept=".txt,.md,text/plain,text/markdown"
              onChange={handleTranscriptFile}
            />
          </form>

          <aside className="workflow-box" aria-label="生成状态">
            <div className={`status-line${errorMessage ? " error" : ""}`} aria-live="polite">
              {errorMessage ? <AlertCircle size={18} aria-hidden="true" /> : <CheckCircle2 size={18} aria-hidden="true" />}
              <span>{errorMessage || statusMessage}</span>
            </div>
            <div className="workflow-list">
              {workflowSteps.map((step) => (
                <div className={`workflow-step ${getWorkflowStepState(workflowStep, step.id)}`} key={step.id}>
                  <span className="workflow-dot" aria-hidden="true" />
                  <span>{step.label}</span>
                </div>
              ))}
            </div>
            <dl className="run-meta">
              <div>
                <dt>Source</dt>
                <dd>{lessonSource ? lessonSource.id : "待上传"}</dd>
              </div>
              <div>
                <dt>Job</dt>
                <dd>{analysisJob ? `${analysisJob.status} · ${analysisJob.currentStage}` : "待生成"}</dd>
              </div>
            </dl>

            <section className="history-section" aria-labelledby="history-title">
              <div className="history-title-row">
                <div>
                  <h2 id="history-title">
                    <History size={17} aria-hidden="true" />
                    最近课堂
                  </h2>
                  <p className="subtle">可恢复已生成的报告和转写。</p>
                </div>
                <button className="icon-button" type="button" onClick={() => refreshLessons()} disabled={isBusy}>
                  <RefreshCw size={16} aria-hidden="true" />
                  <span className="visually-hidden">刷新历史课堂</span>
                </button>
              </div>
              {isLoadingLessons ? (
                <div className="history-empty">
                  <Loader2 className="spin" size={16} aria-hidden="true" />
                  正在读取...
                </div>
              ) : lessons.length === 0 ? (
                <div className="history-empty">暂无历史课堂。</div>
              ) : (
                <div className="history-list">
                  {lessons.map((lesson) => (
                    <button
                      className={`history-item${lesson.id === selectedLessonId ? " active" : ""}`}
                      type="button"
                      key={lesson.id}
                      disabled={isBusy}
                      onClick={() => handleOpenLesson(lesson)}
                    >
                      {loadingLessonId === lesson.id ? (
                        <Loader2 className="spin" size={17} aria-hidden="true" />
                      ) : (
                        <FolderOpen size={17} aria-hidden="true" />
                      )}
                      <span>
                        <strong>{lesson.title}</strong>
                        <small>
                          {formatDateTime(lesson.startedAt)} · {formatAnalysisStatus(lesson.analysisStatus)}
                        </small>
                      </span>
                      <span className={`badge compact ${lesson.teacherReviewStatus === "confirmed" ? "confirmed" : "review"}`}>
                        {reviewStatusLabel[lesson.teacherReviewStatus]}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </aside>
        </section>

        <section className="metric-row" aria-label="lesson summary">
          <div className="metric">
            <div className="metric-value">{report ? collectConceptIds(report).length : 0}</div>
            <div className="metric-label">识别知识点</div>
          </div>
          <div className="metric">
            <div className="metric-value">{pendingEvidenceCount}</div>
            <div className="metric-label">待复核证据</div>
          </div>
          <div className="metric">
            <div className="metric-value">{report?.evidence.length ?? 0}</div>
            <div className="metric-label">证据卡片</div>
          </div>
          <div className="metric">
            <div className="metric-value">{report?.teachingActions.length ?? 0}</div>
            <div className="metric-label">行动建议</div>
          </div>
        </section>

        {!report ? (
          <section className="empty-state" aria-label="empty report">
            <FileText size={34} aria-hidden="true" />
            <div>
              <h2>尚未生成报告</h2>
              <p className="subtle">点击“生成报告”后，系统会通过 API 创建课堂、上传转写、生成报告草案，并在这里显示证据与建议。</p>
            </div>
          </section>
        ) : (
          <>
            <div className="dashboard-grid">
              <section className="panel" aria-labelledby="support-needs-title">
                <div className="panel-header">
                  <div>
                    <h2 id="support-needs-title">知识点支持需求</h2>
                    <p className="subtle">建议来自当前证据，需由教师确认后再进入教学计划。</p>
                  </div>
                  <span className="badge review">{pendingEvidenceCount} 条证据待复核</span>
                </div>
                <div className="panel-body">
                  <div className="item-list">
                    {report.supportNeeds.map((item) => {
                      const linkedEvidence = item.evidenceIds
                        .map((evidenceId) => evidenceById.get(evidenceId))
                        .filter((evidence): evidence is EvidenceItem => Boolean(evidence));

                      return (
                        <article className="item-card" key={item.id}>
                          <div className="item-card-header">
                            <div>
                              <h3>{formatConceptId(item.conceptId)}</h3>
                              <p className="subtle">{formatToken(item.supportType)}</p>
                            </div>
                            <span className={`badge ${item.teacherReviewStatus === "confirmed" ? "confirmed" : "review"}`}>
                              {reviewStatusLabel[item.teacherReviewStatus]}
                            </span>
                          </div>
                          <p>{item.displayText}</p>
                          {linkedEvidence.length > 0 ? (
                            <p className="subtle evidence-summary">证据摘要：{linkedEvidence.map((evidence) => evidence.summary).join("；")}</p>
                          ) : null}
                          <p className="evidence-line">
                            <FileText size={16} aria-hidden="true" />
                            证据强度：{evidenceStrengthLabel[item.evidenceStrength]} · 关联证据 {item.evidenceIds.length} 条
                          </p>
                          <div className="chip-row" aria-label="concept ids">
                            <span className="chip">{item.conceptId}</span>
                          </div>
                          <div className="action-row">
                            {item.evidenceIds.map((evidenceId) => (
                              <button
                                className="text-button"
                                type="button"
                                key={evidenceId}
                                onClick={() => scrollToEvidence(evidenceId)}
                              >
                                <SearchCheck size={16} aria-hidden="true" />
                                查看证据
                              </button>
                            ))}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </section>

              <aside className="panel" aria-labelledby="timeline-title">
                <div className="panel-header">
                  <div>
                    <h2 id="timeline-title">课堂证据时间流</h2>
                    <p className="subtle">按课堂时间回看生成报告所依据的片段。</p>
                  </div>
                </div>
                <div className="panel-body">
                  <div className="timeline">
                    {report.events.map((item) => (
                      <div className="timeline-item" key={item.id}>
                        <div className="time">{item.timeLabel}</div>
                        <div>
                          <h3>{formatToken(item.eventType)}</h3>
                          <p className="subtle">{item.summary}</p>
                          <div className="chip-row">
                            {item.conceptIds.map((conceptId) => (
                              <span className="chip" key={conceptId}>
                                {conceptId}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>

            <section className="panel evidence-panel" aria-labelledby="evidence-title">
              <div className="panel-header">
                <div>
                  <h2 id="evidence-title">证据复核</h2>
                  <p className="subtle">AI 只提供草案。每条证据都需要教师确认、修正或不采用。</p>
                </div>
                <span className="badge confirmed">{reviewedEvidenceCount} / {report.evidence.length} 已复核</span>
              </div>
              <div className="panel-body">
                <div className="item-list">
                  {report.evidence.map((item) => (
                    <article className="item-card evidence-card" id={`evidence-${item.id}`} key={item.id}>
                      <div className="item-card-header">
                        <div>
                          <h3>{formatSource(item.sourceType)} · {item.id}</h3>
                          <p className="subtle">关联知识点：{item.conceptIds.map(formatConceptId).join("、")}</p>
                        </div>
                        <span className={`badge ${item.teacherReviewStatus === "confirmed" ? "confirmed" : "review"}`}>
                          {reviewStatusLabel[item.teacherReviewStatus]}
                        </span>
                      </div>
                      <p>{item.summary}</p>
                      <p className="evidence-line">
                        <FileText size={16} aria-hidden="true" />
                        证据强度：{evidenceStrengthLabel[item.evidenceStrength]} · {item.conceptIds.join(", ")}
                      </p>
                      <div className="action-row">
                        <ReviewButton
                          evidence={item}
                          status="confirmed"
                          reviewingAction={reviewingAction}
                          onReview={handleEvidenceReview}
                        />
                        <ReviewButton
                          evidence={item}
                          status="corrected"
                          reviewingAction={reviewingAction}
                          onReview={handleEvidenceReview}
                        />
                        <ReviewButton
                          evidence={item}
                          status="dismissed"
                          reviewingAction={reviewingAction}
                          onReview={handleEvidenceReview}
                        />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="panel actions-panel" aria-labelledby="actions-title">
              <div className="panel-header">
                <div>
                  <h2 id="actions-title">教学行动建议</h2>
                  <p className="subtle">建议不会自动发布给学生，也不用于教师考核。</p>
                </div>
              </div>
              <div className="panel-body">
                <div className="item-list action-suggestion-list">
                  {report.teachingActions.map((action) => (
                    <article className="notice action-suggestion" key={action.id}>
                      <div>
                        <h3>{action.title}</h3>
                        <p>{action.suggestedContent}</p>
                        <p className="subtle">
                          关联知识点：{formatConceptId(action.conceptId)} · 关联证据 {action.evidenceIds.length} 条
                        </p>
                      </div>
                      <Lightbulb size={20} aria-hidden="true" />
                    </article>
                  ))}
                </div>
                {report.dataSourcesMissing.length > 0 ? (
                  <p className="missing-source">
                    未使用的数据源：{formatSourceList(report.dataSourcesMissing)}。当前建议只基于已上传资料生成。
                  </p>
                ) : null}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );

}

interface ReviewButtonProps {
  evidence: EvidenceItem;
  status: ReviewStatus;
  reviewingAction: string | null;
  onReview: (evidence: EvidenceItem, status: ReviewStatus) => Promise<void>;
}

function ReviewButton({ evidence, status, reviewingAction, onReview }: ReviewButtonProps) {
  const actionKey = `${evidence.id}:${status}`;
  const isLoading = reviewingAction === actionKey;
  const isSelected = evidence.teacherReviewStatus === status;

  const Icon = status === "confirmed" ? CheckCircle2 : status === "corrected" ? ClipboardCheck : XCircle;

  return (
    <button
      className={`text-button${isSelected ? " selected" : ""}`}
      type="button"
      disabled={Boolean(reviewingAction)}
      onClick={() => onReview(evidence, status)}
    >
      {isLoading ? <Loader2 className="spin" size={16} aria-hidden="true" /> : <Icon size={16} aria-hidden="true" />}
      {reviewStatusLabel[status]}
    </button>
  );
}

function getWorkflowStepState(current: WorkflowStep, step: Exclude<WorkflowStep, "idle" | "done">) {
  if (current === "done") {
    return "complete";
  }

  if (current === step) {
    return "active";
  }

  const currentIndex = workflowSteps.findIndex((item) => item.id === current);
  const stepIndex = workflowSteps.findIndex((item) => item.id === step);

  if (currentIndex > stepIndex) {
    return "complete";
  }

  return "pending";
}

function collectConceptIds(report: LessonReport) {
  return Array.from(
    new Set([
      ...report.events.flatMap((event) => event.conceptIds),
      ...report.evidence.flatMap((evidence) => evidence.conceptIds),
      ...report.supportNeeds.map((need) => need.conceptId),
      ...report.teachingActions.map((action) => action.conceptId)
    ])
  );
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function formatSourceList(sources: string[]) {
  if (sources.length === 0) {
    return "暂无";
  }

  return sources.map(formatSource).join("、");
}

function formatSource(source: string) {
  const labels: Record<string, string> = {
    transcript: "课堂转写",
    slides: "课件",
    quiz: "小测"
  };

  return labels[source] ?? formatToken(source);
}

function formatAnalysisStatus(status: Lesson["analysisStatus"]) {
  const labels: Record<Lesson["analysisStatus"], string> = {
    pending: "待分析",
    processing: "分析中",
    needs_review: "待复核",
    reviewed: "已复核",
    failed: "失败"
  };

  return labels[status];
}

function formatConceptId(conceptId: string) {
  return conceptId.split(".").at(-1)?.replaceAll("_", " ") ?? conceptId;
}

function formatToken(value: string) {
  return value
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
