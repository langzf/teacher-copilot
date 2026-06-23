# Teaching Timeline 教学时间流

## 1. 模块定位

Teaching Timeline 是系统的时间骨架，用于把连续课堂内容转化为可检索、可回放、可分析的教学事件流。

## 2. 核心问题

课堂不是一段普通音频，而是一串有教学意图和反馈关系的事件。系统需要知道：

- 老师什么时候讲了哪个知识点。
- 什么时候举例、提问、纠错、总结。
- 学生什么时候提出疑问或出现集中错误。
- 后续答疑和作业错误能否关联回课堂片段。

## 3. 事件类型

教师事件：

- 讲解
- 举例
- 提问
- 纠错
- 总结
- 布置练习

学生事件：

- 提问
- 回答
- 表达困惑
- 出现误解
- 完成练习反馈

系统事件：

- 知识点识别
- 困惑信号聚类
- 证据链绑定
- 建议教师复核

## 4. 输出结构

```json
{
  "event_id": "evt_001",
  "lesson_id": "lesson_001",
  "time_range": "00:12:30-00:15:10",
  "event_type": "teacher_explanation",
  "concept_ids": ["math.linear_function.slope"],
  "participants": ["teacher"],
  "summary": "老师讲解一次函数斜率含义",
  "evidence_refs": ["transcript_004", "slide_002"]
}
```

## 5. 依赖模块

- 数据与证据链
- 知识图谱
- Support Needs Analysis
- Teacher Copilot

## 6. 风险与边界

系统可以识别教学事件，但不能仅凭一个事件判断教师好坏或学生能力。

推荐表达：

> 该片段后出现较多相关问题，建议教师复核。

避免表达：

> 该片段讲解失败。
