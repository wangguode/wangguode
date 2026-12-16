<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · AI Systems Engineering · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[English](./README.md) · [世界模型](https://terra.statementflow.win/) · [对账实验](./cases/statement.md) · [知乎](https://www.zhihu.com/people/wang-guo-ha-53) · [邮件](mailto:hello@statementflow.win)

我研究机器人运动预测，也做金融数据核对工具。我喜欢从原始记录出发，找出夹爪从哪一帧开始偏离预测，或是哪笔流水让账单对不上。

著有《OpenClaw 深度解析：从架构原理到 Agent 工程实践》（清华大学出版社）。

**Cloudflare 在线体验** · [真机回放](https://terra.statementflow.win/) · [账单核对](https://statementflow.win/tools/ofx-qbo-to-csv) · [渠道报表](https://pulse.statementflow.win/report?id=demo-acmeflow) · [zhishu](https://traceleaf-lab.pages.dev/chat/zhishu/) · [Traceleaf](https://traceleaf-lab.pages.dev/chat/rag/)

## TERRA-OASIS：面向 VLA 研究的真机运动预测

**半秒后，夹爪会在哪里？** 打开四段 PBench-Real 真机录像，把预测步长从 1 帧切到 15 帧，对比「保持不动」和「跟随指令」，再跳到误差最大的那一帧。录像来自真机，两种预测都使用固定规则，没有在线运行 VLA 模型。

[![TERRA 真机积木分拣、夹爪坐标和预测误差曲线](./assets/terra-089.jpg)](https://terra.statementflow.win/)

[回放并导出 CSV](https://terra.statementflow.win/) · [计分代码](https://github.com/wangguode/terra-world-travel/tree/main/public/experiments/089) · [团队评估](https://terra.statementflow.win/#teams)

<details><summary>早期研究与三维地球</summary>

[空间记忆](https://terra.statementflow.win/research/rollouts#sampling) · [DreamerV3 与 PPO](https://terra.statementflow.win/research/dreamer) · [马特洪峰飞行](https://terra.statementflow.win/?flight=matterhorn)

</details>

## StatementFlow AI：导出前，先核对每一笔流水

**余额没错，流水却少了两笔。** 我在[四笔流水的独立实验](./cases/statement.md)中删掉了一笔 800 美元的收入和一笔等额支出。期末余额分毫不差，收入却少算了 800 美元。

打开[账单工作台](https://statementflow.win/#workbench)，点击 **Open sample** 查看全部八笔示例流水。下图是另一份合成账单：期末余额比复算结果少 20 美元。导出 Excel 后，可以在 Transactions 表里逐笔核对，在 Reconciliation 表里检查余额差额。

[![StatementFlow 账单工作台：合成账单的期末余额比复算结果少 20 美元](./assets/statementflow-workbench.png)](https://statementflow.win/#workbench)

[转换 OFX、QFX 或 QBO 文件](https://statementflow.win/tools/ofx-qbo-to-csv)时，点击 **Try a sample**，可以用另一份五笔示例核对日期、收支和总额，再导出 QuickBooks、Xero 或标准 CSV。文件无需上传。

[![StatementFlow 在线工具：Example.qbo 中的五笔示例交易已完成核对，可选择三种 CSV 格式](./assets/statementflow-check.png)](https://statementflow.win/tools/ofx-qbo-to-csv)

**03/04 是哪一天？** [在 CSV 导入工具中核对日期](https://statementflow.win/tools/quickbooks-csv-fixer)。无法确定月、日顺序时，先查原账单再选；两笔同日同额的付款默认都保留。

[复现漏行实验](./cases/statement.md) · [StatementFlow 仓库](https://github.com/wangguode/statementflow-ai)

## LaunchPulse：哪些渠道带来了转化？

用 StatementFlow 做落地页，[生成一条带渠道标记的链接](https://pulse.statementflow.win/tools/channel-links)。打开[近 30 天示例报表](https://pulse.statementflow.win/report?id=demo-acmeflow)，切换查看点击、转化和收入趋势。图中为模拟数据，不代表实际营收。

[![LaunchPulse 示例报表：模拟数据的每日趋势和渠道点击分布](./assets/launchpulse-report.png)](https://pulse.statementflow.win/report?id=demo-acmeflow)

[LaunchPulse 仓库](https://github.com/wangguode/launchpulse)

## zhishu

[试试 10 秒滑动窗口](https://traceleaf-lab.pages.dev/chat/zhishu/)。把时钟从 100 秒拨到 105 秒，看看哪条请求刚好过期，哪条刚进入窗口。[Java 工作台与 Python 实验](https://github.com/wangguode/zhishu-agent) · [验证修复](https://traceleaf-lab.pages.dev/work/zhishu/)

[![zhishu 桌面对话：为什么第 105 秒的请求不算在当前窗口内？](./assets/zhishu-chat-089.png)](https://traceleaf-lab.pages.dev/chat/zhishu/)

## Traceleaf · RAG

[试问酒店取消政策](https://traceleaf-lab.pages.dev/chat/rag/)。比较 17:59 和 18:00 取消有什么不同，点引用核对原文。[文档问答仓库](https://github.com/wangguode/document-intelligence-showcase)

[![Traceleaf 知识库问答：酒店取消时限和第 1 页的引用来源](./assets/rag-chat.png)](https://traceleaf-lab.pages.dev/chat/rag/)

两张聊天截图来自桌面客户端，使用虚构案例。在线预览按本地规则交互，不调用模型。

## 技术写作

我在[知乎 @王果ai](https://www.zhihu.com/people/wang-guo-ha-53) 记录智能体工程实践。

- [Graph Engineering 刷屏了，但先问一个问题：你的 Agent Loop 收敛过吗？](https://zhuanlan.zhihu.com/p/2064476217709949350)
- [从“能聊”到“能干”：Function Calling、MCP 与 Anthropic Skills](https://zhuanlan.zhihu.com/p/78345307884)
- [Harness Engineering 和 Loop Engineering](https://zhuanlan.zhihu.com/p/2051682264325546663)

## 微信交流

欢迎聊世界模型、数据核验和开发工具。加微信请备注 **GitHub + 称呼或方向**，也可以发邮件到 [hello@statementflow.win](mailto:hello@statementflow.win)。如果想讨论文件转换或 API 对接，请用虚构数据说明输入和期望输出，不要发送真实账单或密钥。

<img src="./assets/wechat-qr.png" width="160" alt="王果微信二维码">
