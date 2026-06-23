# 开发任务拆解

## 1. 任务拆解原则

MVP 开发优先跑通端到端闭环，而不是先堆满所有模块能力。

推荐顺序：

```text
工程骨架
→ 数据模型
→ API
→ Worker Pipeline
→ 前端报告
→ 教师复核
→ 端到端验收
```

## 2. Milestone 0：工程初始化

目标：

> 建立可本地运行的基础工程。

任务：

- 初始化前端应用。
- 初始化后端 API。
- 初始化 Worker。
- 配置 PostgreSQL。
- 配置 Redis。
- 配置本地文件存储。
- 建立基础日志格式。
- 建立错误处理结构。
- 建立环境变量模板。

验收：

- 前端可以启动。
- API 可以启动并返回健康检查。
- Worker 可以启动并消费测试任务。
- 数据库迁移可运行。

## 3. Milestone 1：核心数据模型

目标：

> 建立课堂、证据、支持需求和教学行动的核心数据结构。

任务：

- 创建 organizations、users。
- 创建 courses、class_groups、class_memberships。
- 创建 lessons、lesson_sources。
- 创建 lesson_events、event_concepts。
- 创建 concepts、concept_relations。
- 创建 evidence_items、evidence_reviews。
- 创建 support_needs。
- 创建 teaching_actions。
- 创建 analysis_jobs、analysis_stage_runs。
- 创建 audit_logs。

验收：

- 数据库迁移通过。
- 可创建课堂。
- 可创建分析任务。
- 可写入证据和支持需求。
- 可记录教师复核。

## 4. Milestone 2：课堂与分析 API

目标：

> 前端可以创建课堂、上传转写文本、触发分析并查询状态。

任务：

- `POST /api/lessons`
- `GET /api/lessons`
- `GET /api/lessons/{lesson_id}`
- `POST /api/lessons/{lesson_id}/sources`
- `POST /api/lessons/{lesson_id}/analysis-jobs`
- `GET /api/analysis-jobs/{job_id}`
- `GET /api/lessons/{lesson_id}/report`

验收：

- 教师能创建课堂。
- 教师能上传课堂转写文本。
- 教师能触发分析。
- 教师能看到分析状态。
- 未授权用户不能访问课堂。

## 5. Milestone 3：AI Worker 第一版

目标：

> Worker 能从课堂转写文本生成结构化报告草案。

任务：

- 实现 analysis job 消费。
- 实现 ingestion 阶段。
- 实现 lesson_segmentation 阶段。
- 实现 concept_extraction 阶段。
- 实现 evidence_generation 阶段。
- 实现 support_need_analysis 阶段。
- 实现 suggestion_generation 阶段。
- 实现 language_policy_check 阶段。
- 实现 report_assembly 阶段。

第一版允许：

- 使用固定 Prompt。
- 使用教师输入知识点列表辅助抽取。
- 使用 Mock AI Provider 做本地测试。
- 对真实模型调用保留 Adapter。

验收：

- 输入课堂转写文本后生成 lesson_events。
- 生成 evidence_items。
- 生成 support_needs。
- 生成 teaching_actions。
- 失败阶段可重试。
- 生成内容不包含标签化表达。

## 6. Milestone 4：课堂报告前端

目标：

> 教师可以查看课堂分析报告。

页面：

- 课堂列表。
- 创建课堂。
- 上传课堂数据。
- 分析状态页。
- 课堂报告页。

报告区域：

- 课堂基本信息。
- 复盘摘要。
- 待复核知识点。
- 高频困惑问题，第一版可选。
- 证据卡片。
- 教学行动建议。

验收：

- 教师可以从课堂列表进入报告。
- 报告能展示知识点、证据和建议。
- 证据不足时显示温和提示。
- 页面不展示评分、排名和标签化文案。

## 7. Milestone 5：教师复核闭环

目标：

> 教师可以修正 AI 输出，系统记录并更新报告状态。

任务：

- 确认证据。
- 修改证据知识点。
- 忽略证据。
- 删除证据。
- 采用教学行动。
- 修改教学行动。
- 忽略教学行动。
- 添加教师备注。

接口：

- `PATCH /api/evidence/{evidence_id}`
- `POST /api/evidence/{evidence_id}/reviews`
- `PATCH /api/teaching-actions/{action_id}`

验收：

- 教师操作被保存。
- 审计日志记录关键操作。
- 复核状态在报告中更新。
- 被忽略证据不再作为强证据展示。

## 8. Milestone 6：学生支持草案，后置可选

目标：

> 在教师确认后生成学生支持草案，但不自动发布。

任务：

- 生成班级共性复习草案。
- 生成小组支持草案。
- 通过语言检查。
- 教师审核草案。

MVP 可选原因：

- 学生侧风险更高。
- 教师端闭环验证优先。

## 9. Milestone 7：端到端验收

目标：

> 使用一份真实或样例课堂转写，完整跑通 Teacher Copilot MVP。

验收流程：

1. 创建课堂。
2. 上传转写文本。
3. 触发分析。
4. Worker 生成报告。
5. 教师查看报告。
6. 教师查看证据。
7. 教师修改一条证据。
8. 教师采用一条教学行动。
9. 审计日志记录操作。

## 10. 建议开发顺序

第一轮冲刺：

1. 工程初始化。
2. 数据库迁移。
3. 创建课堂 API。
4. 分析任务 API。
5. Mock Worker。
6. 报告页面静态结构。

第二轮冲刺：

1. Worker 结构化输出。
2. 证据链写入。
3. 支持需求写入。
4. 教学行动写入。
5. 报告真实数据展示。

第三轮冲刺：

1. 教师复核。
2. 审计日志。
3. 语言检查。
4. 端到端验收。
