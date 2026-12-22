<h1 align="center">Wang Guo</h1>

<p align="center">
  <strong>Independent Java &amp; AI engineer · World models and agent evaluation</strong><br>
  I study what a robot will do next and build tools for checking what AI systems actually did.
</p>

<p align="center">
  <a href="./README.zh-CN.md">简体中文</a> · <a href="#research">Research</a> · <a href="#products">Products</a> · <a href="#voice-and-agents">Voice and agents</a> · <a href="#writing--books">Writing &amp; books</a> · <a href="#contact">Contact</a>
</p>

<p align="center">Author of <em>OpenClaw 深度解析：从架构原理到 Agent 工程实践</em> (Tsinghua University Press) · <a href="https://dev.to/wangguode">DEV.to</a> · <a href="https://www.zhihu.com/people/wang-guo-ha-53">知乎</a> · <a href="mailto:hello@statementflow.win">hello@statementflow.win</a></p>

| Try an experiment | Check a document | Launch a product |
| :-- | :-- | :-- |
| [Predict the next half-second](https://terra.statementflow.win/) | [Find two missing $800 rows](./cases/statement.md) | [Choose a directory](https://pulse.statementflow.win/tools/directory-finder) |

## Research

### TERRA · Robot motion prediction

**Does the best predictor change with the time horizon?** I compared two fixed rules on four PBench-Real recordings as a starting point for vision-language-action (VLA) research. No VLA model ran in this test.

<table>
<tr>
<td width="50%"><a href="https://terra.statementflow.win/"><img src="./assets/terra-089.jpg" alt="TERRA: recorded block sorting beside gripper prediction errors"></a></td>
<td width="50%"><strong>Block sorting · Mean endpoint error</strong><p><strong>1 frame</strong> · Holding still wins by about 1.69 mm.</p><p><strong>0.5 s</strong> · Following the commands wins by about 24.04 mm.</p><a href="https://terra.statementflow.win/#method">How I measured it</a></td>
</tr>
</table>

[Replay the experiment](https://terra.statementflow.win/) · [Research](https://terra.statementflow.win/research) · [Reproducibility](https://terra.statementflow.win/docs/reproducibility) · [Scoring code and data](https://github.com/wangguode/terra-world-travel/tree/main/public/experiments/089)

<details><summary>Method and earlier experiments</summary>

Over 1,707 frames, I measured the distance between the predicted and observed gripper positions. On the block-sorting recording, the mean endpoint error for holding still vs following commands was 2.57 vs 4.26 mm at one frame, and 36.16 vs 12.12 mm at half a second. The 550 half-second windows in the block-sorting example overlap. They are not 550 independent trials.

[Spatial memory](https://terra.statementflow.win/research/rollouts#sampling) · [DreamerV3 vs PPO](https://terra.statementflow.win/research/dreamer) · [Matterhorn flight](https://terra.statementflow.win/earth?flight=matterhorn)

</details>

**Next experiment:** [LIBERO run checks](https://github.com/wangguode/terra-world-travel/blob/main/docs/libero-import.md) validate a record of ten resets for one simulated task. The offline tests check the workflow, not a policy’s performance.

**[llm-prod-bench](https://github.com/wangguode/llm-prod-bench)** · Can a model extract the right fields, call the right tool and ignore irrelevant context? I publish the test scripts and raw results so you can check each answer against a rule.

## Products

<table>
<tr>
<td width="50%" valign="top">
<strong><a href="https://statementflow.win/#workbench">StatementFlow AI</a></strong>
<p><a href="https://statementflow.win/#workbench"><img src="./assets/statementflow-workbench.png" width="100%" alt="StatementFlow · reconciliation"></a></p>
<p>Before you export a bank statement, check both the balance and the individual rows. In <a href="./cases/statement.md">this example</a>, a missing deposit and payment cancel each other out.</p>
<a href="https://statementflow.win/#workbench">Workbench</a> · <a href="https://statementflow.win/tools/ofx-qbo-to-csv">QBO converter</a> · <a href="https://statementflow.win/tools/quickbooks-csv-fixer">CSV checker</a> · <a href="https://github.com/wangguode/statementflow-ai">GitHub</a>
</td>
<td width="50%" valign="top">
<strong><a href="https://pulse.statementflow.win/dashboard?sample=1">LaunchPulse</a></strong>
<p><a href="https://pulse.statementflow.win/dashboard?sample=1"><img src="./assets/launchpulse-dashboard.webp" width="100%" alt="LaunchPulse · Growth Overview"></a></p>
<p>For independent makers: pick a directory, tag the landing page and compare channels. Direct UTM links rely on your site’s analytics. LaunchPulse counts clicks on tracked shortlinks. The dashboard and report use sample data.</p>
<a href="https://pulse.statementflow.win/tools/directory-finder">Directory finder</a> · <a href="https://pulse.statementflow.win/tools/channel-links">Channel links</a> · <a href="https://pulse.statementflow.win/report?id=demo-acmeflow">Demo report</a> · <a href="https://github.com/wangguode/launchpulse">GitHub</a>
</td>
</tr>
</table>

## Voice and agents

### HardCall · Voice interruption

Can you hear the tow truck number **4819** through the greeting? Listen to what changes when the gateway clears queued speech as soon as the caller interrupts.

[![HardCall: the same interruption with 920 ms of overlap and a 52 ms cutoff](./assets/voice.png)](https://hardcall.statementflow.win/#enterprise-b2b)

[Compare the recordings](https://hardcall.statementflow.win/#enterprise-b2b) · [Public FreeSWITCH / RTP experiment](https://github.com/wangguode/ai-agent-voice/tree/main/01-voice-agent-rtp-bargein)

The clips are prerecorded. The timings illustrate two playback settings, not production latency.

### zhishu and Traceleaf RAG

**[zhishu · Agent harness](https://traceleaf-lab.pages.dev/chat/zhishu/)**

At second 100, should the count include a request from second 105? [Move the clock](https://traceleaf-lab.pages.dev/work/zhishu/) to test the rule.

**[Traceleaf · Document Q&A](https://traceleaf-lab.pages.dev/chat/rag/)**

Compare cancellations at 17:59 and 18:00. Open the cited hotel policy to see why one minute matters. [Watch a claim traced to its source · 70 s](https://traceleaf-lab.pages.dev/work/).

[![zhishu · Chat preview](./assets/zhishu-chat-089.png)](https://traceleaf-lab.pages.dev/chat/zhishu/)

Both chats use fictional inputs and fixed rules, not a live model. The three commercial implementations are private. For an evaluation, [send a fictional example and the expected result](mailto:hello@statementflow.win).

## Writing &amp; books

**Book** · *OpenClaw 深度解析：从架构原理到 Agent 工程实践* (Tsinghua University Press, July 2026, ISBN 978-7-302-72157-4).

**Selected benchmark and engineering articles on [DEV.to](https://dev.to/wangguode)**

- [Incremental Sync Still Answers from Deleted Docs: RAG Freshness, 25/25 Hard Deletes Missed](https://dev.to/wangguode/incremental-sync-still-answers-from-deleted-docs-rag-freshness-2525-hard-deletes-missed-6lj)
- [Two purchase orders, three models, one wrong answer: reproducing 22% in SQLite](https://dev.to/wangguode/two-purchase-orders-three-models-one-wrong-answer-reproducing-22-in-sqlite-f77)
- [My AI code review benchmark counted two false positives. I can't prove either one.](https://dev.to/wangguode/my-ai-code-review-benchmark-counted-two-false-positives-i-cant-prove-either-one-1odm)
- [Structured Output &amp; Function Calling Under Stress: 5 Production Failure Modes Across 201 Calls](https://dev.to/wangguode/structured-output-function-calling-under-stress-5-production-failure-modes-across-201-calls-62e)
- [Benchmarking 4 Chinese Flagship LLMs Under Real Agent Load (16 Deterministic Production Tests)](https://dev.to/wangguode/benchmarking-4-chinese-flagship-llms-under-real-agent-load-16-deterministic-production-tests-32eh)
- [Production MaaS Gateway Benchmark: Streaming TTFT, 100-Way Burst Concurrency &amp; Token Billing Quirks](https://dev.to/wangguode/production-maas-gateway-benchmark-streaming-ttft-100-way-burst-concurrency-token-billing-quirks-1cm1)
- [Why Turn-Based Voice AI Feels Broken: Building a 52ms Barge-In Loop (HardCall)](https://dev.to/wangguode/why-turn-based-voice-ai-feels-broken-building-a-52ms-barge-in-loop-hardcall-9pc)
- [Zero-Upload Bank Statement Parsing: Why We Moved PDF Extraction 100% Client-Side](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)

**In Chinese on 知乎** · [Selected articles](https://github.com/wangguode/wangguode/blob/main/README.zh-CN.md#技术写作)

## Engineering notes

- **World models and evaluation:** offline replay of recorded robot tasks, fixed baselines, per-window error scoring and reproducible checks.
- **LLM benchmarking:** deterministic probes for RAG, structured output, tool calling, long context and gateways.
- **Voice AI:** 8 kHz RTP and FreeSWITCH gateways, barge-in, streaming ASR / TTS pipelines.
- **Financial documents and SQL validation:** statement parsing, balance reconciliation, row-level checks, QuickBooks / Xero exports.

<details><summary>Tech stack</summary>

Based on what is in my public repositories.

| Area | Tools |
| :-- | :-- |
| Languages | Java 17, Python, TypeScript, JavaScript |
| Back end | Spring Boot 3, Node.js, Cloudflare Workers, Cloudflare D1, SQLite |
| Front end | Next.js 16, React 19, Tailwind CSS 4, Vite |
| AI / voice | RAG (BM25 + dense retrieval), OpenAI-compatible APIs, FreeSWITCH, RTP / WebSocket |
| Documents | pdf.js, OCR, OFX / QBO, XLSX and CSV exports |

</details>

## Contact

[Email me](mailto:hello@statementflow.win) about robot evaluation, LLM benchmarks, voice or document workflows. A fictional input and the expected result are enough. Please keep customer files and credentials private.

<img src="./assets/wechat-qr.png" width="132" alt="WeChat QR code">

**WeChat** · Please mention GitHub and what you’re working on.
