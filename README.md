<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · AI Systems Engineering · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[简体中文](./README.zh-CN.md) · [World models](https://terra.statementflow.win/research) · [Reconciliation test](./cases/statement.md) · [Email](mailto:hello@statementflow.win)

I study spatial memory in world models and build tools for checking financial data. Two questions have my attention: when a map changes, which observation should a model trust? And how can a statement lose two rows and still balance?

Author of *OpenClaw 深度解析：从架构原理到 Agent 工程实践* (Tsinghua University Press).

## TERRA-OASIS · World models and spatial memory

Fly around the Matterhorn, lose sight of a ridge, then turn back. **Does the ridge reappear where you left it?** A terrain renderer can look up the same coordinates again. What does a generative world model need to remember to do the same?

I built [a 3D Earth explorer](https://terra.statementflow.win) with satellite imagery and elevation data. Alongside it, I keep an [interactive map of world model papers](https://terra.statementflow.win/research) on video prediction, 3D reconstruction and planning.

**When should a model forget an old route?** In [TERRA 085](https://terra.statementflow.win/research/rollouts), I changed two routes in each of 64 synthetic worlds. With noisy labels and fresh observations, prioritizing recent evidence raised the share of fully correct 16-step paths from **52.25% to 77.73%**. Without new observations, the advantage disappeared.

[Explore the source code](https://github.com/wangguode/terra-world-travel)

## Independent tool · StatementFlow AI

### When a correct balance hides missing rows

I removed two entries from a four-row test statement: a deposit and a withdrawal of USD 800 each. The closing balance still matched, but reported deposits were **USD 800 short**. A separate row-by-row check flagged lines 3 and 4.

[![Synthetic reconciliation test: the balance passes, but two source rows are missing](./assets/ledger.png)](./cases/statement.md)

[Reproduce the test](./cases/statement.md) · [Try StatementFlow](https://statementflow.win) · [Source code](https://github.com/wangguode/statementflow-ai)

## Engineering tools and experiments

- **[Zhishu · Coding lab](https://github.com/wangguode/zhishu-agent/blob/main/labs/08_self_verification_loop/verify_loop.py)** — A runnable counterexample catches a rate limiter that counts requests from the future.
- **[LaunchPulse](https://github.com/wangguode/launchpulse)** — Tools I use to check how people find software projects. [Open the dashboard](https://pulse.statementflow.win).

## Writing and contact

- [How I built a verification loop for coding agents](https://dev.to/wangguode/self-healing-coding-agents-how-to-build-a-production-grade-harness-loop-with-mcp-48i9)
- [Why we moved bank statement parsing into the browser](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)
- [Selected articles in Chinese · 知乎](./README.zh-CN.md#技术写作)

[Email me](mailto:hello@statementflow.win) or find me on **WeChat**. Please mention GitHub and what you’re working on. For file conversions or API integrations, please use fictional input and expected output, not real statements or credentials.

<img src="./assets/wechat-qr.png" width="160" alt="Wang Guo’s WeChat QR code">
