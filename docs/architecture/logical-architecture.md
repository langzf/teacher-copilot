# 逻辑架构设计

## 1. 架构目标

系统需要支持从课堂数据采集、结构化、分析、证据追溯到教师决策辅助的完整链路。

核心目标：

1. 数据可追溯。
2. AI 输出可解释。
3. 教师可修正。
4. 权限可控制。
5. 模块可独立演进。

## 2. 逻辑组件

```text
Client Apps
  ├── Teacher Copilot
  ├── Student Review
  ├── Research Admin
  └── Classroom Live Assistant

API Layer
  ├── Auth API
  ├── Lesson API
  ├── Report API
  ├── Evidence API
  ├── Action Plan API
  └── Admin API

Domain Services
  ├── Lesson Service
  ├── Timeline Service
  ├── Evidence Service
  ├── Knowledge Service
  ├── Support Analysis Service
  ├── Decision Support Service
  └── Notification Service

AI Processing Layer
  ├── ASR/OCR Processing
  ├── Lesson Segmentation
  ├── Concept Extraction
  ├── Evidence Linking
  ├── Support Need Analysis
  └── Suggestion Generation

Data Layer
  ├── Relational Database
  ├── Object Storage
  ├── Search Index
  ├── Vector Index
  ├── Graph Store
  └── Audit Log
```

## 3. 核心服务职责

| 服务 | 职责 |
| --- | --- |
| Lesson Service | 管理课程、班级、课堂、分析任务状态 |
| Timeline Service | 管理课堂事件流和时间片段 |
| Evidence Service | 管理证据对象、证据链、教师修正 |
| Knowledge Service | 管理知识图谱、课程标准、误区库 |
| Support Analysis Service | 生成知识点和学生支持需求线索 |
| Decision Support Service | 生成教学行动建议和学生支持草案 |
| Auth Service | 管理用户、角色、权限和租户隔离 |
| Audit Service | 记录访问、修改、删除和导出行为 |

## 4. 数据流概览

```text
课堂数据进入
→ 创建 Lesson 和 Analysis Job
→ 原始文件进入 Object Storage
→ 转写/OCR 生成可检索文本
→ Timeline Service 生成课堂事件
→ Knowledge Service 映射知识点
→ Evidence Service 建立证据链
→ Support Analysis Service 生成支持需求
→ Decision Support Service 生成建议
→ Teacher Copilot 展示并接收教师修正
```

## 5. 架构边界

系统内部允许 AI 生成分析草案，但以下动作必须由教师或授权用户确认：

- 向学生发布个体复习建议。
- 修改学生可见任务。
- 删除或更正课堂证据。
- 将报告分享给教研或管理角色。

## 6. 非功能要求

### 6.1 可追溯

每个建议都应能追溯到证据对象和分析任务版本。

跨服务追踪应遵守：[追踪上下文规范](../engineering/trace-context.md)。

### 6.2 可回滚

教师修正、AI 重新分析和报告生成应保留版本。

### 6.3 可审计

访问学生数据、导出报告、删除数据等操作必须进入审计日志。

日志字段应遵守：[通用日志格式](../engineering/logging-standard.md)。

### 6.4 可降级

当某类数据不可用时，系统应降级输出，并明确提示证据不足。

异步任务和服务间事件应遵守：[通用消息协议](../engineering/message-protocol.md)。
