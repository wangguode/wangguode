<picture>
  <source media="(max-width: 600px)" srcset="./assets/terra-mobile.jpg">
  <img width="100%" src="./assets/terra-desktop.jpg" alt="Wang Guo 王果 · AI Systems Engineering · World Models &amp; Spatial Intelligence · TERRA-OASIS">
</picture>

[English](./README.md) · [世界模型](#terra-oasis--机器人运动预测) · [语音与智能体](#voiceagent--hardcall) · [独立产品](#独立产品) · [技术写作](#技术写作) · [邮件](mailto:hello@statementflow.win)

我是**王果**。我研究世界模型，关注机器人执行一个动作后，接下来会发生什么。我也做实时语音系统，研究怎样验证智能体给出的答案和执行结果。

著有《OpenClaw 深度解析：从架构原理到 Agent 工程实践》（清华大学出版社）。在[工程笔记](https://github.com/wangguode/ai-agent-voice)里，我把语音打断和智能体运行机制拆成了可以动手跑的实验。

## TERRA-OASIS · 机器人运动预测

**把预测时间从一帧拉长到半秒，表现更好的方法会变吗？** 我在 PBench-Real 的四段真机记录上对比了两种固定规则，为视觉语言动作模型（VLA）研究建立参照。这次实验没有运行 VLA 模型。

<table>
<tr>
<td width="50%"><a href="https://terra.statementflow.win/"><img src="./assets/terra-089.jpg" alt="TERRA 真机积木分拣回放与夹爪运动预测误差"></a></td>
<td width="50%"><strong>积木分拣 · 夹爪平均终点误差</strong><p><strong>下一帧</strong> · 保持原位更准，误差少约 1.69 毫米。</p><p><strong>半秒后</strong> · 跟随指令反超，误差少约 24.04 毫米。</p><a href="https://terra.statementflow.win/#method">误差是怎么算的？</a></td>
</tr>
</table>

[真机回放与导出](https://terra.statementflow.win/) · [计分代码](https://github.com/wangguode/terra-world-travel/tree/main/public/experiments/089) · [团队评估](https://terra.statementflow.win/#teams)

<details><summary>实验方法与早期研究</summary>

四段轨迹共 1,707 帧。以积木分拣为例，保持原位与跟随指令的平均终点误差，预测下一帧时分别是 2.57 和 4.26 毫米，预测半秒后分别是 36.16 和 12.12 毫米。积木分拣的半秒预测使用 550 个相互重叠的窗口，不等于做了 550 次独立实验。

[空间记忆](https://terra.statementflow.win/research/rollouts#sampling) · [DreamerV3 与 PPO](https://terra.statementflow.win/research/dreamer) · [马特洪峰飞行](https://terra.statementflow.win/?flight=matterhorn)

</details>

## VoiceAgent · HardCall

来电人打断了开场白，问拖车派出去没有。听一遍，你能听清编号 **4819** 吗？在 8 kHz RTP 语音网关里，即使已经识别到用户插话，播放队列里剩下的语音仍可能盖住这四个数字。

[![HardCall 两组通话波形，左侧重叠 920 毫秒，右侧约 52 毫秒停止播放](./assets/voice.png)](https://hardcall.statementflow.win/#enterprise-b2b)

[听两段通话](https://hardcall.statementflow.win/#enterprise-b2b) · [FreeSWITCH / RTP 实验](https://github.com/wangguode/ai-agent-voice/tree/main/01-voice-agent-rtp-bargein) · 实现代码仅在明确的商业评估范围内提供

图中的时间是两段预录样例的演示参数，不是线上通话延迟实测值。

## 商业产品预览 · zhishu、Traceleaf RAG 与 HardCall

三个预览都能在浏览器里体验。两个聊天页面用固定规则和虚构数据演示，不调用在线模型。产品源码保持私有。

<table>
<tr>
<td width="50%"><strong><a href="https://traceleaf-lab.pages.dev/chat/zhishu/">zhishu</a> · Agent Harness</strong><p>现在是第 100 秒，为什么不能计入第 105 秒的请求？把时间往前拨，看看结果怎么变。</p><strong><a href="https://traceleaf-lab.pages.dev/chat/rag/">Traceleaf RAG</a> · 文档问答</strong><p>17:59 和 18:00 取消酒店订单，为什么只差一分钟就要收费？点开引用，核对酒店条款。</p><strong><a href="https://hardcall.statementflow.win/">HardCall</a> · 语音打断</strong><p>听两段预录通话，对比来电人插话时系统何时停播。</p></td>
<td width="50%"><a href="https://traceleaf-lab.pages.dev/chat/zhishu/"><img src="./assets/zhishu-chat-089.png" alt="zhishu 对话预览"></a></td>
</tr>
</table>

[验证时间窗口规则](https://traceleaf-lab.pages.dev/work/zhishu/) · [从 1,560 元报销额查回制度原表 · 70 秒录屏](https://traceleaf-lab.pages.dev/work/)

如需商业评估，请提供一个虚构输入和预期结果联系我。请勿向预览上传客户文件或密钥。

## 独立产品

<table>
<tr>
<td width="50%" valign="top"><strong><a href="https://statementflow.win/#workbench">StatementFlow AI</a></strong><p>导出之前，先逐笔核对账单。</p><a href="https://statementflow.win/#workbench"><img src="./assets/statementflow-workbench.png" alt="StatementFlow 工作台：一份有 20 美元差额的模拟账单"></a><p>我在实验中删掉一笔 800 美元的收入和一笔等额支出。余额仍然正确，<a href="./cases/statement.md">逐行核对</a>才找出漏掉的两笔。</p><a href="https://statementflow.win/tools/ofx-qbo-to-csv">转换 QBO</a> · <a href="https://statementflow.win/tools/quickbooks-csv-fixer">检查 CSV</a> · <a href="https://github.com/wangguode/statementflow-ai">GitHub</a></td>
<td width="50%" valign="top"><strong><a href="https://pulse.statementflow.win/dashboard?sample=1">LaunchPulse</a></strong><p>从产品上架追踪到订单成交。</p><a href="https://pulse.statementflow.win/dashboard?sample=1"><img src="./assets/launchpulse-dashboard.webp" alt="LaunchPulse 控制台首页：投放进度、收入趋势和待办队列"></a><p>在 AcmeFlow 示例工作区查看各批次的目录提交进度、已验证的外链和渠道带来的订单。图中均为模拟数据。</p><a href="https://pulse.statementflow.win/dashboard?sample=1">控制台首页</a> · <a href="https://pulse.statementflow.win/tools/directory-finder">查找推广目录</a> · <a href="https://pulse.statementflow.win/tools/channel-links">渠道链接</a> · <a href="https://github.com/wangguode/launchpulse">GitHub</a></td>
</tr>
</table>

## 技术写作

我在[知乎 @王果ai](https://www.zhihu.com/people/wang-guo-ha-53) 记录智能体工程实践。

- [Graph Engineering 刷屏了，但先问一个问题：你的 Agent Loop 收敛过吗？](https://zhuanlan.zhihu.com/p/2064476217709949350)
- [从“能聊”到“能干”：Function Calling、MCP 与 Anthropic Skills](https://zhuanlan.zhihu.com/p/78345307884)
- [Harness Engineering 和 Loop Engineering](https://zhuanlan.zhihu.com/p/2051682264325546663)

## 微信交流

欢迎[发邮件](mailto:hello@statementflow.win)讨论机器人评测、语音交互或文档处理。提供一个虚构的输入和预期结果即可，请勿发送客户文件或密钥。

<img src="./assets/wechat-qr.png" width="132" alt="王果微信二维码">

加微信请备注 **GitHub + 你的研究或产品方向**。
