![Wang Guo 王果 · World Models / AI Agents](./assets/summit.png)

**AI 工程师、技术作者**　 ·　 [知乎 @王果ai](https://www.zhihu.com/people/wang-guo-ha-53)（1.2 万+ 关注者）　 ·　 [English](./README.md)

我主要研究**世界模型与具身智能**。我想弄清楚一个问题：机器人能否在行动前预判不同动作的后果？最近，我在 TERRA 里用真实机械臂的运动轨迹，为视觉语言动作模型（VLA）的评测建立基线。

我也做 Agent 和 Voice Agent 研发，关注**大模型评测与智能体决策**。例如，在长对话里插入一条无关信息，智能体还会选对工具吗？

> **实验笔记 · 预测下一帧更准，半秒后呢？**
>
> 我用 PBench-Real 的积木分拣记录预测夹爪位置。预测下一帧时，保持原位比跟随指令更准，平均误差分别为 2.57 和 4.26 毫米。预测半秒后，结果反了过来：保持原位误差为 36.16 毫米，跟随指令只有 12.12 毫米。
>
> 这次只比较了两条简单规则。以后评测模型时，我会先问：要预测多远，才能看出动作指令的作用？

### 著作与教材

**《OpenClaw 深度解析：从架构原理到 Agent 工程实践》** · 著 · 清华大学出版社  
以 OpenClaw 为例，拆解一个智能体如何接收任务、调用工具，再根据结果决定下一步。

**《智能体设计架构与模式》** · 参编 · 人民邮电出版社  
面向高校学生的教材，通过 Python 实验讲解智能体的运行循环、上下文管理与任务规划。

### 代表项目

| 项目 | 简介 | 体验 |
| :--- | :--- | :--- |
| **TERRA** | 探索交互地球，体验物理仿真，用真实机械臂轨迹检验运动预测。 | [进入实验室](https://terra.statementflow.win/) |
| **llm-prod-bench** | 复现大模型评测，检查长对话中的工具选择和信息提取是否准确。 | [查看评测](https://github.com/wangguode/llm-prod-bench) |
| **LaunchPulse** | 帮独立开发者筛选推广渠道，追踪各渠道带来的注册和订单。 | [示例报表](https://pulse.statementflow.win/dashboard?sample=1) |
| **StatementFlow AI** | 从银行账单提取交易明细，逐笔核对原文，找出差额再导出。 | [打开工作台](https://statementflow.win/#workbench) |
| **zhishu** | 个人 AI 助手。调整问题中的时间限制，看看哪些信息会影响判断。 | [体验对话](https://traceleaf-lab.pages.dev/chat/zhishu/) |
| **Traceleaf RAG** | 知识库问答。取消酒店订单只差一分钟，为什么要收费？点开引用核对条款。 | [查看引用](https://traceleaf-lab.pages.dev/chat/rag/) |
| **HardCall** | 对比两段预录通话，听听用户插话时语音助手能否及时停下。 | [试听录音](https://hardcall.statementflow.win/#enterprise-b2b) |

zhishu 和 Traceleaf 的在线示例使用固定规则和虚构数据，方便你反复调整条件、核对结果。

### 文章精选

我主理知乎专栏《AI 深水区：LLM 到 Agent 理论实践》，也在 [DEV.to](https://dev.to/wangguode) 分享英文实验笔记。

- [Graph Engineering 刷屏了，但先问一个问题：你的 Agent Loop 收敛过吗？](https://zhuanlan.zhihu.com/p/2064476217709949350)
- [从“能聊”到“能干”：Function Calling、MCP 与 Anthropic Skills](https://zhuanlan.zhihu.com/p/78345307884)
- [Harness Engineering 和 Loop Engineering](https://zhuanlan.zhihu.com/p/2051682264325546663)

<details>
<summary>英文文章 · 8 篇模型评测与工程实践</summary>

- [Incremental Sync Still Answers from Deleted Docs: RAG Freshness, 25/25 Hard Deletes Missed](https://dev.to/wangguode/incremental-sync-still-answers-from-deleted-docs-rag-freshness-2525-hard-deletes-missed-6lj)
- [Two purchase orders, three models, one wrong answer: reproducing 22% in SQLite](https://dev.to/wangguode/two-purchase-orders-three-models-one-wrong-answer-reproducing-22-in-sqlite-f77)
- [My AI code review benchmark counted two false positives. I can't prove either one.](https://dev.to/wangguode/my-ai-code-review-benchmark-counted-two-false-positives-i-cant-prove-either-one-1odm)
- [Structured Output &amp; Function Calling Under Stress: 5 Production Failure Modes Across 201 Calls](https://dev.to/wangguode/structured-output-function-calling-under-stress-5-production-failure-modes-across-201-calls-62e)
- [Benchmarking 4 Chinese Flagship LLMs Under Real Agent Load (16 Deterministic Production Tests)](https://dev.to/wangguode/benchmarking-4-chinese-flagship-llms-under-real-agent-load-16-deterministic-production-tests-32eh)
- [Production MaaS Gateway Benchmark: Streaming TTFT, 100-Way Burst Concurrency &amp; Token Billing Quirks](https://dev.to/wangguode/production-maas-gateway-benchmark-streaming-ttft-100-way-burst-concurrency-token-billing-quirks-1cm1)
- [Why Turn-Based Voice AI Feels Broken: Building a 52ms Barge-In Loop (HardCall)](https://dev.to/wangguode/why-turn-based-voice-ai-feels-broken-building-a-52ms-barge-in-loop-hardcall-9pc)
- [Zero-Upload Bank Statement Parsing: Why We Moved PDF Extraction 100% Client-Side](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)

</details>

### 联系我

欢迎聊世界模型、智能体评测或产品合作。遇到 AI 反复答错的问题，也可以发我一个脱敏示例和你期待的答案。

[zhangsanx34@gmail.com](mailto:zhangsanx34@gmail.com)　·　加微信请备注 GitHub 和你感兴趣的方向。

<img src="./assets/wechat-qr.png" width="132" alt="王果的微信二维码">
