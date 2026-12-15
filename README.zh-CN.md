<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · Voice &amp; AI Agent Architect · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[English](./README.md) · [文献图谱](https://terra.statementflow.win/research) · [知枢](https://github.com/wangguode/zhishu-agent) · [语音实验](https://github.com/wangguode/ai-agent-voice) · [知乎](https://www.zhihu.com/people/wang-guo-ha-53)

## 关于我

- **前沿探索**：研究世界模型（World Models）与空间智能，关注模型如何记住三维环境、预测智能体行动后的场景变化。
- **工程方向**：全双工实时语音网关（8 kHz RTP / FreeSWITCH）、编码智能体的 Harness 架构、确定性金融对账引擎。
- **技术专著**：著有《OpenClaw 深度解析：从架构原理到 Agent 工程实践》（清华大学出版社）。

**在做智能客服？** 可以先[查一笔 1,560 元的报销依据](https://traceleaf-lab.pages.dev/work/)，或[听听来电人插话时，机器人什么时候停下来](https://hardcall.statementflow.win)。想做小范围验证，欢迎[发邮件](mailto:hello@statementflow.win?subject=Support%20pilot%20%7C%20GitHub-CN)描述一个答错的例子和预期结果，请用虚构数据。

## TERRA-OASIS：世界模型如何记住空间？

绕着马特洪峰飞一圈，山脊一度被山体挡住。**等你飞回来，它还在原来的位置吗？** 地形引擎可以按坐标重新读取高程数据。换成逐帧生成画面的世界模型，它需要记住什么，才能让你看到同一座山？

我在 [TERRA-OASIS](https://terra.statementflow.win) 里用卫星影像和高程数据搭建了一个可以自由飞行的三维地球。围绕这个问题，我还整理了一张[世界模型文献图谱](https://terra.statementflow.win/research)，可以沿着视频预测、三维重建和规划这几条线索读下去。

**模型什么时候该忘掉旧路线？** 在 [TERRA 085](https://terra.statementflow.win/research/rollouts) 中，我让 64 个合成环境各有两条路线改道。在标签有噪声、改道后重新探索的条件下，优先采纳近期证据，让 16 步全部预测正确的路径占比从 **52.25% 提升到 77.73%**。如果改道后没有新观测，这个优势就消失了。

[查看项目源码](https://github.com/wangguode/terra-world-travel)

## 智能客服：文档问答与实时语音

### Traceleaf：点开引用，核对原文

经理去上海出差，住两晚，算三天餐补，最多能报多少？按演示里的差旅制度，答案是 **1,560 元**。点开引用，找到第 2.2 节的经理一行：住宿每晚 600 元，餐补每天 120 元。

<a href="https://github.com/wangguode/document-intelligence-showcase/blob/main/README.zh-CN.md">
  <picture>
    <source media="(max-width: 600px)" srcset="./assets/citations-mobile.png">
    <img width="100%" src="./assets/citations.png" alt="费用明细与制度第 2.2 节经理一行对照">
  </picture>
</a>

[搜索英文字幕并跳转录屏](https://traceleaf-lab.pages.dev/work/) · [在线试用文档检索与引用](https://traceleaf-lab.pages.dev/) · [看 70 秒录屏](https://github.com/wangguode/document-intelligence-showcase/blob/main/media/Walkthrough.mp4) · [解析、检索与引用](https://github.com/wangguode/document-intelligence-showcase/blob/main/architecture.md) · [复算样例](https://github.com/wangguode/document-intelligence-showcase/tree/main/examples)

### HardCall：对方插话了，机器人还会说多久？

来电人打断保险报案电话的开场白，问拖车派出去了没有。只听一遍，你能听清编号 **4819** 吗？两段预录音频里，机器人停下来的时间不同。图中的数字是演示参数，不是线上延迟实测值。

[![两组通话波形对比，左边能看到双方声音重叠，右边很快停止播放](./assets/voice.png)](https://hardcall.statementflow.win)

[听两段通话](https://hardcall.statementflow.win) · [浏览器端源码](https://github.com/wangguode/hardcall) · [RTP 实验](https://github.com/wangguode/ai-agent-voice/tree/main/01-voice-agent-rtp-bargein)

## 独立工具：StatementFlow AI

### 余额没错，流水却少了两笔

我在一份模拟账单里去掉了两笔交易：一笔 800 美元的收入，一笔等额支出。期末余额仍然分毫不差，收入却少算了 **800 美元**。拿原始记录逐行核对，才发现第 3、4 行都漏了。

[![独立测试：余额校验通过，逐行检查提示核对第 3、4 行](./assets/ledger.png)](./cases/statement.md)

[复现实验](./cases/statement.md) · [在线使用](https://statementflow.win) · [项目源码](https://github.com/wangguode/statementflow-ai)

## 公开实验与工具

- **[知枢智能体](https://github.com/wangguode/zhishu-agent)**：[在浏览器里对比三版限流规则](https://traceleaf-lab.pages.dev/work/zhishu/)。[Python 实验](https://github.com/wangguode/zhishu-agent/blob/main/labs/08_self_verification_loop/verify_loop.py)演示了如何用测试发现限流器把未来的请求也算了进去。
- **[语音智能体实验室](https://github.com/wangguode/ai-agent-voice)**：研究 FreeSWITCH、RTP 音频处理和来电打断。
- **[LaunchPulse](https://github.com/wangguode/launchpulse)**：跟踪软件项目的分发渠道和外链状态。[在线工作台](https://pulse.statementflow.win)

## 技术写作

我在[知乎 @王果ai](https://www.zhihu.com/people/wang-guo-ha-53) 写语音系统和智能体工程，下面是几篇代表作。

- [Graph Engineering 刷屏了，但先问一个问题：你的 Agent Loop 收敛过吗？](https://zhuanlan.zhihu.com/p/2064476217709949350)
- [Voice Agent 全栈架构深度解析](https://zhuanlan.zhihu.com/p/2081779542469906860)
- [从“能聊”到“能干”：Function Calling、MCP 与 Anthropic Skills](https://zhuanlan.zhihu.com/p/78345307884)
- [Harness Engineering 和 Loop Engineering](https://zhuanlan.zhihu.com/p/2051682264325546663)

## 微信交流

欢迎聊世界模型、实时语音和智能体架构。加微信请备注 **GitHub + 称呼或方向**，也可以发邮件到 [hello@statementflow.win](mailto:hello@statementflow.win)。

<img src="./assets/wechat-qr.png" width="160" alt="王果微信二维码">
