# MVP 与分阶段路线图

## 1. 总体策略

先做教师端课后复盘闭环，再做学生端支持和教研端聚合，最后探索课堂实时辅助。

原因：

- 教师端最容易形成真实价值。
- 课后场景比实时场景风险更低。
- 证据链和语言规范需要先稳定。
- 学生端和管理端对误判更敏感，应后置。

MVP 实施入口见：[MVP 实施准备索引](../implementation/README.md)。

## 2. Phase 1：课后课堂复盘助手

目标：

> 帮助教师在课后快速看见本节课的知识点、困惑信号和建议复核片段。

输入：

- 课堂录音或转写文本
- 教师课件或教案
- 课后答疑记录
- 小测或作业结果，可选

输出：

- 本节课知识点列表
- 课堂事件时间流
- 高频困惑问题聚类
- 需要复核的课堂片段
- 轻量教学优化建议

不做：

- 学生排名
- 教师排名
- 长期能力判断
- 自动化教学评价
- 不可解释的理解分数

开发前置设计：

- [教师端核心工作流](../functional/teacher-core-workflow.md)
- [课堂分析报告](../functional/lesson-analysis-report.md)
- [核心数据结构设计](../data/core-schema.md)
- [AI Pipeline 阶段契约](../ai/pipeline-stage-contracts.md)
- [Teacher Copilot 信息架构](../frontend/teacher-copilot-information-architecture.md)

## 3. Phase 2：知识点支持需求分析

目标：

> 将课堂、答疑、作业、小测连接到知识点图谱，形成证据型热力图。

重点能力：

- 知识点图谱
- 前置知识关联
- 常见误区聚类
- 证据强度展示
- 教师修正闭环

开发前置设计：

- [知识点支持需求热力图](../functional/knowledge-support-heatmap.md)
- [Knowledge Graph 知识图谱](../modules/knowledge-graph.md)
- [Support Needs Analysis 学习支持需求分析](../modules/support-needs-analysis.md)
- [AI 输出结构契约](../ai/output-contracts.md)

## 4. Phase 3：学生复习支持

目标：

> 在教师确认后，为学生生成温和、可行动的复习建议。

重点能力：

- 错因解释
- 个性化复习路径
- 补充练习
- 不同解释方式
- 学生可见语言规范

关键边界：

> 学生端不展示排名、能力等级或长期标签。

开发前置设计：

- [学生支持草案](../functional/student-support-draft.md)
- [Student Review 学生复习端](../modules/student-review.md)
- [Prompt 与输出护栏](../ai/prompt-and-output-guardrails.md)
- [页面状态与交互规范](../frontend/interaction-states.md)

## 5. Phase 4：教研聚合分析

目标：

> 支持教研组发现课程和资源层面的共性问题。

重点能力：

- 单元难点聚合
- 资源效果聚合
- 常见误区聚合
- 课程改进建议

关键边界：

> 教研端不做教师考核，不做教师排名。

## 6. Phase 5：课堂实时辅助

目标：

> 在课堂中提供低打扰、可忽略的即时辅助。

前置条件：

- 课堂切片稳定。
- 知识点识别稳定。
- 教师端证据链稳定。
- AI 输出语言规范稳定。
- 教师可以完全关闭实时提示。

关键边界：

> 实时辅助只提示可复核信号，不输出确定性判断。
