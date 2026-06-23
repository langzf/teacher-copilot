# 消息 Schema 模板

复制本模板定义新的异步消息 Payload。

消息信封统一遵守：[通用消息协议](../engineering/message-protocol.md)。

## 消息名称

使用 `domain.resource.action` 格式。

## 消息类型

可选：

- command
- event
- job
- callback
- notification

## 触发条件

说明什么情况下生产该消息。

## 生产者

说明哪个服务生产该消息。

## 消费者

说明哪些服务消费该消息。

## Payload Schema

```json
{}
```

## 幂等键

说明 `idempotency_key` 的生成规则。

## 隐私标记

说明是否包含学生个人信息、课堂原始内容或敏感引用。

## 失败与重试

说明失败处理、重试策略和死信处理。
