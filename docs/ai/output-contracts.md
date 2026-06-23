# AI 输出结构契约

## 1. 设计目标

本文定义 AI 生成内容的结构化输出，避免直接依赖自然语言文本作为系统内部契约。

原则：

- 结构化字段先于自然语言。
- 证据引用先于结论描述。
- 教师复核状态先于学生可见。

## 2. Lesson Report

```json
{
  "lesson_id": "lesson_001",
  "summary": {
    "title": "一元二次方程判别式",
    "data_sources_used": ["transcript", "slides", "quiz"],
    "data_sources_missing": ["board_ocr"],
    "requires_teacher_review_count": 6
  },
  "concept_support_needs": [],
  "evidence_highlights": [],
  "suggested_actions": [],
  "student_support_draft_available": false
}
```

## 3. Concept Support Need

```json
{
  "support_need_id": "need_001",
  "scope": "class_group",
  "concept_id": "math.quadratic.discriminant",
  "support_type": "concept_explanation",
  "time_scope": "lesson",
  "evidence_ids": ["ev_001", "ev_002"],
  "evidence_strength": "medium",
  "confidence": 0.68,
  "teacher_review_status": "unreviewed",
  "display_text": "该知识点出现较多困惑信号，建议教师结合证据复核。",
  "suggested_next_action": "补充一个判别式与根的数量关系的可视化例子。"
}
```

## 4. Evidence Item

```json
{
  "evidence_id": "ev_001",
  "source_type": "quiz",
  "lesson_id": "lesson_001",
  "lesson_event_id": "evt_001",
  "concept_ids": ["math.quadratic.discriminant"],
  "summary": "小测中判别式与根的数量关系相关题目出现集中错误。",
  "raw_ref": "quiz_result_001",
  "time_range": null,
  "evidence_strength": "medium",
  "confidence": 0.72,
  "privacy": {
    "student_visible": false,
    "contains_student_personal_data": true
  }
}
```

## 5. Teaching Action

```json
{
  "action_id": "act_001",
  "action_type": "new_example",
  "concept_id": "math.quadratic.discriminant",
  "title": "补充一个可视化例子",
  "suggested_content": "下节课开头用 5 分钟说明判别式与根的数量关系。",
  "evidence_ids": ["ev_001", "ev_002"],
  "estimated_minutes": 5,
  "teacher_status": "proposed",
  "student_visible": false
}
```

## 6. Student Support Draft

```json
{
  "draft_id": "draft_001",
  "target_scope": "group",
  "target_ref": "support_group_001",
  "concept_id": "math.quadratic.discriminant",
  "content": "建议先复习判别式与根的数量关系，再完成 3 道基础判断题。",
  "evidence_ids": ["ev_001"],
  "time_scope": "lesson",
  "language_check_status": "passed",
  "teacher_approval_status": "draft",
  "publish_status": "not_published"
}
```

## 7. Policy Check Result

```json
{
  "target_type": "student_support_draft",
  "target_id": "draft_001",
  "status": "passed",
  "violations": [],
  "rewritten_text": null,
  "checked_at": "2026-06-23T16:00:00+08:00"
}
```

## 8. 禁止输出字段

AI 输出不得包含以下字段：

- student_rank
- teacher_rank
- teacher_score
- permanent_ability_label
- student_level_label
- blame_reason

## 9. 需要教师确认的字段

以下内容默认需要教师确认后才能进入学生端：

- 个体学生支持建议
- 分组支持任务
- 错因解释
- 个性化练习
- 学生可见鼓励或提醒文本
