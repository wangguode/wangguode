<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · AI Systems Engineering · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[简体中文](./README.zh-CN.md) · [World models](https://terra.statementflow.win/) · [Reconciliation test](./cases/statement.md) · [Email](mailto:hello@statementflow.win)

I work on motion prediction for robotics and tools for checking financial data. Both start with a recording: a robot trajectory or a bank statement. I want to know exactly where a prediction or a total goes wrong.

Author of *OpenClaw 深度解析：从架构原理到 Agent 工程实践* (Tsinghua University Press).

**Try on Cloudflare** · [Robot replay](https://terra.statementflow.win/) · [Check a statement](https://statementflow.win/tools/ofx-qbo-to-csv) · [Channel report](https://pulse.statementflow.win/report?id=demo-acmeflow) · [zhishu](https://traceleaf-lab.pages.dev/chat/zhishu/) · [Traceleaf](https://traceleaf-lab.pages.dev/chat/rag/)

## TERRA-OASIS · Motion prediction for VLA research

**Where will the gripper be in half a second?** Replay four PBench-Real recordings. Switch from 1 to 15 frames, compare holding still with following the recorded commands, then jump to the largest error. The video is real. The two predictors are fixed baselines, not a live VLA policy.

[![TERRA · Recorded block sorting, gripper position and prediction errors](./assets/terra-089.jpg)](https://terra.statementflow.win/)

[Replay and export CSV](https://terra.statementflow.win/) · [Scoring code](https://github.com/wangguode/terra-world-travel/tree/main/public/experiments/089) · [Team evaluation](https://terra.statementflow.win/#teams)

<details><summary>Earlier research and terrain viewer</summary>

[Spatial memory](https://terra.statementflow.win/research/rollouts#sampling) · [DreamerV3 vs PPO](https://terra.statementflow.win/research/dreamer) · [Matterhorn flight](https://terra.statementflow.win/?flight=matterhorn)

</details>

## StatementFlow AI · Check the rows before exporting

**A statement can lose two rows and still balance.** In [a four-row test](./cases/statement.md), I dropped a deposit and a withdrawal of USD 800 each. The closing balance matched, but deposits were USD 800 short.

Open the [statement workspace](https://statementflow.win/#workbench) and choose **Open sample** to see all eight transactions. The separate synthetic example below shows a $20 discrepancy. Export the Excel workbook to check individual rows in *Transactions* and the balance difference in *Reconciliation*.

[![StatementFlow workspace: synthetic statement with a negative $20 difference](./assets/statementflow-workbench.png)](https://statementflow.win/#workbench)

For [OFX, QFX or QBO files](https://statementflow.win/tools/ofx-qbo-to-csv), choose **Try a sample** to check five transactions before exporting a QuickBooks, Xero or standard CSV. The file stays in your browser.

[![StatementFlow: five sample transactions checked against Example.qbo before CSV export](./assets/statementflow-check.png)](https://statementflow.win/tools/ofx-qbo-to-csv)

**Which day is 03/04?** [Check a CSV before import](https://statementflow.win/tools/quickbooks-csv-fixer). If the date is ambiguous, check the statement before choosing the order. Two identical payments on the same day stay as two rows.

[Reproduce the missing rows](./cases/statement.md) · [StatementFlow on GitHub](https://github.com/wangguode/statementflow-ai)

## LaunchPulse · Which channels lead to conversions?

[Build a tagged link](https://pulse.statementflow.win/tools/channel-links) using StatementFlow as the landing page. In the [30-day sample report](https://pulse.statementflow.win/report?id=demo-acmeflow), switch between clicks, conversions and revenue. The figures are illustrative, not customer results.

[![LaunchPulse sample report with a daily trend and clicks by channel, using simulated data](./assets/launchpulse-report.png)](https://pulse.statementflow.win/report?id=demo-acmeflow)

[LaunchPulse on GitHub](https://github.com/wangguode/launchpulse)

## zhishu

[Explore a 10-second window](https://traceleaf-lab.pages.dev/chat/zhishu/). Move the clock from 100 to 105 and see which requests count. [Java workbench and Python labs](https://github.com/wangguode/zhishu-agent) · [Test the fix](https://traceleaf-lab.pages.dev/work/zhishu/)

[![zhishu · Why is the request at second 105 outside the window?](./assets/zhishu-chat-089.png)](https://traceleaf-lab.pages.dev/chat/zhishu/)

## Traceleaf · RAG

[Ask about a hotel cancellation](https://traceleaf-lab.pages.dev/chat/rag/). Compare 17:59 with 18:00 and open the cited clause. [Document Q&A project](https://github.com/wangguode/document-intelligence-showcase)

[![Traceleaf · A hotel cancellation deadline with a citation to page 1](./assets/rag-chat.png)](https://traceleaf-lab.pages.dev/chat/rag/)

The two chat screenshots show the desktop clients with fictional examples. The public previews use local rules, not live model calls.

## Writing and contact

- [How I built a verification loop for coding agents](https://dev.to/wangguode/self-healing-coding-agents-how-to-build-a-production-grade-harness-loop-with-mcp-48i9)
- [Why we moved bank statement parsing into the browser](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)
- [Selected articles in Chinese · 知乎](./README.zh-CN.md#技术写作)

[Email me](mailto:hello@statementflow.win) or find me on **WeChat**. Please mention GitHub and what you’re working on. For file conversions or API integrations, please use fictional input and expected output, not real statements or credentials.

<img src="./assets/wechat-qr.png" width="160" alt="Wang Guo’s WeChat QR code">
