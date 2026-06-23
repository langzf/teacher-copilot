# API 契约草案

## 1. 设计目标

本文定义早期后端 API 的资源边界和核心字段，用于指导前后端和 AI Worker 协作。

该文档不是最终 OpenAPI 规范，后续进入开发阶段时应转成正式接口文档。

## 2. 通用约定

API 错误结构应与 [错误处理规范](../engineering/error-handling.md) 保持一致，所有请求应透传或生成 [追踪上下文](../engineering/trace-context.md)。

### 2.1 响应结构

```json
{
  "data": {},
  "meta": {
    "request_id": "req_001"
  },
  "error": null
}
```

### 2.2 错误结构

```json
{
  "data": null,
  "meta": {
    "request_id": "req_001"
  },
  "error": {
    "code": "PERMISSION_DENIED",
    "message": "无权访问该课堂记录"
  }
}
```

### 2.3 权限约定

所有接口都必须带用户身份和租户上下文。

关键上下文：

- organization_id
- user_id
- role
- class_group_id，可选

## 3. Lesson API

### 3.1 创建课堂

`POST /api/lessons`

请求：

```json
{
  "class_group_id": "class_001",
  "title": "一元二次方程判别式",
  "started_at": "2026-06-23T08:00:00+08:00",
  "duration_minutes": 45,
  "source_types": ["audio", "slides"]
}
```

响应：

```json
{
  "lesson_id": "lesson_001",
  "analysis_status": "pending"
}
```

### 3.2 查询课堂报告

`GET /api/lessons/{lesson_id}/report`

响应包含：

- lesson_summary
- concept_support_needs
- evidence_highlights
- suggested_actions
- teacher_review_status

## 4. Analysis API

### 4.1 创建分析任务

`POST /api/lessons/{lesson_id}/analysis-jobs`

请求：

```json
{
  "input_refs": ["file_audio_001", "file_slide_001"],
  "options": {
    "include_student_support_draft": false
  }
}
```

### 4.2 查询分析状态

`GET /api/analysis-jobs/{job_id}`

响应：

```json
{
  "job_id": "job_001",
  "status": "analyzing",
  "current_stage": "concept_extraction",
  "completed_stages": ["preprocessing", "transcribing", "segmentation"]
}
```

## 5. Evidence API

### 5.1 查询证据列表

`GET /api/lessons/{lesson_id}/evidence`

查询参数：

- concept_id
- source_type
- review_status
- evidence_strength

### 5.2 更新证据复核状态

`PATCH /api/evidence/{evidence_id}`

请求：

```json
{
  "teacher_review_status": "corrected",
  "concept_ids": ["math.quadratic.discriminant"],
  "teacher_note": "这里主要是混淆根的数量，不是计算错误。"
}
```

## 6. Action Plan API

### 6.1 生成教学行动计划

`POST /api/lessons/{lesson_id}/action-plan`

请求：

```json
{
  "based_on_reviewed_only": false,
  "target_next_lesson_minutes": 10
}
```

### 6.2 更新行动项

`PATCH /api/teaching-actions/{action_id}`

请求：

```json
{
  "teacher_status": "accepted",
  "suggested_content": "下节课开头用 5 分钟复习判别式与根的数量关系。"
}
```

## 7. Student Support API

### 7.1 生成学生支持草案

`POST /api/lessons/{lesson_id}/student-support-drafts`

请求：

```json
{
  "scope": "group",
  "support_need_ids": ["need_001", "need_002"]
}
```

### 7.2 发布学生支持内容

`POST /api/student-support-drafts/{draft_id}/publish`

约束：

- 必须由任课教师或授权教师操作。
- 发布内容必须通过 AI 输出语言检查。
- 个体建议必须已有教师确认。

## 8. Knowledge API

### 8.1 查询知识点

`GET /api/concepts`

查询参数：

- subject
- grade
- keyword
- textbook_version

### 8.2 查询知识点详情

`GET /api/concepts/{concept_id}`

响应包含：

- name
- prerequisites
- common_misconceptions
- resource_refs

## 9. 审计要求

以下接口必须写入审计日志：

- 查看课堂原始音视频
- 查看学生个体建议
- 导出报告
- 修改证据
- 删除证据
- 发布学生支持内容
