# AI 设计索引

AI 设计文档用于规范 AI Pipeline 的阶段契约、输出结构、质量门槛和安全边界。

## 文档列表

- [AI Pipeline 阶段契约](pipeline-stage-contracts.md)
- [AI 输出结构契约](output-contracts.md)
- [Prompt 与输出护栏](prompt-and-output-guardrails.md)

## 设计原则

1. AI 输出是草案，不是最终判断。
2. 重要输出必须绑定证据链。
3. 个体学生相关输出必须谨慎、阶段化、可由教师确认。
4. 低置信度时提示复核，不输出强判断。
5. 任何学生可见内容必须通过语言规范检查和教师确认。
