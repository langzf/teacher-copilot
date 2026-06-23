# Teacher Copilot 文档中心

这是 AI 教学助理系统的文档入口。

核心入口：

- [产品设计总览](product-design.md)
- [产品愿景与伦理原则](product/vision-and-principles.md)
- [功能设计索引](functional/README.md)
- [系统架构蓝图](architecture/system-blueprint.md)
- [数据设计索引](data/README.md)
- [AI 设计索引](ai/README.md)
- [前端设计索引](frontend/README.md)
- [工程通用规范](engineering/README.md)
- [MVP 实施准备索引](implementation/README.md)
- [模块设计索引](modules/README.md)
- [设计与开发检查清单](governance/design-review-checklist.md)
- [MVP 与分阶段路线图](roadmap/mvp-and-phases.md)

## 文档分层

```text
docs/
├── product/       产品愿景、角色、场景和边界
├── functional/    用户流程、页面能力和功能验收
├── architecture/  系统架构、数据流、证据链
├── data/          数据结构、状态机和领域事件
├── ai/            AI Pipeline、输出契约和护栏
├── frontend/      前端信息架构和交互状态
├── engineering/    日志、消息、错误和追踪等通用协议
├── implementation/ MVP 范围、技术方案、任务拆解和验收
├── modules/       可独立设计和开发的产品模块
├── governance/    AI 输出、隐私、权限和设计检查
├── roadmap/       MVP、版本阶段和落地顺序
└── templates/     后续新增模块的文档模板
```

## 维护原则

1. 总览文档不写过深细节，只负责导航和约束。
2. 用户流程和页面功能写到 `docs/functional/`。
3. 模块能力边界写到 `docs/modules/`。
4. 跨模块机制写到 `docs/architecture/`。
5. 数据结构和状态机写到 `docs/data/`。
6. AI 阶段契约和输出护栏写到 `docs/ai/`。
7. 前端页面结构和交互状态写到 `docs/frontend/`。
8. 横向工程协议写到 `docs/engineering/`。
9. MVP 实施计划和任务拆解写到 `docs/implementation/`。
10. 涉及伦理、隐私、权限、AI 表达的规则写到 `docs/governance/`。
11. 每次新增功能前，先检查对应模块文档和治理清单。
