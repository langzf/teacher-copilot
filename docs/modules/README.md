# 模块设计索引

模块文档用于承接后续 PRD、技术设计、交互设计和验收标准。每个模块都应能独立讨论、独立迭代，同时遵守产品总边界。

## 模块列表

| 模块 | 状态 | 优先级 | 文档 |
| --- | --- | --- | --- |
| Teacher Copilot | 待细化 | P0 | [teacher-copilot.md](teacher-copilot.md) |
| Teaching Timeline | 待细化 | P0 | [teaching-timeline.md](teaching-timeline.md) |
| Knowledge Graph | 待细化 | P1 | [knowledge-graph.md](knowledge-graph.md) |
| Support Needs Analysis | 待细化 | P1 | [support-needs-analysis.md](support-needs-analysis.md) |
| Decision Support | 待细化 | P1 | [decision-support.md](decision-support.md) |
| Student Review | 待细化 | P2 | [student-review.md](student-review.md) |
| Research Admin | 待细化 | P2 | [research-admin.md](research-admin.md) |
| Classroom Live Assistant | 后置 | P3 | [classroom-live-assistant.md](classroom-live-assistant.md) |

## 关联功能设计

- [教师端核心工作流](../functional/teacher-core-workflow.md)
- [课堂分析报告](../functional/lesson-analysis-report.md)
- [证据回看与教师修正](../functional/evidence-review-and-correction.md)
- [知识点支持需求热力图](../functional/knowledge-support-heatmap.md)
- [教学行动计划](../functional/teaching-action-plan.md)
- [学生支持草案](../functional/student-support-draft.md)

## 模块拆分原则

1. 一个模块只解决一类核心问题。
2. 模块输出必须能被教师理解、复核和修正。
3. 涉及个体学生的输出必须使用“支持需求”语言。
4. 涉及教师教学的输出必须使用“证据复盘”语言。
5. 任何模块不得直接输出排名、惩罚或问责结论。

## 模块文档建议结构

新增模块时，复制 [模块设计模板](../templates/module-design-template.md)。
