<h1 align="center">Wang Guo</h1>

<p align="center">
  <strong>Independent Java &amp; AI Engineer · AI Systems, Evaluation &amp; World Models</strong><br>
  I build AI systems that have to be right, and I publish the checks: reproducible robot-motion baselines, code-asserted LLM benchmarks, voice barge-in labs and reconciled financial documents.
</p>

<p align="center">
  <a href="https://github.com/wangguode/wangguode/blob/main/README.zh-CN.md">简体中文</a> ·
  <a href="#selected-work">Selected work</a> ·
  <a href="#writing--books">Writing &amp; books</a> ·
  <a href="#what-i-work-on">Focus</a> ·
  <a href="#contact">Contact</a>
</p>

<p align="center">
  Author of <em>OpenClaw 深度解析：从架构原理到 Agent 工程实践</em> (Tsinghua University Press, 2026) ·
  28 articles on <a href="https://dev.to/wangguode">DEV.to</a> ·
  <a href="https://www.zhihu.com/people/wang-guo-ha-53">知乎</a> ·
  <a href="mailto:hello@statementflow.win">hello@statementflow.win</a>
</p>

## Proof you can check

Everything below links to a live page or to code and data in a public repository.

| Claim | Where to check it |
| :-- | :-- |
| TERRA replays four recorded robot tasks (PBench-Real, 1,707 frames) and scores two fixed motion-prediction rules; at 15 frames (0.5 s), action tracking has the lower mean error on all four clips. No VLA model is run. | [Live replay](https://terra.statementflow.win/) · [Reproducibility notes](https://terra.statementflow.win/docs/reproducibility) · [Scoring code and data](https://github.com/wangguode/terra-world-travel/tree/main/public/experiments/089) |
| LLM and gateway benchmarks use deterministic, code-asserted probes instead of an LLM judge, and the probe scripts and raw result JSON are committed. | [llm-prod-bench](https://github.com/wangguode/llm-prod-bench) |
| A bank statement can lose an $800 deposit and an $800 payment while the closing balance still matches; a row-level check finds both. | [Worked example](https://github.com/wangguode/wangguode/blob/main/cases/statement.md) · [StatementFlow workbench](https://statementflow.win/#workbench) |
| A runnable FreeSWITCH / 8 kHz RTP lab shows why queued speech has to be cleared when a caller interrupts. | [Live clips](https://hardcall.statementflow.win/#enterprise-b2b) · [Lab code](https://github.com/wangguode/ai-agent-voice/tree/main/01-voice-agent-rtp-bargein) |

## Selected work

### 1. TERRA · robot motion prediction

**Does the best predictor change with the time horizon?** I compared two fixed rules on four PBench-Real recordings as a starting point for vision-language-action (VLA) research. No VLA model ran in this test.

<table>
<tr>
<td width="50%"><a href="https://terra.statementflow.win/"><img src="./assets/terra-089.jpg" alt="TERRA: recorded block sorting beside gripper prediction errors"></a></td>
<td width="50%"><strong>Block sorting · Mean endpoint error</strong><p><strong>1 frame</strong> · Holding still wins by about 1.69 mm.</p><p><strong>0.5 s</strong> · Following the commands wins by about 24.04 mm.</p><a href="https://terra.statementflow.win/#method">How I measured it</a></td>
</tr>
</table>

[Replay the experiment](https://terra.statementflow.win/) · [Research](https://terra.statementflow.win/research) · [Reproducibility](https://terra.statementflow.win/docs/reproducibility) · [Code](https://github.com/wangguode/terra-world-travel)

<details><summary>Method and earlier experiments</summary>

Over 1,707 frames, I measured the distance between the predicted and observed gripper positions. On the block-sorting recording, the mean endpoint error for holding still vs following commands was 2.57 vs 4.26 mm at one frame, and 36.16 vs 12.12 mm at half a second. The 550 half-second windows in the block-sorting example overlap. They are not 550 independent trials.

[Spatial memory](https://terra.statementflow.win/research/rollouts#sampling) · [DreamerV3 vs PPO](https://terra.statementflow.win/research/dreamer) · [Matterhorn flight](https://terra.statementflow.win/?flight=matterhorn)

</details>

### 2. llm-prod-bench · reproducible LLM benchmarks

Deterministic, code-asserted probes for LLM APIs and gateways: ERP JSON extraction, code audit, tool calling, long-context noise, refusal and burst concurrency, plus gateway TTFT, caching and billing checks. Probe scripts and raw results are in the repository, and each suite is written up on DEV.to.

[Repository](https://github.com/wangguode/llm-prod-bench) · [Benchmark articles on DEV.to](https://dev.to/wangguode)

### 3. HardCall · voice interruption

A caller interrupts the greeting to ask about tow truck **4819**. Can you hear all four digits? I use this example to show why an 8 kHz RTP gateway needs to clear queued speech when the caller takes the floor.

[![HardCall: the same interruption with 920 ms of overlap and a 52 ms cutoff](./assets/voice.png)](https://hardcall.statementflow.win/#enterprise-b2b)

[Listen to both clips](https://hardcall.statementflow.win/#enterprise-b2b) · [FreeSWITCH / RTP lab](https://github.com/wangguode/ai-agent-voice/tree/main/01-voice-agent-rtp-bargein) · Implementation available for scoped commercial evaluation

The timings are settings for prerecorded examples, not production latency measurements.

### 4. StatementFlow AI · bank statements to verified Excel

Parse PDF bank statements, compare calculated and reported closing balances, and export Excel or QuickBooks / Xero CSV.

<a href="https://statementflow.win/#workbench"><img src="./assets/statementflow-workbench.png" alt="StatementFlow: a sample statement with a $20 discrepancy" width="100%"></a>

[Workbench](https://statementflow.win/#workbench) · [QBO converter](https://statementflow.win/tools/ofx-qbo-to-csv) · [CSV checker](https://statementflow.win/tools/quickbooks-csv-fixer) · [Code](https://github.com/wangguode/statementflow-ai)

### 5. LaunchPulse · launch tracking

Track a launch from a tagged URL to a channel report, with directory submissions, AEO checks and edge attribution on Cloudflare.

<a href="https://pulse.statementflow.win/dashboard?sample=1"><img src="./assets/launchpulse-dashboard.webp" alt="LaunchPulse Growth Overview: directory waves, revenue trend and priority queue in the sandbox" width="100%"></a>

Follow directory submissions, backlinks and orders in the AcmeFlow sandbox. All figures are illustrative.

[Dashboard sandbox](https://pulse.statementflow.win/dashboard?sample=1) · [Link builder](https://pulse.statementflow.win/tools/channel-links) · [Code](https://github.com/wangguode/launchpulse)

<details><summary>Private product previews · zhishu and Traceleaf RAG</summary>

Try the examples in your browser. The two chats use fixed rules and fictional data, not a live model. The product code is private.

- **[zhishu](https://traceleaf-lab.pages.dev/chat/zhishu/) · Agent harness.** At second 100, why must a request from second 105 be excluded? [Test the time-window rule](https://traceleaf-lab.pages.dev/work/zhishu/).
- **[Traceleaf RAG](https://traceleaf-lab.pages.dev/chat/rag/) · Document Q&amp;A.** Compare cancellations at 17:59 and 18:00, then open the cited hotel policy. [Trace a ¥1,560 claim to the original table · 70 s](https://traceleaf-lab.pages.dev/work/).

Do not upload customer files or credentials to the previews.

</details>

## Writing &amp; books

**Book** · *OpenClaw 深度解析：从架构原理到 Agent 工程实践* (Tsinghua University Press, July 2026, ISBN 978-7-302-72157-4).
<!-- [待补充：书籍购买链接（出版社或电商页面）] -->
<!-- [待补充：Amazon KDP 电子书的书名与作者页链接] -->

**Selected benchmark and engineering articles on [DEV.to](https://dev.to/wangguode)** (28 published)

- [Incremental Sync Still Answers from Deleted Docs: RAG Freshness, 25/25 Hard Deletes Missed](https://dev.to/wangguode/incremental-sync-still-answers-from-deleted-docs-rag-freshness-2525-hard-deletes-missed-6lj)
- [Two purchase orders, three models, one wrong answer: reproducing 22% in SQLite](https://dev.to/wangguode/two-purchase-orders-three-models-one-wrong-answer-reproducing-22-in-sqlite-f77)
- [My AI code review benchmark counted two false positives. I can't prove either one.](https://dev.to/wangguode/my-ai-code-review-benchmark-counted-two-false-positives-i-cant-prove-either-one-1odm)
- [Structured Output &amp; Function Calling Under Stress: 5 Production Failure Modes Across 201 Calls](https://dev.to/wangguode/structured-output-function-calling-under-stress-5-production-failure-modes-across-201-calls-62e)
- [Benchmarking 4 Chinese Flagship LLMs Under Real Agent Load (16 Deterministic Production Tests)](https://dev.to/wangguode/benchmarking-4-chinese-flagship-llms-under-real-agent-load-16-deterministic-production-tests-32eh)
- [Production MaaS Gateway Benchmark: Streaming TTFT, 100-Way Burst Concurrency &amp; Token Billing Quirks](https://dev.to/wangguode/production-maas-gateway-benchmark-streaming-ttft-100-way-burst-concurrency-token-billing-quirks-1cm1)
- [Why Turn-Based Voice AI Feels Broken: Building a 52ms Barge-In Loop (HardCall)](https://dev.to/wangguode/why-turn-based-voice-ai-feels-broken-building-a-52ms-barge-in-loop-hardcall-9pc)
- [Zero-Upload Bank Statement Parsing: Why We Moved PDF Extraction 100% Client-Side](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)

**In Chinese on 知乎** · [Selected articles](https://github.com/wangguode/wangguode/blob/main/README.zh-CN.md#技术写作)

## What I work on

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
