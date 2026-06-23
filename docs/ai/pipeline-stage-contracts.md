# AI Pipeline 阶段契约

## 1. 设计目标

本文定义 AI Pipeline 各阶段的输入、输出、质量检查和失败降级方式，确保 Worker、数据层和产品层对中间结果有一致理解。

总体链路：

```text
ingestion
→ transcription
→ content_extraction
→ lesson_segmentation
→ concept_extraction
→ evidence_generation
→ support_need_analysis
→ suggestion_generation
→ language_policy_check
→ report_assembly
```

## 2. 通用阶段输出

每个阶段都应输出：

```json
{
  "job_id": "job_001",
  "stage_name": "concept_extraction",
  "status": "completed",
  "input_refs": [],
  "output_refs": [],
  "quality": {
    "confidence": 0.82,
    "requires_teacher_review": true
  },
  "warnings": []
}
```

## 3. ingestion

输入：

- lesson_id
- lesson_sources
- consent_status

输出：

- validated_source_refs
- missing_required_sources
- privacy_flags

质量检查：

- 是否具备必要授权。
- 文件是否可读取。
- 数据类型是否支持。

失败降级：

- 缺少可选数据源时继续处理。
- 缺少必要授权时停止处理并返回 `PRIVACY_CONSENT_MISSING`。

## 4. transcription

输入：

- audio_ref
- video_ref，可选

输出：

- transcript_ref
- speaker_segments
- timestamp_alignment

质量检查：

- 转写可用率。
- 时间戳覆盖率。
- 说话人分离置信度。

失败降级：

- 转写失败时可允许教师上传文本转写。
- 说话人分离不稳定时将 speaker 标记为 unknown。

## 5. content_extraction

输入：

- slide_ref
- board_image_ref
- chat_ref
- homework_ref
- quiz_ref

输出：

- extracted_text_refs
- structured_homework_refs
- structured_quiz_refs

质量检查：

- OCR 可用率。
- 表格解析成功率。
- 外部数据字段完整性。

失败降级：

- 板书 OCR 失败时报告中标注缺失。
- 作业解析失败时不生成作业相关证据。

## 6. lesson_segmentation

输入：

- transcript_ref
- extracted_text_refs

输出：

- lesson_event_batch_ref

事件类型：

- explanation
- example
- question
- answer
- correction
- practice
- summary

质量检查：

- 事件覆盖率。
- 片段时间范围是否连续或可解释。
- 事件类型置信度。

失败降级：

- 事件类型置信度低时标记 `requires_teacher_review`。
- 不确定片段可归为 `unknown_instructional_event`。

## 7. concept_extraction

输入：

- lesson_events
- course_context
- concept_graph

输出：

- event_concepts
- candidate_concepts
- unresolved_terms

质量检查：

- 知识点映射置信度。
- 是否存在多个候选知识点。
- 是否需要教师确认教材版本或课程单元。

失败降级：

- 低置信度时展示候选知识点，不强绑定。
- 缺少知识图谱节点时创建待确认候选概念。

## 8. evidence_generation

输入：

- lesson_events
- event_concepts
- extracted_text_refs
- homework_or_quiz_results
- qa_records

输出：

- evidence_items

证据类型：

- 课堂提问
- 课堂回答
- 课后答疑
- 作业错误
- 小测结果
- 教师观察

质量检查：

- 是否有原始引用。
- 是否有知识点关联。
- 是否有证据强度。
- 是否避免敏感原文外泄。

失败降级：

- 缺少原始引用时不得作为高证据强度。
- 证据不足时标记 `insufficient`。

## 9. support_need_analysis

输入：

- evidence_items
- concept_graph
- teacher_feedback，可选

输出：

- support_needs

支持类型：

- prerequisite_review
- concept_explanation
- new_example
- step_breakdown
- variant_practice
- challenge

质量检查：

- 每条支持需求是否有 evidence_ids。
- 个体支持需求是否有时间范围。
- 是否避免学生标签。

失败降级：

- 证据不足时只输出知识点层面的建议复核。
- 个体输出低置信度时不进入学生支持草案。

## 10. suggestion_generation

输入：

- support_needs
- concept_graph
- course_plan
- teacher_preferences，可选

输出：

- teaching_actions
- student_support_draft_candidates

质量检查：

- 建议是否可执行。
- 是否包含证据摘要。
- 是否需要教师确认。

失败降级：

- 无足够证据时不生成学生支持草案。
- 建议只保留教师端可见。

## 11. language_policy_check

输入：

- teaching_actions
- student_support_draft_candidates
- report_text_blocks

输出：

- policy_check_result
- rewritten_text，可选
- violations

检查项：

- 学生标签化表达。
- 教师评价化表达。
- 排名或问责表达。
- 无证据强判断。
- 学生可见内容是否温和可行动。

失败降级：

- 自动改写。
- 改写失败则标记需要人工复核。
- 不通过的学生内容不得发布。

## 12. report_assembly

输入：

- lesson_events
- evidence_items
- support_needs
- teaching_actions
- policy_check_result

输出：

- lesson_report

质量检查：

- 每个关键结论是否有证据入口。
- 是否有证据不足提示。
- 是否有教师修正入口。

失败降级：

- 部分数据缺失时生成部分报告。
- 报告必须标注使用了哪些数据源，缺失哪些数据源。
