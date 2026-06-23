# 核心数据结构设计

## 1. 设计目标

本文将领域模型落成第一版可开发的数据结构。它不是具体数据库 DDL，而是用于指导后续建表、接口和 Worker 输出结构。

核心原则：

- 存储证据，不存储无法解释的判断。
- 存储阶段性支持需求，不存储永久能力标签。
- 存储教师修正，不覆盖原始 AI 输出。
- 敏感原文通过引用访问，不默认复制到日志和消息。

## 2. 租户与身份

### 2.1 organizations

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 机构 ID |
| name | string | 机构名称 |
| data_policy_id | string | 数据策略 |
| retention_policy_id | string | 保留策略 |
| created_at | datetime | 创建时间 |

### 2.2 users

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 用户 ID |
| organization_id | string | 机构 ID |
| role | enum | teacher、student、researcher、admin |
| display_name | string | 展示名 |
| status | enum | active、disabled |
| created_at | datetime | 创建时间 |

注意：学生真实姓名等直接身份信息应按敏感数据处理，并遵守最小化展示原则。

## 3. 教学组织

### 3.1 courses

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 课程 ID |
| organization_id | string | 机构 ID |
| subject | string | 学科 |
| grade | string | 年级 |
| textbook_version | string | 教材版本 |
| curriculum_standard | string | 课程标准 |

### 3.2 class_groups

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 班级 ID |
| organization_id | string | 机构 ID |
| course_id | string | 课程 ID |
| name | string | 班级名称 |
| term | string | 学期 |
| status | enum | active、archived |

### 3.3 class_memberships

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 关系 ID |
| class_group_id | string | 班级 ID |
| user_id | string | 用户 ID |
| member_role | enum | teacher、student、assistant_teacher |
| status | enum | active、removed |

## 4. 课堂与原始数据

### 4.1 lessons

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 课堂 ID |
| organization_id | string | 机构 ID |
| class_group_id | string | 班级 ID |
| teacher_id | string | 授课教师 |
| title | string | 课堂标题 |
| started_at | datetime | 授课开始时间 |
| duration_minutes | integer | 课堂时长 |
| analysis_status | enum | 分析状态 |
| teacher_review_status | enum | 教师复核状态 |
| created_at | datetime | 创建时间 |

### 4.2 lesson_sources

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 数据源 ID |
| lesson_id | string | 课堂 ID |
| source_type | enum | audio、video、slides、chat、homework、quiz、qa |
| object_ref | string | 对象存储或外部系统引用 |
| consent_status | enum | granted、missing、not_required |
| processing_status | enum | pending、processing、completed、failed |
| metadata | json | 文件大小、格式、来源系统等 |

## 5. 教学时间流

### 5.1 lesson_events

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 事件 ID |
| lesson_id | string | 课堂 ID |
| start_ms | integer | 开始时间 |
| end_ms | integer | 结束时间 |
| event_type | enum | explanation、example、question、answer、correction、practice、summary |
| speaker_role | enum | teacher、student、system、unknown |
| speaker_ref | string | 可选，说话人引用 |
| summary | text | 脱敏摘要 |
| transcript_ref | string | 原文引用 |
| confidence | decimal | 事件识别置信度 |
| created_by_job_id | string | 分析任务 ID |

### 5.2 event_concepts

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 关系 ID |
| lesson_event_id | string | 事件 ID |
| concept_id | string | 知识点 ID |
| confidence | decimal | 映射置信度 |
| source | enum | ai、teacher |

## 6. 知识图谱

### 6.1 concepts

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 知识点 ID |
| subject | string | 学科 |
| grade | string | 年级 |
| name | string | 名称 |
| description | text | 说明 |
| difficulty_level | integer | 难度，用于资源匹配，不用于学生评级 |
| status | enum | active、deprecated |

### 6.2 concept_relations

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 关系 ID |
| from_concept_id | string | 起点 |
| to_concept_id | string | 终点 |
| relation_type | enum | requires、part_of、commonly_confused_with、tested_by |
| confidence | decimal | 关系置信度 |
| source | enum | curriculum、teacher、ai |

