# Knowledge Graph 知识图谱

## 1. 模块定位

知识图谱是系统的长期资产，用于连接学科知识点、前置依赖、常见误区、题型、课程标准和教学资源。

## 2. 核心价值

没有知识图谱，系统只能做泛泛总结。有知识图谱后，系统才能把课堂事件和真实教学体系连接起来。

## 3. 图谱对象

基础对象：

- 学科
- 年级
- 教材版本
- 单元
- 课时
- 知识点
- 子知识点
- 前置知识
- 常见误区
- 典型题型
- 教学资源

## 4. 关系类型

建议关系：

- `requires`：前置依赖
- `part_of`：属于某单元或课时
- `commonly_confused_with`：常见混淆
- `tested_by`：被某题型考查
- `explained_by`：可用某资源解释
- `reinforced_by`：可用某练习巩固

## 5. 示例

```json
{
  "concept_id": "math.quadratic.discriminant",
  "name": "一元二次方程判别式",
  "grade": "初三",
  "prerequisites": [
    "math.quadratic.basic_form",
    "math.square_root"
  ],
  "common_misconceptions": [
    "混淆判别式与求根公式",
    "忽略判别式为 0 的情况"
  ]
}
```

## 6. 边界

图谱描述的是知识结构，不描述学生等级。

不推荐：

> 学生 A 对节点 B 掌握差。

推荐：

> 学生 A 在本次任务中对节点 B 显示出较高支持需求。
