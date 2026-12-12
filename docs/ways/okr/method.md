---
description: "借助 SWOT 分析开源项目的维护风险，用 SMART 写清第二位成员独立完成发布与回退演练的期限和验收方式。"
---

# SMART 与 SWOT

## SMART 原则

- 指标必须是具体的（Specific）
- 指标必须是可以衡量的（Measurable）
- 指标必须是可以达到的（Attainable）
- 指标是要与其他目标具有一定的相关性(Relevant)
- 指标必须具有明确的截止期限（Time-bound）


| 字母	| 典型对应	 | 更多对应 |
| ---   |  --- | --- |
|S      | Specific（明确）	| Significant（重要）, Stretching（延伸）, Simple（简易）|
|M| Measurable（可衡量）	|  Meaningful（有意义）, Motivational（激励）, Manageable（可管理）|
|A	| Achievable（可达成）| Appropriate（适宜）, Attainable（可达成）, Agreed（同意）, <br>Assignable（可分配）,Actionable（可行动）,Action-oriented（行动导向）, <br> Ambitious（雄心）|
| R     | Relevant（相关）	| Realistic（实际）, Results/Results-focused/Results-oriented, Resourced（资源）, <br> Rewarding（奖励）|
|T      | Time-bound （时限）	| Time-oriented（时间定向）, Time framed（时限）, Timed（时限）,<br> Time-based（基于时间）, Timeboxed（时限）, Timely（及时）, <br> Time-Specific（明确时间）, Timetabled（表定时间）, Time limited（时限）, <br>Trackable（可跟踪）, Tangible（明白）|



## SWOT 分析法

以维护开源项目为例，团队可以把情况分成两组。内部看优势和短板，外部看机会与风险。

| 维度 | 例子 | 可以做的事 |
| --- | --- | --- |
| 优势 | 维护者熟悉构建流程 | 录制一次从拉取代码到运行测试的演示 |
| 短板 | 只有一人会发布 | 安排第二位成员独立做一次发布演练 |
| 机会 | 新贡献者希望参与 | 开放一项边界清楚的文档任务 |
| 风险 | 上游接口将变更 | 在升级前验证兼容性并准备回退方案 |

选出一项影响最大的改进，用 SMART 写清期限和验收结果。例如，下次版本发布前，由第二位成员在测试环境依照文档独立完成发布与回退，并把遗漏的步骤补进文档。
