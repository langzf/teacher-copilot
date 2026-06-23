# 错误处理规范

## 1. 设计目标

错误处理规范用于统一 API、Worker、前端和外部集成的错误结构，避免每个模块自行定义错误格式。

错误信息需要同时服务：

- 用户可理解。
- 工程可排查。
- 前端可处理。
- 日志可追踪。

## 2. API 错误结构

```json
{
  "data": null,
  "meta": {
    "request_id": "req_001",
    "trace_id": "trc_001"
  },
  "error": {
    "code": "PERMISSION_DENIED",
    "message": "无权访问该课堂记录",
    "details": {
      "resource_type": "lesson",
      "resource_id": "lesson_001"
    },
    "retryable": false,
    "user_action": "请确认你是否为该班级任课教师或已获得授权"
  }
}
```

## 3. 错误字段

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| code | 是 | 稳定错误码 |
| message | 是 | 面向用户或调用方的简短说明 |
| details | 否 | 可机器读取的上下文 |
| retryable | 是 | 是否适合重试 |
| user_action | 否 | 用户可采取的下一步 |

## 4. 错误码分类

| 前缀 | 类型 |
| --- | --- |
| AUTH_ | 身份认证 |
| PERMISSION_ | 权限 |
| VALIDATION_ | 参数校验 |
| LESSON_ | 课堂资源 |
| ANALYSIS_ | 分析任务 |
| EVIDENCE_ | 证据链 |
| KNOWLEDGE_ | 知识图谱 |
| AI_ | 模型或 AI 生成 |
| INTEGRATION_ | 外部集成 |
| PRIVACY_ | 隐私和数据治理 |
| SYSTEM_ | 系统错误 |

## 5. 常见错误码

| 错误码 | 场景 | 可重试 |
| --- | --- | --- |
| AUTH_UNAUTHENTICATED | 未登录或 token 无效 | 否 |
| PERMISSION_DENIED | 无权访问资源 | 否 |
| VALIDATION_INVALID_INPUT | 参数不合法 | 否 |
| LESSON_NOT_FOUND | 课堂不存在 | 否 |
| ANALYSIS_JOB_NOT_READY | 分析任务未完成 | 是 |
| ANALYSIS_STAGE_FAILED | 分析阶段失败 | 视情况 |
| EVIDENCE_NOT_FOUND | 证据不存在 | 否 |
| AI_PROVIDER_TIMEOUT | 模型服务超时 | 是 |
| AI_OUTPUT_POLICY_VIOLATION | AI 输出未通过语言或安全检查 | 否 |
| PRIVACY_CONSENT_MISSING | 缺少必要授权 | 否 |
| INTEGRATION_SYNC_FAILED | 外部系统同步失败 | 是 |
| SYSTEM_INTERNAL_ERROR | 未预期错误 | 是 |

## 6. Worker 错误结构

```json
{
  "job_id": "job_001",
  "stage": "concept_extraction",
  "status": "failed",
  "error": {
    "code": "AI_PROVIDER_TIMEOUT",
    "message": "AI provider timeout",
    "retryable": true,
    "retry_after_seconds": 60
  },
  "trace_id": "trc_001",
  "failed_at": "2026-06-23T15:00:00.123+08:00"
}
```

## 7. 用户可见错误原则

用户可见错误应：

- 说清当前状态。
- 给出下一步。
- 避免技术细节堆叠。
- 不暴露内部服务名、密钥、Prompt 或敏感数据。

示例：

> 本次课堂分析未完成，可稍后重试。已完成的课堂转写和部分事件切片仍可查看。

## 8. AI 输出错误处理

当 AI 输出未通过语言规范或证据检查：

1. 自动尝试改写为支持型表达。
2. 如果仍不通过，标记为需要人工复核。
3. 不向学生端发布。
4. 记录 `AI_OUTPUT_POLICY_VIOLATION`。

## 9. 降级策略

当某个数据源不可用时，系统应降级而不是输出强判断。

示例：

> 本次报告未包含课后答疑数据，当前建议仅基于课堂转写和小测结果生成。
