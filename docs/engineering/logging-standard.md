# 通用日志格式

## 1. 设计目标

通用日志格式用于统一 API、Worker、AI Pipeline、外部集成和审计相关日志，保证系统可以排查问题、追踪任务、定位证据链，同时避免记录不必要的学生敏感信息。

## 2. 日志分类

| 类型 | 用途 | 示例 |
| --- | --- | --- |
| application_log | 普通运行日志 | API 请求、任务阶段变化 |
| audit_log | 审计日志 | 查看学生建议、导出报告、删除数据 |
| security_log | 安全日志 | 权限拒绝、异常登录、越权访问 |
| ai_pipeline_log | AI 链路日志 | 转写、切片、知识点抽取、建议生成 |
| integration_log | 外部集成日志 | LMS 同步、课堂平台导入 |

## 3. 日志级别

| 级别 | 使用场景 |
| --- | --- |
| DEBUG | 本地调试，生产环境默认关闭或采样 |
| INFO | 正常业务事件 |
| WARN | 可恢复异常、降级、证据不足 |
| ERROR | 请求失败、任务失败、不可自动恢复错误 |
| SECURITY | 权限、安全、敏感数据访问相关事件 |

## 4. 标准字段

所有结构化日志推荐使用单行 JSON。

```json
{
  "timestamp": "2026-06-23T14:30:00.123+08:00",
  "level": "INFO",
  "log_type": "application_log",
  "service": "lesson-service",
  "environment": "prod",
  "version": "0.1.0",
  "trace_id": "trc_01JZ8...",
  "span_id": "spn_01JZ8...",
  "request_id": "req_01JZ8...",
  "message": "Lesson report loaded",
  "event_name": "lesson.report.loaded",
  "actor": {
    "user_id": "usr_001",
    "role": "teacher",
    "organization_id": "org_001"
  },
  "resource": {
    "type": "lesson",
    "id": "lesson_001",
    "class_group_id": "class_001"
  },
  "result": "success",
  "latency_ms": 86,
  "data_classification": "internal",
  "privacy": {
    "contains_student_personal_data": false,
    "contains_raw_classroom_content": false,
    "redaction_applied": true
  }
}
```

## 5. 字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| timestamp | 是 | ISO 8601 时间 |
| level | 是 | 日志级别 |
| log_type | 是 | 日志类型 |
| service | 是 | 服务名称 |
| environment | 是 | dev、staging、prod |
| trace_id | 是 | 跨服务追踪 ID |
| span_id | 否 | 当前操作 Span ID |
| request_id | 否 | HTTP 请求 ID 或任务请求 ID |
| event_name | 是 | 稳定事件名 |
| actor | 否 | 操作人上下文 |
| resource | 否 | 被操作资源 |
| result | 是 | success、failure、partial、denied |
| error | 否 | 错误对象 |
| latency_ms | 否 | 耗时 |
| data_classification | 是 | public、internal、confidential、restricted |
| privacy | 是 | 隐私标记 |

## 6. 错误日志字段

```json
{
  "timestamp": "2026-06-23T14:31:00.123+08:00",
  "level": "ERROR",
  "log_type": "ai_pipeline_log",
  "service": "ai-worker",
  "trace_id": "trc_01JZ8...",
  "job_id": "job_001",
  "event_name": "analysis.stage.failed",
  "pipeline_stage": "ocr",
  "resource": {
    "type": "lesson",
    "id": "lesson_001"
  },
  "result": "failure",
  "error": {
    "code": "OCR_PROCESSING_FAILED",
    "message": "OCR processing failed",
    "retryable": true,
    "provider": "ocr-provider-a"
  },
  "privacy": {
    "contains_student_personal_data": false,
    "contains_raw_classroom_content": false,
    "redaction_applied": true
  }
}
```

## 7. 审计日志字段

审计日志应更稳定、更少采样，不应被普通日志清理策略覆盖。

```json
{
  "timestamp": "2026-06-23T14:32:00.123+08:00",
  "level": "SECURITY",
  "log_type": "audit_log",
  "event_name": "student_support_draft.published",
  "trace_id": "trc_01JZ8...",
  "actor": {
    "user_id": "usr_teacher_001",
    "role": "teacher",
    "organization_id": "org_001"
  },
  "resource": {
    "type": "student_support_draft",
    "id": "draft_001",
    "lesson_id": "lesson_001",
    "class_group_id": "class_001"
  },
  "action": "publish",
  "result": "success",
  "reason": "teacher_confirmed",
  "data_classification": "restricted",
  "privacy": {
    "contains_student_personal_data": true,
    "contains_raw_classroom_content": false,
    "redaction_applied": true
  }
}
```

## 8. 禁止记录

默认禁止写入普通运行日志：

- 学生姓名、手机号、身份证号等直接身份信息。
- 未脱敏课堂原始转写全文。
- 课后答疑原文全文。
- 学生个体建议全文。
- 音视频文件内容。
- 模型完整 Prompt，除非已脱敏并在受控环境中调试。

可记录：

- 资源 ID。
- 时间范围。
- 证据 ID。
- 脱敏摘要。
- 错误码。
- 阶段状态。

## 9. 事件命名规范

格式：

```text
domain.resource.action
```

示例：

- `lesson.created`
- `lesson.report.loaded`
- `analysis.job.created`
- `analysis.stage.completed`
- `evidence.review.corrected`
- `teaching_action.accepted`
- `student_support_draft.published`
- `permission.access.denied`

## 10. 保留策略

建议：

- DEBUG 日志短期保留。
- 普通应用日志按运维需要保留。
- 审计日志按合规要求保留。
- 包含敏感引用的日志必须支持删除或脱敏重写策略。
