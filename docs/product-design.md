# AI 教学助理系统产品设计总览

本文是产品设计入口，不承载全部细节。详细设计按目录拆分，避免单一文档过大，便于后续按模块推进 PRD、技术方案、交互设计和验收标准。

## 1. 产品定义

暂定名称：

- 英文：AI Classroom Insight System
- 中文：AI 课堂认知显影系统

一句话定义：

> 一个帮助教师看清“课堂是否真正教会学生”的认知反馈助手。

更准确的系统定义：

> AI Teaching Support Intelligence System，教师支持型教学智能系统。

它不是评价系统，不是教师考核系统，也不是学生标签系统。它的核心任务是整理教学证据、提示支持线索，并辅助教师做更好的教学决策。

## 2. 核心边界

系统必须始终遵守以下底线：

1. AI 是助手，不是裁判。
2. AI 不给学生贴标签。
3. AI 不对教师做考核。
4. AI 不输出排名、惩罚或问责结论。
5. AI 输出必须尽量可解释、可追溯、可修正。
6. 教师始终保留最终判断权和行动选择权。

完整原则见：[产品愿景与伦理原则](product/vision-and-principles.md)。

## 3. 系统主链路

```text
多源教学证据
→ 教学事件结构化
→ 教学语义建模
→ 学习支持需求分析
→ 教师决策辅助
→ 学习支持生成
→ 产品交互呈现
```

完整架构见：[系统架构蓝图](architecture/system-blueprint.md)。

## 4. 文档目录

### 产品层

- [产品愿景与伦理原则](product/vision-and-principles.md)
- [用户角色与场景边界](product/roles-and-scenarios.md)

### 架构层

- [系统架构蓝图](architecture/system-blueprint.md)
- [逻辑架构设计](architecture/logical-architecture.md)
- [领域模型设计](architecture/domain-model.md)
- [AI 处理链路设计](architecture/ai-processing-pipeline.md)
- [数据与证据链设计](architecture/data-and-evidence.md)
- [API 契约草案](architecture/api-contracts.md)
- [服务边界设计](architecture/service-boundaries.md)
- [存储与检索设计](architecture/storage-and-retrieval.md)
- [权限与审计设计](architecture/permissions-and-audit.md)
- [外部集成设计](architecture/integration-design.md)

### 数据层

- [数据设计索引](data/README.md)
- [核心数据结构设计](data/core-schema.md)
- [生命周期状态机](data/lifecycle-state-machines.md)
- [领域事件目录](data/event-catalog.md)

### AI 层

- [AI 设计索引](ai/README.md)
- [AI Pipeline 阶段契约](ai/pipeline-stage-contracts.md)
- [AI 输出结构契约](ai/output-contracts.md)
- [Prompt 与输出护栏](ai/prompt-and-output-guardrails.md)

### 前端层

- [前端设计索引](frontend/README.md)
- [Teacher Copilot 信息架构](frontend/teacher-copilot-information-architecture.md)
- [页面状态与交互规范](frontend/interaction-states.md)

### 工程通用规范

- [工程通用规范索引](engineering/README.md)
- [通用日志格式](engineering/logging-standard.md)
- [通用消息协议](engineering/message-protocol.md)
- [错误处理规范](engineering/error-handling.md)
- [追踪上下文规范](engineering/trace-context.md)

### 实施准备

- [MVP 实施准备索引](implementation/README.md)
- [MVP 范围冻结](implementation/mvp-scope.md)
- [技术栈与主开发语言确认](implementation/stack-decisions.md)
- [技术实施方案](implementation/technical-implementation-plan.md)
- [开发任务拆解](implementation/development-task-breakdown.md)
- [端到端 Vertical Slice](implementation/vertical-slice.md)
- [验收标准](implementation/acceptance-criteria.md)

### 功能层

- [功能设计索引](functional/README.md)
- [教师端核心工作流](functional/teacher-core-workflow.md)
- [课堂分析报告](functional/lesson-analysis-report.md)
- [证据回看与教师修正](functional/evidence-review-and-correction.md)
- [知识点支持需求热力图](functional/knowledge-support-heatmap.md)
- [教学行动计划](functional/teaching-action-plan.md)
- [学生支持草案](functional/student-support-draft.md)

### 模块层

- [模块设计索引](modules/README.md)
- [Teacher Copilot 教师端](modules/teacher-copilot.md)
- [Teaching Timeline 教学时间流](modules/teaching-timeline.md)
- [Knowledge Graph 知识图谱](modules/knowledge-graph.md)
- [Support Needs Analysis 学习支持需求分析](modules/support-needs-analysis.md)
- [Decision Support 教师决策辅助](modules/decision-support.md)
- [Student Review 学生复习端](modules/student-review.md)
- [Research Admin 教研端](modules/research-admin.md)
- [Classroom Live Assistant 课堂实时辅助](modules/classroom-live-assistant.md)

### 治理层

- [AI 输出语言规范](governance/ai-output-guidelines.md)
- [隐私与数据治理](governance/privacy-data-governance.md)
- [设计与开发检查清单](governance/design-review-checklist.md)
- [系统自评估设计](governance/system-evaluation.md)

### 路线图

- [MVP 与分阶段路线图](roadmap/mvp-and-phases.md)

### 模板

- [模块设计模板](templates/module-design-template.md)

## 5. 模块优先级

| 优先级 | 模块 | 原因 |
| --- | --- | --- |
| P0 | Teacher Copilot | 教师是核心用户，最先形成价值闭环 |
| P0 | Teaching Timeline | 所有课堂证据和后续分析的时间骨架 |
| P0 | 数据与证据链 | 让 AI 输出可解释、可追溯、可修正 |
| P0 | 课堂分析报告 | 教师端 MVP 的主工作台 |
| P1 | 知识图谱 | 连接课程标准、知识点、前置依赖和常见误区 |
| P1 | 学习支持需求分析 | 从“判断学生”转向“识别支持需求” |
| P1 | 教师决策辅助 | 将分析转成下一步教学行动 |
| P2 | Student Review | 学生侧个性化复习和错因解释 |
| P2 | Research Admin | 只看聚合趋势，不做教师考核 |
| P3 | Classroom Live Assistant | 实时提示要求高，后置建设 |

## 6. 后续维护规则

1. 总览文档只保留导航、边界和模块地图。
2. 新功能必须先落到功能设计文档，再关联对应模块。
3. 模块能力边界放入模块层。
4. 跨模块能力放入架构层或治理层。
5. 数据结构、状态机和领域事件放入数据层。
6. AI 阶段契约、输出结构和护栏放入 AI 层。
7. 页面信息架构和交互状态放入前端层。
8. 日志、消息、错误、追踪等横向工程协议放入工程层。
9. MVP 范围、技术方案、任务拆解和验收放入实施层。
10. 涉及学生、教师判断的能力必须同步更新治理层文档。
11. 单个模块文档过长时，应继续拆成 `prd`、`ux`、`tech`、`evaluation` 子文档。
