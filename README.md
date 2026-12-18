<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · AI Systems Engineering · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[简体中文](./README.zh-CN.md) · [Research](#terra-oasis--robot-motion-prediction) · [Voice & agents](#voiceagent--hardcall) · [Products](#products) · [Writing](#writing) · [Email](mailto:hello@statementflow.win)

I’m **Wang Guo**. I study how world models predict what happens after a robot acts. I also build real-time voice systems and tools for checking the work of AI agents.

I wrote *OpenClaw 深度解析：从架构原理到 Agent 工程实践* (Tsinghua University Press). My [engineering notes](https://github.com/wangguode/ai-agent-voice) include runnable examples in Java and Python.

## TERRA-OASIS · Robot motion prediction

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

## VoiceAgent · HardCall

A caller interrupts the greeting to ask about tow truck **4819**. Can you hear all four digits? I use this example to show why an 8 kHz RTP gateway needs to clear queued speech when the caller takes the floor.

[![HardCall: the same interruption with 920 ms of overlap and a 52 ms cutoff](./assets/voice.png)](https://hardcall.statementflow.win/#enterprise-b2b)

[Listen to both clips](https://hardcall.statementflow.win/#enterprise-b2b) · [FreeSWITCH / RTP lab](https://github.com/wangguode/ai-agent-voice/tree/main/01-voice-agent-rtp-bargein) · Implementation available for scoped commercial evaluation

The timings are settings for prerecorded examples, not production latency measurements.

## Private product previews · zhishu, Traceleaf RAG & HardCall

These three systems are **commercial product previews**, not open-source code drops. The browser experiences are available for evaluation; implementation repositories are private and shared only for scoped delivery, security review, or partnership work.

<table>
<tr>
<td width="50%"><strong><a href="https://traceleaf-lab.pages.dev/chat/zhishu/">zhishu</a> · Agent harness</strong><p>Personal-agent interaction, tool execution and verification in a fictional workspace.</p><strong><a href="https://traceleaf-lab.pages.dev/chat/rag/">Traceleaf RAG</a> · Document intelligence</strong><p>Upload, retrieve and inspect cited answers against a fictional document set.</p><strong><a href="https://hardcall.statementflow.win/">HardCall</a> · Voice interruption</strong><p>Listen to a browser-based barge-in experiment for real-time voice systems.</p></td>
<td width="50%"><a href="https://traceleaf-lab.pages.dev/chat/zhishu/"><img src="./assets/zhishu-chat-089.png" alt="zhishu and Traceleaf product preview: a cited agent answer"></a></td>
</tr>
</table>

[Open zhishu preview](https://traceleaf-lab.pages.dev/chat/zhishu/) · [Open Traceleaf RAG preview](https://traceleaf-lab.pages.dev/chat/rag/) · [Open HardCall preview](https://hardcall.statementflow.win/)

For commercial evaluation, contact me with a fictional input and expected outcome. Do not upload customer files or credentials to the previews.
## Products

<table>
<tr>
<td width="50%" valign="top"><strong><a href="https://statementflow.win/#workbench">StatementFlow AI</a></strong><p>Reconcile bank statements.</p><a href="https://statementflow.win/#workbench"><img src="./assets/statementflow-workbench.png" alt="StatementFlow: a sample statement with a $20 discrepancy"></a><p>Drop an $800 deposit and an $800 payment. The balance still matches. A <a href="./cases/statement.md">row check</a> catches both.</p><a href="https://statementflow.win/tools/ofx-qbo-to-csv">Convert QBO</a> · <a href="https://statementflow.win/tools/quickbooks-csv-fixer">Check CSV</a> · <a href="https://github.com/wangguode/statementflow-ai">GitHub</a></td>
<td width="50%" valign="top"><strong><a href="https://pulse.statementflow.win/dashboard?sample=1">LaunchPulse</a></strong><p>Track a launch from listing to sale.</p><a href="https://pulse.statementflow.win/dashboard?sample=1"><img src="./assets/launchpulse-dashboard.webp" alt="LaunchPulse Growth Overview: directory waves, revenue trend and priority queue in the sandbox"></a><p>Follow directory submissions, backlinks and orders in the AcmeFlow sandbox. All figures are illustrative.</p><a href="https://pulse.statementflow.win/dashboard?sample=1">Dashboard</a> · <a href="https://pulse.statementflow.win/tools/channel-links">Link builder</a> · <a href="https://github.com/wangguode/launchpulse">GitHub</a></td>
</tr>
</table>

## Writing

- [How I built a verification loop for coding agents](https://dev.to/wangguode/self-healing-coding-agents-how-to-build-a-production-grade-harness-loop-with-mcp-48i9)
- [Why we moved bank statement parsing into the browser](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)
- [Selected articles in Chinese · 知乎](./README.zh-CN.md#技术写作)

## Contact

[Email me](mailto:hello@statementflow.win) about robot evaluation, voice or document workflows. A fictional input and the expected result are enough. Please keep customer files and credentials private.

<img src="./assets/wechat-qr.png" width="132" alt="Wang Guo’s WeChat QR code">

**WeChat** · Please mention GitHub and what you’re working on.