### 6.3 misconceptions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 误区 ID |
| concept_id | string | 知识点 ID |
| description | text | 常见误区 |
| suggested_explanation | text | 推荐解释方式 |
| status | enum | active、archived |

## 7. 证据链

### 7.1 evidence_items

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 证据 ID |
| lesson_id | string | 课堂 ID |
| source_id | string | 来源 ID |
| source_type | enum | transcript、slide、board_ocr、qa、homework、quiz、teacher_note |
| lesson_event_id | string | 可选，关联课堂事件 |
| time_range | string | 可选，原始课堂时间范围 |
| concept_ids | json | 关联知识点 |
| summary | text | 脱敏摘要 |
| raw_ref | string | 原始内容引用 |
| evidence_strength | enum | high、medium、low、insufficient |
| confidence | decimal | 系统置信度 |
| teacher_review_status | enum | unreviewed、confirmed、corrected、dismissed、deleted |
| created_by_job_id | string | 分析任务 ID |

### 7.2 evidence_reviews

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 复核记录 ID |
| evidence_id | string | 证据 ID |
| reviewer_id | string | 教师 ID |
| review_action | enum | confirm、correct、dismiss、delete |
| before_value | json | 修改前 |
| after_value | json | 修改后 |
| note | text | 教师备注 |
| created_at | datetime | 修改时间 |

## 8. 支持需求与教学行动

### 8.1 support_needs

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 支持需求 ID |
| lesson_id | string | 课堂 ID |
| scope | enum | concept、class_group、group、student |
| target_ref | string | 目标引用 |
| concept_id | string | 知识点 |
| support_type | enum | prerequisite_review、concept_explanation、new_example、step_breakdown、variant_practice、challenge |
| time_scope | string | 时间范围，例如 lesson、unit、week |
| evidence_ids | json | 证据列表 |
| evidence_strength | enum | high、medium、low、insufficient |
| teacher_review_status | enum | unreviewed、confirmed、corrected、dismissed |
| created_by_job_id | string | 分析任务 ID |

### 8.2 teaching_actions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 行动 ID |
| lesson_id | string | 课堂 ID |
| concept_id | string | 知识点 |
| action_type | enum | review、reteach、new_example、practice、group_support、challenge |
| suggested_content | text | 建议内容 |
| evidence_ids | json | 证据列表 |
| teacher_status | enum | proposed、accepted、edited、dismissed、completed |
| created_by_job_id | string | 分析任务 ID |

### 8.3 student_support_drafts

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 草案 ID |
| lesson_id | string | 课堂 ID |
| target_scope | enum | class_group、group、student |
| target_ref | string | 目标引用 |
| content | text | 学生可见草案 |
| evidence_ids | json | 证据列表 |
| language_check_status | enum | pending、passed、failed |
| teacher_approval_status | enum | draft、approved、rejected |
| publish_status | enum | not_published、published、revoked |

## 9. 分析任务

### 9.1 analysis_jobs

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 任务 ID |
| lesson_id | string | 课堂 ID |
| requested_by | string | 请求人 |
| status | enum | queued、processing、needs_review、completed、failed |
| current_stage | string | 当前阶段 |
| options | json | 分析选项 |
| trace_id | string | 追踪 ID |
| created_at | datetime | 创建时间 |
| completed_at | datetime | 完成时间 |

### 9.2 analysis_stage_runs

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | string | 阶段运行 ID |
| job_id | string | 任务 ID |
| stage_name | string | 阶段名称 |
| status | enum | queued、running、completed、failed、skipped |
| input_refs | json | 输入引用 |
| output_refs | json | 输出引用 |
| error_code | string | 错误码 |
| started_at | datetime | 开始时间 |
| completed_at | datetime | 完成时间 |

## 10. 设计边界

禁止字段：

- student_rank
- teacher_rank
- teacher_score
- permanent_ability_label
- fixed_student_level

推荐字段：

- evidence_strength
- confidence
- teacher_review_status
- time_scope
- support_type
- source_ref
