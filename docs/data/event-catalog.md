# 领域事件目录

## 1. 设计目标

领域事件目录用于统一系统内的事件命名、触发条件和消费者。具体消息信封遵守：[通用消息协议](../engineering/message-protocol.md)。

## 2. 事件命名规则

格式：

```text
domain.resource.action
```

示例：

- `lesson.created`
- `analysis.job.requested`
- `evidence.review.corrected`

## 3. 课堂事件

| 事件名 | 触发条件 | 生产者 | 消费者 |
| --- | --- | --- | --- |
| lesson.created | 教师创建课堂 | Lesson Service | API、Audit |
| lesson.source.uploaded | 课堂数据上传完成 | Lesson Service | AI Worker |
| lesson.report.loaded | 教师打开报告 | Report API | Audit |
| lesson.deleted | 删除课堂 | Lesson Service | Storage、Search、Audit |

## 4. 分析任务事件

| 事件名 | 触发条件 | 生产者 | 消费者 |
| --- | --- | --- | --- |
| analysis.job.requested | 请求分析课堂 | Lesson Service | AI Worker |
| analysis.job.started | Worker 开始任务 | AI Worker | Lesson Service |
| analysis.stage.started | 阶段开始 | AI Worker | Monitoring |
| analysis.stage.completed | 阶段完成 | AI Worker | Lesson Service、Evidence Service |
| analysis.stage.failed | 阶段失败 | AI Worker | Lesson Service、Monitoring |
| analysis.job.completed | 全部分析完成 | AI Worker | Report Service |
| analysis.job.failed | 分析任务失败 | AI Worker | Lesson Service |

## 5. 证据事件

| 事件名 | 触发条件 | 生产者 | 消费者 |
| --- | --- | --- | --- |
| evidence.created | 生成证据对象 | Evidence Service | Report Service |
| evidence.review.confirmed | 教师确认 | Evidence Service | Support Analysis |
| evidence.review.corrected | 教师修正 | Evidence Service | Support Analysis、Audit |
| evidence.review.dismissed | 教师忽略 | Evidence Service | Report Service |
| evidence.deleted | 教师删除或隐藏 | Evidence Service | Report Service、Audit |

## 6. 支持需求事件

| 事件名 | 触发条件 | 生产者 | 消费者 |
| --- | --- | --- | --- |
| support_need.created | 生成支持需求 | Support Analysis | Report Service |
| support_need.confirmed | 教师确认 | Support Analysis | Decision Support |
| support_need.corrected | 教师修正 | Support Analysis | Decision Support |
| support_need.dismissed | 教师忽略 | Support Analysis | Decision Support |

## 7. 教学行动事件

| 事件名 | 触发条件 | 生产者 | 消费者 |
| --- | --- | --- | --- |
| teaching_action.proposed | 生成行动建议 | Decision Support | Teacher Copilot |
| teaching_action.accepted | 教师采纳 | Teacher Copilot | Audit |
| teaching_action.edited | 教师修改 | Teacher Copilot | Audit |
| teaching_action.dismissed | 教师忽略 | Teacher Copilot | Audit |
| teaching_action.completed | 教师标记完成 | Teacher Copilot | Analytics |

## 8. 学生支持草案事件

| 事件名 | 触发条件 | 生产者 | 消费者 |
| --- | --- | --- | --- |
| student_support_draft.created | 生成草案 | Decision Support | Teacher Copilot |
| student_support_draft.language_check_passed | 语言检查通过 | Governance Service | Teacher Copilot |
| student_support_draft.language_check_failed | 语言检查失败 | Governance Service | Teacher Copilot |
| student_support_draft.approved | 教师批准 | Teacher Copilot | Student Review |
| student_support_draft.published | 发布给学生 | Student Review | Audit、Notification |
| student_support_draft.revoked | 教师撤回 | Teacher Copilot | Student Review、Audit |

## 9. 权限与审计事件

| 事件名 | 触发条件 | 生产者 | 消费者 |
| --- | --- | --- | --- |
| permission.access.denied | 权限拒绝 | Auth Service | Security Log |
| audit.report.exported | 导出报告 | Report API | Audit |
| audit.raw_content.viewed | 查看原始课堂内容 | Evidence API | Audit |
| privacy.data.deleted | 删除数据 | Privacy Service | Audit、Storage |

## 10. 事件设计边界

事件 Payload 默认传引用，不传敏感正文。

推荐传：

- lesson_id
- job_id
- evidence_id
- support_need_id
- action_id
- draft_id

避免传：

- 学生姓名
- 课堂转写全文
- 答疑原文全文
- 学生个体建议全文
