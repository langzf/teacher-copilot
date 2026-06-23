# 生命周期状态机

## 1. 设计目标

状态机用于明确课堂分析、证据复核、教学行动和学生支持草案的状态流转，避免不同模块对状态含义理解不一致。

## 2. Lesson 分析状态

```text
pending
→ processing
→ needs_review
→ reviewed

processing
→ failed

failed
→ processing
```

状态说明：

| 状态 | 含义 |
| --- | --- |
| pending | 已创建课堂，尚未开始分析 |
| processing | AI Pipeline 正在处理 |
| needs_review | 分析完成，等待教师复核 |
| reviewed | 教师已完成关键复核 |
| failed | 分析失败，可重试 |

## 3. Analysis Job 状态

```text
queued
→ preprocessing
→ transcribing
→ structuring
→ analyzing
→ generating_report
→ needs_review
→ completed

任意 processing 状态
→ failed
```

失败后：

- 可重试单个失败阶段。
- 可重跑整个任务。
- 已完成中间结果应保留。

## 4. Evidence Review 状态

```text
unreviewed
→ confirmed
→ corrected

unreviewed
→ dismissed
unreviewed
→ deleted

confirmed
→ corrected
confirmed
→ dismissed

corrected
→ confirmed
corrected
→ dismissed
```

状态说明：

| 状态 | 含义 |
| --- | --- |
| unreviewed | AI 生成，教师未复核 |
| confirmed | 教师确认可用 |
| corrected | 教师修正过 |
| dismissed | 教师认为不适合作为证据 |
| deleted | 删除或隐藏，不再用于报告 |

## 5. Support Need 状态

```text
unreviewed
→ confirmed
→ corrected

unreviewed
→ dismissed
corrected
→ confirmed
```

原则：

- 未复核的个体支持需求不得直接展示给学生。
- `dismissed` 的支持需求不应继续生成教学行动。
- `corrected` 状态应保留修改前后的版本。

## 6. Teaching Action 状态

```text
proposed
→ accepted
→ completed

proposed
→ edited
→ accepted

proposed
→ dismissed
accepted
→ dismissed
```

状态说明：

| 状态 | 含义 |
| --- | --- |
| proposed | 系统建议草案 |
| edited | 教师修改过 |
| accepted | 教师采纳 |
| completed | 教师标记完成 |
| dismissed | 教师忽略或删除 |

## 7. Student Support Draft 状态

```text
draft
→ language_check_pending
→ language_check_passed
→ teacher_approved
→ published

draft
→ teacher_rejected

language_check_pending
→ language_check_failed
→ draft

published
→ revoked
```

约束：

- 未通过语言检查不能发布。
- 未经教师批准不能发布。
- 个体建议必须有证据来源和时间范围。
- 发布与撤回都必须写审计日志。

## 8. 权限状态

学生可见内容必须满足：

```text
evidence_exists
AND language_check_passed
AND teacher_approved
AND publish_status = published
```

教研可见内容必须满足：

```text
aggregated = true
AND no_individual_student_label = true
AND no_teacher_evaluation = true
```
