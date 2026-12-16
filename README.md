<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · AI Systems Engineering · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[简体中文](./README.zh-CN.md) · [World models](https://terra.statementflow.win/research) · [Reconciliation test](./cases/statement.md) · [Email](mailto:hello@statementflow.win)

I study spatial memory in world models and build tools for checking financial data. Two questions have my attention: when a map changes, which observation should a model trust? And how can a statement lose two rows and still balance?

Author of *OpenClaw 深度解析：从架构原理到 Agent 工程实践* (Tsinghua University Press).

**Try on Cloudflare** · [Atari benchmark](https://terra.statementflow.win/research/dreamer) · [Check a statement](https://statementflow.win/tools/ofx-qbo-to-csv) · [Fly the Alps](https://terra.statementflow.win/?flight=matterhorn) · [Channel report](https://pulse.statementflow.win/report?id=demo-acmeflow) · [Coding lab](https://traceleaf-lab.pages.dev/work/zhishu/)

## TERRA-OASIS · Spatial memory

[Choose a flight](https://terra.statementflow.win/) from the Matterhorn, Manhattan, Mount Fuji, Hong Kong or Zhangjiajie.

[Fly around the Matterhorn](https://terra.statementflow.win/?flight=matterhorn) until a ridge disappears behind the peak. When you turn back, what puts the ridge in the right place? This viewer uses satellite imagery and elevation data. A generative model has a different problem: what must it remember?

[![TERRA terrain viewer above the Matterhorn, with flight controls and elevation](./assets/terra-matterhorn.jpg)](https://terra.statementflow.win/?flight=matterhorn)

**Does DreamerV3 always lead?** [Compare it with PPO](https://terra.statementflow.win/research/dreamer) on Alien, then switch to Freeway. Move the slider to see how many runs contributed to each interval. I used the authors’ published Atari 100k scores and binning code, not new training runs. [Rebuild the curves](https://github.com/wangguode/terra-world-travel/blob/main/scripts/dreamer.py)

[![DreamerV3 and PPO on Alien, with seed counts](./assets/terra-dreamer.png)](https://terra.statementflow.win/research/dreamer)

**When should a model forget an old route?** In [Experiment 085](https://terra.statementflow.win/research/rollouts), I changed two routes in each of 64 synthetic worlds. With noisy labels and fresh observations, prioritizing recent evidence over pooled votes raised the share of fully correct 16-step paths from **52.25% to 77.73%**. Without new observations, it scored 0.15 percentage points lower than pooled votes.

[![Experiment 085: 1,592 of 2,048 paths correct with recent evidence first, versus 1,070 with pooled votes](./assets/terra-085.png)](https://terra.statementflow.win/research/rollouts)

In [Experiment 086](https://terra.statementflow.win/research/rollouts#sampling), I kept fewer observations after the detour. With 128 new observations, recent evidence had a **25.49 percentage point** advantage. With eight, the gap shrank to **0.34 points**.

[Compare four conditions](https://terra.statementflow.win/research/rollouts) · [World model papers](https://terra.statementflow.win/research) · [TERRA on GitHub](https://github.com/wangguode/terra-world-travel)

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

## Zhishu · Can an agent verify its own fix?

It’s second 100. Why did the rate limiter count a request from second 105? [Drag the request along the timeline](https://traceleaf-lab.pages.dev/work/zhishu/) and compare the first patch with the final rule. [Run the Python test](https://github.com/wangguode/zhishu-agent/blob/main/labs/08_self_verification_loop/verify_loop.py).

[![Zhishu Lab 08: the first patch passes two tests but counts a future request](./assets/zhishu-08.png)](https://traceleaf-lab.pages.dev/work/zhishu/)

## Writing and contact

- [How I built a verification loop for coding agents](https://dev.to/wangguode/self-healing-coding-agents-how-to-build-a-production-grade-harness-loop-with-mcp-48i9)
- [Why we moved bank statement parsing into the browser](https://dev.to/wangguode/zero-upload-bank-statement-parsing-why-we-moved-pdf-extraction-100-client-side-1lhp)
- [Selected articles in Chinese · 知乎](./README.zh-CN.md#技术写作)

[Email me](mailto:hello@statementflow.win) or find me on **WeChat**. Please mention GitHub and what you’re working on. For file conversions or API integrations, please use fictional input and expected output, not real statements or credentials.

<img src="./assets/wechat-qr.png" width="160" alt="Wang Guo’s WeChat QR code">
