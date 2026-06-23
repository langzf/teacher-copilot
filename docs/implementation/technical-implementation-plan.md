# 技术实施方案

## 1. 实施策略

第一版采用保守、可维护、易部署的架构，先跑通端到端闭环，再逐步替换或增强 AI 能力。

推荐策略：

```text
模块化单体 API
 + 异步 Worker
 + 关系型数据库
 + 对象存储
 + 基础全文检索
 + LLM 调用层
```

暂不引入复杂微服务、独立图数据库和大型实时流处理系统。

## 2. 推荐技术栈

### 2.1 前端

建议：

- Next.js 或 React。
- TypeScript。
- Tailwind CSS 或现有设计系统。
- React Query 或等价数据请求层。

理由：

- 适合快速构建教师端工作台。
- 生态成熟。
- 便于后续扩展 Student Review 和 Admin。

### 2.2 后端

建议：

- Python FastAPI 或 Node.js NestJS。

更推荐第一版使用 Python FastAPI：

- AI Pipeline 与 Python 生态衔接更自然。
- 后续接 ASR、OCR、LLM、Embedding 更方便。
- 数据处理和 Worker 复用成本较低。

### 2.3 数据库

建议：

- PostgreSQL。

第一版用 PostgreSQL 承载：

- 业务数据。
- 状态机。
- 简单知识点关系。
- 证据链。

后续如图谱复杂度提升，再考虑图数据库。

### 2.4 文件存储

建议：

- 本地文件存储用于开发环境。
- S3 兼容对象存储用于生产环境。

### 2.5 异步任务

建议：

- Redis Queue、Celery、RQ 或 BullMQ。

若后端使用 Python：

- Celery + Redis。

若后端使用 Node.js：

- BullMQ + Redis。

### 2.6 AI Provider

第一版通过统一 AI Provider Adapter 调用模型。

要求：

- 不在业务代码中散落模型调用。
- 支持 Prompt 版本记录。
- 支持输出 JSON Schema 校验。
- 支持语言规范检查。

### 2.7 检索

第一版：

- PostgreSQL 全文检索或轻量搜索。

后续：

- 向量检索。
- 课堂片段语义召回。
- 教学资源语义匹配。

## 3. 推荐工程结构

```text
apps/
  web/                 Teacher Copilot 前端
  api/                 后端 API
  worker/              AI Pipeline Worker

packages/
  shared-types/        前后端共享类型，可选
  prompts/             Prompt 模板和版本
  schemas/             JSON Schema、消息 Schema

docs/
  ...

infra/
  docker-compose.yml
  migrations/
```

如果初期选择单仓库，建议保持以上边界。

## 4. 后端模块结构

```text
api/
  auth/
  lessons/
  lesson_sources/
  analysis_jobs/
  timeline/
  evidence/
  support_needs/
  teaching_actions/
  reports/
  knowledge/
  audit/
  governance/
```

## 5. Worker 模块结构

```text
worker/
  pipeline/
    ingestion.py
    transcription.py
    content_extraction.py
    lesson_segmentation.py
    concept_extraction.py
    evidence_generation.py
    support_need_analysis.py
    suggestion_generation.py
    language_policy_check.py
    report_assembly.py
  providers/
    llm_provider.py
    storage_provider.py
  schemas/
  jobs/
```

## 6. 第一版 AI 实现方式

MVP 可以采用混合策略：

1. 课堂切片：LLM + 简单规则。
2. 知识点抽取：LLM + 教师提供知识点列表。
3. 证据生成：LLM 输出结构化 JSON。
4. 支持需求分析：LLM + 规则校验。
5. 语言检查：规则词表 + LLM 二次检查。

重点不是模型最强，而是输出结构稳定、可追溯、可修正。

## 7. 安全与隐私实施要求

第一版必须实现：

- 登录用户身份。
- 教师只能看自己的课堂。
- 普通日志不记录学生敏感正文。
- 学生可见内容不自动发布。
- 教师修改和报告访问写审计日志。

## 8. 开发环境

推荐本地开发依赖：

- PostgreSQL
- Redis
- 对象存储模拟，可先用本地目录
- API Server
- Worker
- Web App

## 9. 第一版不建议做的技术复杂化

暂不建议：

- 微服务拆分。
- 独立图数据库。
- Kubernetes。
- 实时音视频分析。
- 多模型路由系统。
- 完整数据湖。
- 自动训练闭环。

这些可以等 Teacher Copilot 闭环验证后再逐步引入。
