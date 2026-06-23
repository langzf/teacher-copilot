# 通用消息协议

## 1. 设计目标

通用消息协议用于规范服务间异步事件、AI Worker 任务、外部集成同步和报告生成流程。

系统中的 AI 分析链路是长耗时、可重试、可降级的，因此必须用稳定的消息信封承载上下文、幂等键、权限边界和隐私标记。

## 2. 消息类型

| 类型 | 用途 |
| --- | --- |
| command | 请求某个服务执行动作 |
| event | 描述已经发生的事实 |
| job | 长耗时任务 |
| callback | 外部系统或 Worker 回调 |
| notification | 通知类消息 |

## 3. 标准消息信封

所有异步消息都应包含统一信封。

```json
{
  "protocol_version": "1.0",
  "message_id": "msg_01JZ8...",
  "message_type": "event",
  "message_name": "analysis.stage.completed",
  "occurred_at": "2026-06-23T14:35:00.123+08:00",
  "produced_by": "ai-worker",
  "trace": {
    "trace_id": "trc_01JZ8...",
    "span_id": "spn_01JZ8...",
    "parent_span_id": "spn_01JZ7..."
  },
  "tenant": {
    "organization_id": "org_001",
    "school_id": "school_001"
  },
  "actor": {
    "user_id": "usr_001",
    "role": "teacher"
  },
  "subject": {
    "type": "lesson",
    "id": "lesson_001"
  },
  "idempotency_key": "analysis_stage_completed:job_001:concept_extraction:v1",
  "privacy": {
    "data_classification": "internal",
    "contains_student_personal_data": false,
    "contains_raw_classroom_content": false
  },
  "payload": {},
  "schema": {
    "name": "AnalysisStageCompleted",
    "version": "1.0"
  }
}
```

## 4. 信封字段说明

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| protocol_version | 是 | 消息协议版本 |
| message_id | 是 | 全局唯一消息 ID |
| message_type | 是 | command、event、job、callback、notification |
| message_name | 是 | 稳定消息名 |
| occurred_at | 是 | 事件发生时间 |
| produced_by | 是 | 生产者服务 |
| trace | 是 | 追踪上下文 |
| tenant | 是 | 租户上下文 |
| actor | 否 | 触发用户，系统触发可为空 |
| subject | 是 | 消息主体资源 |
| idempotency_key | 是 | 幂等处理键 |
| privacy | 是 | 数据分类和隐私标记 |
| payload | 是 | 业务负载 |
| schema | 是 | Payload Schema 名称和版本 |

## 5. 命名规范

消息名格式：

```text
domain.resource.action
```

常见动作：

- created
- updated
- deleted
- requested
- started
- completed
- failed
- corrected
- dismissed
- published

示例：

- `lesson.media.uploaded`
- `analysis.job.requested`
- `analysis.stage.started`
- `analysis.stage.completed`
- `analysis.stage.failed`
- `evidence.review.corrected`
- `student_support_draft.publish_requested`
- `student_support_draft.published`

## 6. AI 分析任务消息

### 6.1 创建分析任务

```json
{
  "protocol_version": "1.0",
  "message_id": "msg_001",
  "message_type": "job",
  "message_name": "analysis.job.requested",
  "occurred_at": "2026-06-23T14:40:00.123+08:00",
  "produced_by": "lesson-service",
  "trace": {
    "trace_id": "trc_001"
  },
  "tenant": {
    "organization_id": "org_001",
    "school_id": "school_001"
  },
  "actor": {
    "user_id": "usr_teacher_001",
    "role": "teacher"
  },
  "subject": {
    "type": "lesson",
    "id": "lesson_001"
  },
  "idempotency_key": "analysis_job_requested:lesson_001:v1",
  "privacy": {
    "data_classification": "restricted",
    "contains_student_personal_data": true,
    "contains_raw_classroom_content": true
  },
  "payload": {
    "job_id": "job_001",
    "input_refs": ["file_audio_001", "file_slide_001"],
    "requested_stages": [
      "transcription",
      "segmentation",
      "concept_extraction",
      "support_need_analysis",
      "report_generation"
    ],
    "options": {
      "generate_student_support_draft": false
    }
  },
  "schema": {
    "name": "AnalysisJobRequested",
    "version": "1.0"
  }
}
```

### 6.2 阶段完成

```json
{
  "protocol_version": "1.0",
  "message_id": "msg_002",
  "message_type": "event",
  "message_name": "analysis.stage.completed",
  "occurred_at": "2026-06-23T14:50:00.123+08:00",
  "produced_by": "ai-worker",
  "trace": {
    "trace_id": "trc_001"
  },
  "tenant": {
    "organization_id": "org_001",
    "school_id": "school_001"
  },
  "subject": {
    "type": "analysis_job",
    "id": "job_001"
  },
  "idempotency_key": "analysis_stage_completed:job_001:segmentation:v1",
  "privacy": {
    "data_classification": "internal",
    "contains_student_personal_data": false,
    "contains_raw_classroom_content": false
  },
  "payload": {
    "lesson_id": "lesson_001",
    "stage": "segmentation",
    "output_refs": ["timeline_batch_001"],
    "quality": {
      "confidence": 0.82,
      "requires_teacher_review": true
    }
  },
  "schema": {
    "name": "AnalysisStageCompleted",
    "version": "1.0"
  }
}
```

## 7. 幂等与重试

消费者必须使用 `idempotency_key` 去重。

重试要求：

- 可重试错误进入延迟重试。
- 不可重试错误进入失败队列。
- 超过最大重试次数后生成 `analysis.stage.failed`。
- 失败消息必须包含错误码和失败阶段。

## 8. 消息隐私原则

消息 Payload 默认不放：

- 学生姓名。
- 课堂原始转写全文。
- 答疑原文全文。
- 学生个体建议全文。
- 模型 Prompt 全文。

消息中应传引用：

- file_ref
- transcript_ref
- evidence_id
- lesson_event_id
- support_need_id

由有权限的服务按需读取正文。

## 9. 版本兼容

Schema 版本采用字符串，例如 `1.0`。

兼容规则：

- 增加可选字段可以小版本升级。
- 删除字段或改变字段含义必须大版本升级。
- 消费者应忽略未知字段。
- 生产者不能删除仍被消费者依赖的字段。

## 10. 死信队列

以下情况进入死信队列：

- Schema 校验失败。
- 权限上下文缺失。
- 租户上下文缺失。
- 不可重试业务错误。
- 超过最大重试次数。

死信消息必须可人工查看、重放或归档。
