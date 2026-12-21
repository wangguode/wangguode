<h1 align="center">Independent Java &amp; AI Engineer</h1>

<p align="center">
  AI / RAG · Voice AI · ERP &amp; SQL validation · Financial document processing<br>
  I build and verify AI systems that have to be right: reconciled numbers, cited answers, measured latency.
</p>

<p align="center">
  <a href="https://github.com/wangguode/wangguode/blob/main/README.zh-CN.md">简体中文</a> ·
  <a href="#featured-projects">Projects</a> ·
  <a href="#what-i-work-on">Focus</a> ·
  <a href="#tech-stack">Stack</a> ·
  <a href="#writing">Writing</a> ·
  <a href="#contact">Contact</a>
</p>

I'm **Wang Guo**, working remotely. I design Java and Python back ends, browser-first document tools and real-time voice pipelines. I also run small public experiments, such as TERRA below, and publish the scoring code so anyone can re-run them.

I wrote *OpenClaw 深度解析：从架构原理到 Agent 工程实践* (Tsinghua University Press). My [engineering notes](https://github.com/wangguode/ai-agent-voice) include runnable examples in Java and Python.

## Featured projects

| Project | What it does | Try it | Code |
| :-- | :-- | :-- | :-- |
| **[LaunchPulse](https://pulse.statementflow.win/dashboard?sample=1)** | Track a launch from a tagged URL to a channel report; directory submissions, AEO checks and edge attribution on Cloudflare. | [Dashboard sandbox](https://pulse.statementflow.win/dashboard?sample=1) · [Link builder](https://pulse.statementflow.win/tools/channel-links) | [launchpulse](https://github.com/wangguode/launchpulse) |
| **[TERRA](https://terra.statementflow.win/)** | Replay four recorded robot tasks and compare two fixed motion-prediction rules at 1 to 30 frames, with scoring code and CSV export. | [Open evaluation](https://terra.statementflow.win/) · [Method](https://terra.statementflow.win/#method) | [terra-world-travel](https://github.com/wangguode/terra-world-travel) |
| **[StatementFlow AI](https://statementflow.win/#workbench)** | Parse PDF bank statements, compare calculated and reported closing balances, and export Excel or QuickBooks / Xero CSV. | [Workbench](https://statementflow.win/#workbench) · [QBO converter](https://statementflow.win/tools/ofx-qbo-to-csv) | [statementflow-ai](https://github.com/wangguode/statementflow-ai) |
| **[HardCall](https://hardcall.statementflow.win/)** | Hear the same caller interruption with and without queued-speech clearing on an 8 kHz RTP path. | [Listen to both clips](https://hardcall.statementflow.win/#enterprise-b2b) | [FreeSWITCH / RTP lab](https://github.com/wangguode/ai-agent-voice/tree/main/01-voice-agent-rtp-bargein) |
| **[llm-prod-bench](https://github.com/wangguode/llm-prod-bench)** | Deterministic, code-asserted probes for LLM APIs and gateways, with the probe scripts and raw results committed. | [Reports on DEV.to](https://dev.to/wangguode) | [llm-prod-bench](https://github.com/wangguode/llm-prod-bench) |

### LaunchPulse

<a href="https://pulse.statementflow.win/dashboard?sample=1"><img src="./assets/launchpulse-dashboard.webp" alt="LaunchPulse Growth Overview: directory waves, revenue trend and priority queue in the sandbox" width="100%"></a>

Follow directory submissions, backlinks and orders in the AcmeFlow sandbox. All figures are illustrative.

### StatementFlow AI

<a href="https://statementflow.win/#workbench"><img src="./assets/statementflow-workbench.png" alt="StatementFlow: a sample statement with a $20 discrepancy" width="100%"></a>

Drop an $800 deposit and an $800 payment. The closing balance still matches. A [row check](./cases/statement.md) catches both.

### TERRA · robot motion prediction

**Does the best predictor change with the time horizon?** I compared two fixed rules on four PBench-Real recordings as a starting point for vision-language-action (VLA) research. No VLA model ran in this test.

<table>
<tr>
<td width="50%"><a href="https://terra.statementflow.win/"><img src="./assets/terra-089.jpg" alt="TERRA: recorded block sorting beside gripper prediction errors"></a></td>
<td width="50%"><strong>Block sorting · Mean endpoint error</strong><p><strong>1 frame</strong> · Holding still wins by about 1.69 mm.</p><p><strong>0.5 s</strong> · Following the commands wins by about 24.04 mm.</p><a href="https://terra.statementflow.win/#method">How I measured it</a></td>
</tr>
</table>

[Replay the experiment](https://terra.statementflow.win/) · [Scoring code](https://github.com/wangguode/terra-world-travel/tree/main/public/experiments/089) · [Team evaluation](https://terra.statementflow.win/#teams)

<details><summary>Method and earlier experiments</summary>

Over 1,707 frames, I measured the distance between the predicted and observed gripper positions. On the block-sorting recording, the mean endpoint error for holding still vs following commands was 2.57 vs 4.26 mm at one frame, and 36.16 vs 12.12 mm at half a second. The 550 half-second windows in the block-sorting example overlap. They are not 550 independent trials.

[Spatial memory](https://terra.statementflow.win/research/rollouts#sampling) · [DreamerV3 vs PPO](https://terra.statementflow.win/research/dreamer) · [Matterhorn flight](https://terra.statementflow.win/?flight=matterhorn)

</details>

### HardCall · voice interruption

A caller interrupts the greeting to ask about tow truck **4819**. Can you hear all four digits? I use this example to show why an 8 kHz RTP gateway needs to clear queued speech when the caller takes the floor.

[![HardCall: the same interruption with 920 ms of overlap and a 52 ms cutoff](./assets/voice.png)](https://hardcall.statementflow.win/#enterprise-b2b)

The timings are settings for prerecorded examples, not production latency measurements. Implementation available for scoped commercial evaluation.

<details><summary>Private product previews · zhishu and Traceleaf RAG</summary>

Try the examples in your browser. The two chats use fixed rules and fictional data, not a live model. The product code is private.

- **[zhishu](https://traceleaf-lab.pages.dev/chat/zhishu/) · Agent harness.** At second 100, why must a request from second 105 be excluded? [Test the time-window rule](https://traceleaf-lab.pages.dev/work/zhishu/).
- **[Traceleaf RAG](https://traceleaf-lab.pages.dev/chat/rag/) · Document Q&amp;A.** Compare cancellations at 17:59 and 18:00, then open the cited hotel policy. [Trace a ¥1,560 claim to the original table · 70 s](https://traceleaf-lab.pages.dev/work/).

Do not upload customer files or credentials to the previews.

</details>

## What I work on

- **AI / RAG:** document Q&amp;A with source citations, hybrid retrieval and evaluation harnesses.
- **Voice AI:** 8 kHz RTP and FreeSWITCH gateways, full-duplex barge-in, streaming ASR / TTS pipelines.
- **ERP and SQL validation:** row-level checks against a reference, join fan-out tests, schema-strict extraction.
- **Financial document processing:** statement parsing, balance reconciliation, QuickBooks / Xero exports.

## Tech stack

Based on what is in my public repositories.

| Area | Tools |
| :-- | :-- |
| Languages | Java 17, Python, TypeScript, JavaScript |
| Back end | Spring Boot 3, Node.js, Cloudflare Workers, Cloudflare D1, SQLite |
| Front end | Next.js 16, React 19, Tailwind CSS 4, Vite |
| AI / voice | RAG (BM25 + dense retrieval), OpenAI-compatible APIs, FreeSWITCH, RTP / WebSocket |
| Documents | pdf.js, OCR, OFX / QBO, XLSX and CSV exports |

## Writing

- [How I built a verification loop for coding agents](https://dev.to/wangguode/self-healing-coding-agents-how-to-build-a-production-grade-harness-loop-with-mcp-48i9)
- [Why we moved bank statement parsing into the browser](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)
- [Production AI benchmark series](https://dev.to/wangguode) · [llm-prod-bench](https://github.com/wangguode/llm-prod-bench)
- [Selected articles in Chinese · 知乎](./README.zh-CN.md#技术写作)

## Contact

[Email me](mailto:hello@statementflow.win) about robot evaluation, voice or document workflows. A fictional input and the expected result are enough. Please keep customer files and credentials private.

<img src="./assets/wechat-qr.png" width="132" alt="WeChat QR code">

**WeChat** · Please mention GitHub and what you’re working on.
