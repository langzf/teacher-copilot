# 技术栈与主开发语言确认

## 1. 目标

本文记录当前落地阶段的技术栈选择和主开发语言，作为工程目录规划的依据。

## 2. 主语言与目录

| 模块 | 目录 | 主开发语言 | 框架 / 运行时 | 说明 |
| --- | --- | --- | --- | --- |
| 教师端 Web | `apps/web` | TypeScript | Next.js / React | Teacher Copilot 核心工作台 |
| 管理后台 | `apps/admin` | TypeScript | Next.js / React | 只做聚合趋势、权限和数据治理预留 |
| API 后端 | `apps/api` | Python | FastAPI | 课堂、报告、证据、复核等 HTTP API |
| AI Worker | `apps/worker` | Python | Worker pipeline | 课堂分析、证据生成、建议生成 |
| 共享类型 | `packages/schemas` | TypeScript | npm workspace | 前端和契约层类型定义 |
| Prompt 资产 | `packages/prompts` | Markdown / JSON | npm workspace | Prompt、输出 Schema 和护栏 |
| 基础设施 | `infra` | YAML | Docker Compose | 本地 PostgreSQL、Redis 等 |
| 产品与工程文档 | `docs` | Markdown | 文档体系 | 产品、架构、数据、AI、前端、治理、实施设计 |

## 3. 当前版本选择

前端：

- Next.js `16.2.9`
- React `19.2.7`
- TypeScript `6.0.3`
- lucide-react `1.21.0`

后端：

- Python `>=3.12`
- FastAPI `>=0.115,<1.0`
- Pydantic `>=2.8,<3.0`

本机已确认：

- Node `v26.0.0`
- npm `11.12.1`
- Python `3.14.5`

Docker 本地部署默认基础镜像：

- Node `24-alpine`
- Python `3.13-slim`

说明：源码主语言和框架不变。容器基础镜像使用当前本地网络可稳定拉取的 LTS/稳定镜像，Python 项目要求为 `>=3.12`，因此 `3.13-slim` 满足运行约束。

## 4. 选择理由

### 4.1 前端与管理后台都使用 TypeScript

原因：

- 页面状态复杂，TypeScript 有利于报告、证据、复核状态建模。
- 教师端和管理后台可以共享组件、类型和 UI 规范。
- Next.js 适合后续从静态原型扩展到服务端数据加载。

### 4.2 API 与 Worker 都使用 Python

原因：

- AI Pipeline、文本处理、结构化输出校验和后续模型集成更自然。
- API 和 Worker 可以共享 Pydantic 契约。
- MVP 阶段可以快速实现端到端链路。

### 4.3 管理后台独立目录

原因：

- 管理后台的权限和边界不同于教师端。
- 未来可能接入数据治理、审计和聚合报表。
- 物理隔离可以降低“管理端变成教师考核端”的产品风险。

## 5. 暂不采用

当前阶段暂不采用：

- 微服务拆分。
- 独立图数据库。
- Kubernetes。
- 实时音视频分析。
- 学生端完整应用。
- 教师评价或学生排名相关能力。
