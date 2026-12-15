<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · Voice &amp; AI Agent Architect · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[简体中文](./README.zh-CN.md) · [World models](https://terra.statementflow.win/research) · [Agents](https://github.com/wangguode/zhishu-agent) · [Voice](https://github.com/wangguode/ai-agent-voice) · [Email](mailto:hello@statementflow.win)

- **Research** — I study how world models represent space and predict what changes when an agent acts.
- **Engineering** — I design full-duplex voice gateways, harnesses for coding agents and financial reconciliation engines.
- **Book** — Author of *OpenClaw 深度解析：从架构原理到 Agent 工程实践* (Tsinghua University Press).

**Working on a support assistant?** [Trace a ¥1,560 answer back to the policy](https://traceleaf-lab.pages.dev/work/) or [listen to a caller interrupt a bot](https://hardcall.statementflow.win). For a small pilot, [email me one fictional example](mailto:hello@statementflow.win?subject=Support%20pilot%20%7C%20GitHub) and what you expected instead.

## TERRA-OASIS · World models and spatial memory

Fly around the Matterhorn, lose sight of a ridge, then turn back. **Does the ridge reappear where you left it?** A terrain renderer can look up the same coordinates again. What does a generative world model need to remember to do the same?

I built [a 3D Earth explorer](https://terra.statementflow.win) with satellite imagery and elevation data. Alongside it, I keep an [interactive map of world model papers](https://terra.statementflow.win/research) on video prediction, 3D reconstruction and planning.

**When should a model forget an old route?** In [TERRA 085](https://terra.statementflow.win/research/rollouts), I changed two routes in each of 64 synthetic worlds. With noisy labels and fresh observations, prioritizing recent evidence raised the share of fully correct 16-step paths from **52.25% to 77.73%**. Without new observations, the advantage disappeared.

[Explore the source code](https://github.com/wangguode/terra-world-travel)

## Customer support · Documents and voice

### Traceleaf · Which policy row supports this answer?

A manager spends two nights in Shanghai. What’s the limit for lodging and three days of meals? The answer is **CNY 1,560** under the sample policy. The original table shows why: two nights at CNY 600 and three days at CNY 120.

<a href="https://github.com/wangguode/document-intelligence-showcase">
  <picture>
    <source media="(max-width: 600px)" srcset="./assets/citations-mobile.png">
    <img width="100%" src="./assets/citations.png" alt="The answer breakdown and the manager row in section 2.2">
  </picture>
</a>

[Search the video captions](https://traceleaf-lab.pages.dev/work/) · [Try the citation lab](https://traceleaf-lab.pages.dev/) · [Watch the 70-second demo](https://github.com/wangguode/document-intelligence-showcase/blob/main/media/Walkthrough.mp4) · [Follow the retrieval steps](https://github.com/wangguode/document-intelligence-showcase/blob/main/architecture.md) · [Check the math](https://github.com/wangguode/document-intelligence-showcase/tree/main/examples)

### HardCall · When does the voice agent stop talking?

A caller interrupts an automated greeting to ask about a tow truck. Can you hear the number **4819** on the first try? Listen to the same interruption with two different cutoff delays. These are prerecorded examples, not live latency measurements.

[![Two audio samples show the difference between overlapping voices and a fast cutoff](./assets/voice.png)](https://hardcall.statementflow.win)

[Listen to both samples](https://hardcall.statementflow.win) · [Browser source](https://github.com/wangguode/hardcall) · [RTP lab](https://github.com/wangguode/ai-agent-voice/tree/main/01-voice-agent-rtp-bargein)

## Independent tool · StatementFlow AI

### When a correct balance hides missing rows

I removed two entries from a four-row test statement: a deposit and a withdrawal of USD 800 each. The closing balance still matched, but reported deposits were **USD 800 short**. A separate row-by-row check flagged lines 3 and 4.

[![Synthetic reconciliation test: the balance passes, but two source rows are missing](./assets/ledger.png)](./cases/statement.md)

[Reproduce the test](./cases/statement.md) · [Try StatementFlow](https://statementflow.win) · [Source code](https://github.com/wangguode/statementflow-ai)

## Public experiments and tools

- **[Zhishu Agent](https://github.com/wangguode/zhishu-agent)** — [Test three proposed rules in your browser](https://traceleaf-lab.pages.dev/work/zhishu/), then [run the Python lab](https://github.com/wangguode/zhishu-agent/blob/main/labs/08_self_verification_loop/verify_loop.py) that catches a rate limiter counting future requests.
- **[Voice agent lab](https://github.com/wangguode/ai-agent-voice)** — Experiments with FreeSWITCH, RTP audio and caller interruptions.
- **[LaunchPulse](https://github.com/wangguode/launchpulse)** — Tools I use to check how people find software projects. [Open the dashboard](https://pulse.statementflow.win).

## Writing and contact

- [How I built a verification loop for coding agents](https://dev.to/wangguode/self-healing-coding-agents-how-to-build-a-production-grade-harness-loop-with-mcp-48i9)
- [Why we moved bank statement parsing into the browser](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)
- [Selected articles in Chinese · 知乎](./README.zh-CN.md#技术写作)

[Email me](mailto:hello@statementflow.win) or find me on **WeChat**. Please mention GitHub and what you’re working on.

<img src="./assets/wechat-qr.png" width="160" alt="Wang Guo’s WeChat QR code">
