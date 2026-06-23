# 追踪上下文规范

## 1. 设计目标

追踪上下文用于把一次用户操作、一个 API 请求、一个异步分析任务和后续 AI Worker 消息串联起来。

没有稳定追踪上下文，就无法排查一条课堂报告建议是如何从原始数据一路生成的。

## 2. 核心 ID

| ID | 用途 |
| --- | --- |
| trace_id | 跨服务、跨异步任务的全链路 ID |
| span_id | 当前处理步骤 ID |
| parent_span_id | 上游处理步骤 ID |
| request_id | 单次 HTTP 请求 ID |
| job_id | 长耗时分析任务 ID |
| message_id | 异步消息 ID |
| idempotency_key | 幂等处理键 |

## 3. Trace Context

```json
{
  "trace_id": "trc_01JZ8...",
  "span_id": "spn_01JZ8...",
  "parent_span_id": "spn_01JZ7...",
  "request_id": "req_01JZ8...",
  "job_id": "job_001"
}
```

## 4. 传播规则

### 4.1 HTTP 请求

客户端或 API Gateway 应生成或透传：

- `X-Request-Id`
- `X-Trace-Id`

后端响应应返回相同 ID，便于用户反馈问题时定位。

### 4.2 异步消息

消息信封必须包含：

- trace.trace_id
- trace.span_id
- trace.parent_span_id

Worker 消费消息后，应创建新的 `span_id`，并保留原 `trace_id`。

### 4.3 AI Provider 调用

调用外部模型服务时，应记录：

- trace_id
- job_id
- pipeline_stage
- provider
- model_name
- latency_ms
- token_usage，可选

不得默认记录完整 Prompt 和学生敏感正文。

## 5. 示例链路

```text
教师上传课堂音频
trace_id=trc_001
  span API: lesson.media.uploaded
  span Worker: transcription.started
  span Worker: transcription.completed
  span Worker: segmentation.completed
  span Worker: concept_extraction.completed
  span Worker: report.generated
  span API: lesson.report.loaded
```

## 6. 与证据链的关系

Trace Context 解决“系统怎么执行”的问题。

Evidence Chain 解决“结论依据是什么”的问题。

两者都需要保留：

- trace_id 用于工程排查。
- evidence_id 用于教师复核。

## 7. 日志要求

以下日志必须包含 `trace_id`：

- API 请求日志。
- 分析任务日志。
- AI Provider 调用日志。
- 消息消费日志。
- 证据生成日志。
- 报告生成日志。
- 学生支持草案发布日志。
