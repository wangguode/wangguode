<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · AI Systems Engineering · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[English](./README.md) · [世界模型](https://terra.statementflow.win/research) · [对账实验](./cases/statement.md) · [知乎](https://www.zhihu.com/people/wang-guo-ha-53) · [邮件](mailto:hello@statementflow.win)

我研究世界模型如何记住空间，也做能让人逐行核对结果的数据工具。最近在追两个问题：地图变了，模型该信哪次观测？账单少了两行，为什么余额还对得上？

著有《OpenClaw 深度解析：从架构原理到 Agent 工程实践》（清华大学出版社）。

## TERRA-OASIS：世界模型如何记住空间？

绕着马特洪峰飞一圈，山脊一度被山体挡住。**等你飞回来，它还在原来的位置吗？** 地形引擎可以按坐标重新读取高程数据。换成逐帧生成画面的世界模型，它需要记住什么，才能让你看到同一座山？

我在 [TERRA-OASIS](https://terra.statementflow.win) 里用卫星影像和高程数据搭建了一个可以自由飞行的三维地球。围绕这个问题，我还整理了一张[世界模型文献图谱](https://terra.statementflow.win/research)，可以沿着视频预测、三维重建和规划这几条线索读下去。

**模型什么时候该忘掉旧路线？** 在 [TERRA 085](https://terra.statementflow.win/research/rollouts) 中，我让 64 个合成环境各有两条路线改道。在标签有噪声、改道后重新探索的条件下，优先采纳近期证据，让 16 步全部预测正确的路径占比从 **52.25% 提升到 77.73%**。如果改道后没有新观测，这个优势就消失了。

[查看项目源码](https://github.com/wangguode/terra-world-travel)

## 独立工具：StatementFlow AI

### 余额没错，流水却少了两笔

我在一份模拟账单里去掉了两笔交易：一笔 800 美元的收入，一笔等额支出。期末余额仍然分毫不差，收入却少算了 **800 美元**。拿原始记录逐行核对，才发现第 3、4 行都漏了。

[![独立测试：余额校验通过，逐行检查提示核对第 3、4 行](./assets/ledger.png)](./cases/statement.md)

[复现实验](./cases/statement.md) · [在线使用](https://statementflow.win) · [项目源码](https://github.com/wangguode/statementflow-ai)

## 工程工具与实验

- **[知枢 · 编码实验](https://github.com/wangguode/zhishu-agent/blob/main/labs/08_self_verification_loop/verify_loop.py)**：用一个可运行的反例，检查限流器是否把未来的请求也计入当前窗口。
- **[LaunchPulse](https://github.com/wangguode/launchpulse)**：跟踪软件项目的分发渠道和外链状态。[在线工作台](https://pulse.statementflow.win)

## 技术写作

我在[知乎 @王果ai](https://www.zhihu.com/people/wang-guo-ha-53) 记录智能体工程实践。

- [Graph Engineering 刷屏了，但先问一个问题：你的 Agent Loop 收敛过吗？](https://zhuanlan.zhihu.com/p/2064476217709949350)
- [从“能聊”到“能干”：Function Calling、MCP 与 Anthropic Skills](https://zhuanlan.zhihu.com/p/78345307884)
- [Harness Engineering 和 Loop Engineering](https://zhuanlan.zhihu.com/p/2051682264325546663)

## 微信交流

欢迎聊世界模型、数据核验和开发工具。加微信请备注 **GitHub + 称呼或方向**，也可以发邮件到 [hello@statementflow.win](mailto:hello@statementflow.win)。如果想讨论文件转换或 API 对接，请用虚构数据说明输入和期望输出，不要发送真实账单或密钥。

<img src="./assets/wechat-qr.png" width="160" alt="王果微信二维码">
