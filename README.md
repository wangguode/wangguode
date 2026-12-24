![Wang Guo 王果 · World Models / AI Agents](./assets/summit.png)

**AI engineer and technical author**　 ·　 [Zhihu @王果ai](https://www.zhihu.com/people/wang-guo-ha-53) (12,000+ followers)　 ·　 [简体中文](./README.zh-CN.md)

I study **world models and embodied AI**. Can a robot predict the consequences of different actions before it moves? In TERRA, I use recordings of real robot arms to build baselines for evaluating vision-language-action (VLA) models.

I also build **AI agents and voice agents** and study **how language models make decisions**. One question I test: if I add an irrelevant detail to a long conversation, will the agent still choose the right tool?

> **Lab note · What changes when you look half a second ahead?**
>
> In a PBench-Real recording of a robot sorting blocks, predicting that the gripper would stay still gave a smaller mean error one frame ahead than following the control command (2.57 vs. 4.26 mm). Half a second ahead, the ranking flipped: 36.16 mm for staying still vs. 12.12 mm for following the command.
>
> I compared just two simple rules here. Before testing a model, I want to know how far ahead we need to look to see the effect of an action.

### Books

**OpenClaw 深度解析：从架构原理到 Agent 工程实践** · Author · Tsinghua University Press  
I trace how an OpenClaw agent takes a task, calls tools and uses the results to decide what to do next.

**智能体设计架构与模式** · Contributor · Posts & Telecom Press  
A university textbook with Python labs on agent loops, context management and task planning.

### Selected projects

| Project | Description | Explore |
| :--- | :--- | :--- |
| **TERRA** | Explore Earth, run simulations and test predictions on real robot data. | [Open lab](https://terra.statementflow.win/) |
| **llm-prod-bench** | Test tool choice and data extraction in long conversations. | [View tests](https://github.com/wangguode/llm-prod-bench) |
| **LaunchPulse** | Find channels to promote your app and compare signups and sales. | [Sample report](https://pulse.statementflow.win/dashboard?sample=1) |
| **StatementFlow AI** | Extract transactions, verify them against the statement and export. | [Workbench](https://statementflow.win/#workbench) |
| **zhishu** | Change a time limit to see how a personal AI assistant adapts. | [Try chat](https://traceleaf-lab.pages.dev/chat/zhishu/) |
| **Traceleaf RAG** | Explore usage reports, ask a question and follow citations to the source text. | [Open workspace](https://traceleaf-lab.pages.dev/workspace/) |
| **HardCall** | Hear how a voice agent handles interruptions in two recordings. | [Listen](https://hardcall.statementflow.win/#enterprise-b2b) |

zhishu uses fixed rules and fictional data. Traceleaf shows sample reports and searches documents in your browser without uploading them.

### Selected writing

I write the Zhihu column *AI 深水区：LLM 到 Agent 理论实践* and share my experiments in English on [DEV.to](https://dev.to/wangguode).

- [Graph Engineering: Does your agent loop converge?](https://zhuanlan.zhihu.com/p/2064476217709949350) · Chinese
- [From chat to action: Function Calling, MCP and Anthropic Skills](https://zhuanlan.zhihu.com/p/78345307884) · Chinese
- [Harness Engineering and Loop Engineering](https://zhuanlan.zhihu.com/p/2051682264325546663) · Chinese

<details>
<summary>8 articles in English on model evaluation and engineering</summary>

- [Incremental Sync Still Answers from Deleted Docs: RAG Freshness, 25/25 Hard Deletes Missed](https://dev.to/wangguode/incremental-sync-still-answers-from-deleted-docs-rag-freshness-2525-hard-deletes-missed-6lj)
- [Two purchase orders, three models, one wrong answer: reproducing 22% in SQLite](https://dev.to/wangguode/two-purchase-orders-three-models-one-wrong-answer-reproducing-22-in-sqlite-f77)
- [My AI code review benchmark counted two false positives. I can't prove either one.](https://dev.to/wangguode/my-ai-code-review-benchmark-counted-two-false-positives-i-cant-prove-either-one-1odm)
- [Structured Output &amp; Function Calling Under Stress: 5 Production Failure Modes Across 201 Calls](https://dev.to/wangguode/structured-output-function-calling-under-stress-5-production-failure-modes-across-201-calls-62e)
- [Benchmarking 4 Chinese Flagship LLMs Under Real Agent Load (16 Deterministic Production Tests)](https://dev.to/wangguode/benchmarking-4-chinese-flagship-llms-under-real-agent-load-16-deterministic-production-tests-32eh)
- [Production MaaS Gateway Benchmark: Streaming TTFT, 100-Way Burst Concurrency &amp; Token Billing Quirks](https://dev.to/wangguode/production-maas-gateway-benchmark-streaming-ttft-100-way-burst-concurrency-token-billing-quirks-1cm1)
- [Why Turn-Based Voice AI Feels Broken: Building a 52ms Barge-In Loop (HardCall)](https://dev.to/wangguode/why-turn-based-voice-ai-feels-broken-building-a-52ms-barge-in-loop-hardcall-9pc)
- [Zero-Upload Bank Statement Parsing: Why We Moved PDF Extraction 100% Client-Side](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)

</details>

### Contact

I welcome research and product collaborations on world models and agent evaluation. If an AI keeps getting something wrong, send an anonymized example and the answer you expected.

[zhangsanx34@gmail.com](mailto:zhangsanx34@gmail.com)　·　On WeChat, please mention GitHub and what you’re working on.

<img src="./assets/wechat-qr.png" width="132" alt="Wang Guo’s WeChat QR code">
