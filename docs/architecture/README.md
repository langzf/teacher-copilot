# 架构层文档

架构层文档用于描述跨模块的系统结构、数据流、证据链和长期技术资产。

## 文档列表

- [系统架构蓝图](system-blueprint.md)
- [逻辑架构设计](logical-architecture.md)
- [领域模型设计](domain-model.md)
- [AI 处理链路设计](ai-processing-pipeline.md)
- [数据与证据链设计](data-and-evidence.md)
- [API 契约草案](api-contracts.md)
- [服务边界设计](service-boundaries.md)
- [存储与检索设计](storage-and-retrieval.md)
- [权限与审计设计](permissions-and-audit.md)
- [外部集成设计](integration-design.md)

## 使用方式

当一个能力影响多个模块时，应优先写入架构层，而不是塞进某个单点模块。

日志、消息、错误和追踪等横向工程协议见 [工程通用规范](../engineering/README.md)。

核心数据结构、状态机和事件目录见 [数据设计索引](../data/README.md)。

AI Pipeline 阶段契约和输出护栏见 [AI 设计索引](../ai/README.md)。

架构文档的推荐阅读顺序：

1. 先读 [系统架构蓝图](system-blueprint.md) 理解分层。
2. 再读 [逻辑架构设计](logical-architecture.md) 理解组件。
3. 然后读 [领域模型设计](domain-model.md) 和 [AI 处理链路设计](ai-processing-pipeline.md)。
4. 最后根据需要查看存储、权限、集成和服务边界。
