# 服务边界设计

## 1. 设计目标

服务边界用于避免系统在早期变成难以维护的大块应用，同时也避免过早微服务化。

建议早期采用模块化单体或少量服务，按领域边界组织代码；当负载和团队规模增长后，再拆分独立服务。

## 2. 推荐早期形态

```text
Web App
API Backend
Worker Pipeline
Data Stores
```

其中 API Backend 内部按领域模块拆分：

- Identity
- Lesson
- Timeline
- Evidence
- Knowledge
- Analysis
- Decision
- Governance

## 3. 可独立拆分的服务

### 3.1 AI Worker Service

职责：

- 执行长耗时分析任务。
- 调用 ASR、OCR、LLM、Embedding 等模型能力。
- 保存中间结果。

拆分原因：

- 任务耗时长。
- 资源消耗高。
- 需要异步重试。

### 3.2 Search Service

职责：

- 检索课堂转写。
- 检索证据对象。
- 检索知识点和资源。

### 3.3 Knowledge Service

职责：

- 管理知识图谱。
- 管理课程标准和教材版本。
- 管理误区库和题型库。

### 3.4 Audit Service

职责：

- 记录敏感访问。
- 记录导出、删除、修改。
- 支持合规审计。

## 4. 模块依赖原则

1. Product UI 不直接访问底层存储。
2. AI Worker 不直接发布学生内容。
3. Analysis 模块不越权读取不属于当前租户的数据。
4. Decision 模块只生成建议草案，不自动执行。
5. Governance 模块应在输出和发布前进行检查。

## 5. 接口边界

### 5.1 Lesson API

- 创建课堂
- 上传课堂数据
- 查询分析状态
- 获取课堂报告

### 5.2 Evidence API

- 查询证据
- 查看证据详情
- 修改证据归类
- 删除证据
- 添加教师备注

### 5.3 Action Plan API

- 生成教学行动计划
- 修改行动项
- 标记采用或忽略
- 生成学生支持草案

### 5.4 Knowledge API

- 查询知识点
- 查询前置知识
- 查询常见误区
- 管理教材版本

## 6. 后续拆分信号

当出现以下情况时再考虑服务拆分：

- AI 分析任务影响主 API 响应。
- 知识图谱维护团队独立。
- 审计和权限要求明显复杂。
- 检索和向量召回规模增长明显。
