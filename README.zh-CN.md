<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · AI Systems Engineering · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[English](./README.md) · [世界模型](https://terra.statementflow.win/research) · [对账实验](./cases/statement.md) · [知乎](https://www.zhihu.com/people/wang-guo-ha-53) · [邮件](mailto:hello@statementflow.win)

我研究世界模型如何记住空间，也做能让人逐行核对结果的数据工具。最近在追两个问题：地图变了，模型该信哪次观测？账单少了两行，为什么余额还对得上？

著有《OpenClaw 深度解析：从架构原理到 Agent 工程实践》（清华大学出版社）。

**Cloudflare 在线体验** · [公开基准](https://terra.statementflow.win/research/dreamer) · [账单核对](https://statementflow.win/tools/ofx-qbo-to-csv) · [飞越阿尔卑斯山](https://terra.statementflow.win/?flight=matterhorn) · [渠道报表](https://pulse.statementflow.win/report?id=demo-acmeflow) · [编码实验](https://traceleaf-lab.pages.dev/work/zhishu/)

## TERRA-OASIS：世界模型如何记住空间？

[从五个地点中选一处](https://terra.statementflow.win/)，或直接[绕马特洪峰飞一圈](https://terra.statementflow.win/?flight=matterhorn)，让山脊暂时消失在山峰背后。转回来时，它为什么还在原来的位置？这里的三维地球可以按坐标读取卫星影像和高程数据。换成逐帧生成画面的世界模型，它得记住什么？

[![TERRA 马特洪峰上空的卫星影像、地形与飞行仪表](./assets/terra-matterhorn.jpg)](https://terra.statementflow.win/?flight=matterhorn)

**世界模型在每款游戏里都占优吗？** [对比 DreamerV3 与 PPO](https://terra.statementflow.win/research/dreamer)，先看 Alien，再换到 Freeway。滑动时间轴，查看每个区间有几次运行留下了记录。这里用的是作者发布的 Atari 100k 成绩和分箱代码，不是我重新训练的结果。[复算脚本](https://github.com/wangguode/terra-world-travel/blob/main/scripts/dreamer.py)

[![DreamerV3 和 PPO 在 Alien 中的得分与覆盖情况](./assets/terra-dreamer.png)](https://terra.statementflow.win/research/dreamer)

**模型什么时候该忘掉旧路线？** 在[实验 085](https://terra.statementflow.win/research/rollouts) 中，我让 64 个合成环境各有两条路线改道。标签带有噪声时，如果改道后重新探索，优先采纳近期证据比汇总所有观测投票更有效：16 步全对的路径占比从 **52.25% 提升到 77.73%**。如果没有新观测，反而低了 0.15 个百分点。

[![实验 085：2,048 条路径中，近期证据优先预测全对 1,592 条，汇总投票全对 1,070 条](./assets/terra-085.png)](https://terra.statementflow.win/research/rollouts)

[实验 086](https://terra.statementflow.win/research/rollouts#sampling) 进一步减少了改道后的观测。新观测从 128 条减到 8 条时，近期优先的优势从 **25.49 个百分点缩小到 0.34 个百分点**。

[对比四组实验条件](https://terra.statementflow.win/research/rollouts) · [世界模型文献图谱](https://terra.statementflow.win/research) · [TERRA 仓库](https://github.com/wangguode/terra-world-travel)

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

## 知述：智能体能验证自己的修复吗？

现在是第 100 秒，限流器为什么把第 105 秒的请求也算了进去？[拖动时间轴上的请求](https://traceleaf-lab.pages.dev/work/zhishu/)，对比第一次修复和最终规则，也可以[在本地运行 Python 测试](https://github.com/wangguode/zhishu-agent/blob/main/labs/08_self_verification_loop/verify_loop.py)。

[![知述实验 08：第一次修复通过两项测试，但仍然误计未来的请求](./assets/zhishu-08.png)](https://traceleaf-lab.pages.dev/work/zhishu/)

## 技术写作

我在[知乎 @王果ai](https://www.zhihu.com/people/wang-guo-ha-53) 记录智能体工程实践。

- [Graph Engineering 刷屏了，但先问一个问题：你的 Agent Loop 收敛过吗？](https://zhuanlan.zhihu.com/p/2064476217709949350)
- [从“能聊”到“能干”：Function Calling、MCP 与 Anthropic Skills](https://zhuanlan.zhihu.com/p/78345307884)
- [Harness Engineering 和 Loop Engineering](https://zhuanlan.zhihu.com/p/2051682264325546663)

## 微信交流

欢迎聊世界模型、数据核验和开发工具。加微信请备注 **GitHub + 称呼或方向**，也可以发邮件到 [hello@statementflow.win](mailto:hello@statementflow.win)。如果想讨论文件转换或 API 对接，请用虚构数据说明输入和期望输出，不要发送真实账单或密钥。

<img src="./assets/wechat-qr.png" width="160" alt="王果微信二维码">
