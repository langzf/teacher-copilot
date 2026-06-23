# 端到端 Vertical Slice

## 1. 目标

Vertical Slice 的目标是用最小可行链路证明系统可以从课堂数据生成教师可用的复盘报告，并允许教师修正 AI 输出。

它不是完整 MVP，而是 MVP 的第一条可运行主链路。

## 2. 用户故事

作为一名教师，我希望上传一节课的课堂转写文本，系统自动生成一份课后复盘草案，让我可以查看知识点、证据和建议，并修正不准确的内容。

## 3. 输入样例

必需：

- 课堂标题。
- 班级。
- 课堂转写文本。

可选：

- 教师预设知识点列表。

## 4. 最小链路

```text
创建课堂
→ 上传转写文本
→ 创建分析任务
→ Worker 读取转写
→ 生成课堂事件
→ 生成知识点映射
→ 生成证据
→ 生成支持需求
→ 生成教学行动
→ 前端展示课堂报告
→ 教师修正一条证据
```

## 5. 最小数据对象

必须落库：

- lesson
- lesson_source
- analysis_job
- analysis_stage_run
- lesson_event
- event_concept
- evidence_item
- support_need
- teaching_action
- evidence_review
- audit_log

## 6. 最小 API

必须实现：

- `POST /api/lessons`
- `POST /api/lessons/{lesson_id}/sources`
- `POST /api/lessons/{lesson_id}/analysis-jobs`
- `GET /api/analysis-jobs/{job_id}`
- `GET /api/lessons/{lesson_id}/report`
- `PATCH /api/evidence/{evidence_id}`

## 7. 最小前端页面

必须实现：

- 课堂列表。
- 创建课堂弹窗或页面。
- 上传转写文本。
- 分析状态展示。
- 课堂报告页面。
- 证据详情抽屉。

## 8. Mock 与真实能力边界

可以 Mock：

- 登录系统。
- 班级列表。
- AI Provider。
- 课件解析。

不能 Mock：

- 核心数据写入。
- 分析任务状态流转。
- 报告数据从 API 读取。
- 教师复核写入。
- 审计日志写入。

## 9. 验收数据

建议准备 2 到 3 份样例课堂转写：

1. 数学概念讲解课。
2. 英语语法或阅读课。
3. 有明显课堂问答和困惑信号的样例。

每份样例需要：

- 课堂文本。
- 预期知识点。
- 预期证据片段。
- 不应出现的标签化表达。

## 10. 完成标准

Vertical Slice 完成时，应满足：

1. 本地一键启动前端、API、Worker 和数据库。
2. 上传课堂转写后能生成报告。
3. 报告展示至少 3 个课堂事件。
4. 报告展示至少 2 个知识点。
5. 报告展示至少 2 条证据。
6. 报告展示至少 1 条教学行动建议。
7. 教师能修改一条证据。
8. 修改后报告状态更新。
9. 日志包含 trace_id。
10. 输出不包含学生标签或教师评价。
