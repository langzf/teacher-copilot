# 领域模型设计

## 1. 设计目标

领域模型用于统一产品、算法和工程团队对核心对象的理解。

本系统不以“学生能力标签”为核心对象，而以课堂、知识点、证据、支持需求和教师行动为核心对象。

## 2. 核心实体

```text
Organization
→ School
→ Course
→ ClassGroup
→ Lesson
→ LessonEvent
→ Evidence
→ AnalysisResult
→ SupportNeed
→ TeachingAction
→ StudentSupportDraft
```

## 3. 实体说明

### 3.1 Organization

机构或租户。

关键字段：

- organization_id
- name
- data_policy
- retention_policy

### 3.2 Course

课程体系。

关键字段：

- course_id
- subject
- grade
- textbook_version
- curriculum_standard

### 3.3 ClassGroup

教学班级。

关键字段：

- class_group_id
- course_id
- teacher_ids
- student_ids
- term

### 3.4 Lesson

一节课。

关键字段：

- lesson_id
- class_group_id
- teacher_id
- title
- start_time
- duration
- source_types
- analysis_status

### 3.5 LessonEvent

课堂时间流中的事件。

关键字段：

- event_id
- lesson_id
- time_range
- event_type
- speaker_role
- transcript_ref
- concept_ids
- evidence_ids

### 3.6 Concept

知识点。

关键字段：

- concept_id
- subject
- grade
- name
- prerequisites
- misconceptions
- resource_refs

### 3.7 Evidence

证据对象。

关键字段：

- evidence_id
- lesson_id
- source_type
- source_ref
- time_range
- concept_ids
- evidence_strength
- confidence
- teacher_review_status

### 3.8 SupportNeed

阶段性支持需求。

关键字段：

- support_need_id
- scope
- target_ref
- concept_id
- support_type
- evidence_ids
- evidence_strength
- time_scope
- teacher_review_status

`scope` 可选：

- concept
- class_group
- group
- student

注意：`student` scope 表示阶段性支持线索，不表示长期能力标签。

### 3.9 TeachingAction

教学行动建议。

关键字段：

- action_id
- lesson_id
- concept_id
- action_type
- evidence_ids
- suggested_content
- teacher_status

### 3.10 StudentSupportDraft

学生支持草案。

关键字段：

- draft_id
- lesson_id
- target_scope
- target_ref
- content
- evidence_ids
- teacher_approval_status
- publish_status

## 4. 状态枚举

### 4.1 分析状态

- pending
- processing
- needs_review
- reviewed
- failed

### 4.2 教师复核状态

- unreviewed
- confirmed
- corrected
- dismissed
- deleted

### 4.3 证据强度

- high
- medium
- low
- insufficient

## 5. 重要建模边界

不建议建立：

- permanent_student_level
- teacher_score
- teacher_rank
- student_rank
- fixed_ability_label

建议建立：

- support_need
- evidence_strength
- review_status
- time_scope
- teacher_feedback
