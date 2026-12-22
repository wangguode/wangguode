<h1 align="center">王果 · Wang Guo</h1>

<p align="center">
  <strong>独立开发者 · 世界模型与智能体评测</strong><br>
  我研究机器人执行动作后会发生什么，也做工具，帮人核对 AI 给出的答案和执行结果。
</p>

<p align="center"><a href="./README.md">English</a> · <a href="#研究">研究</a> · <a href="#独立产品">独立产品</a> · <a href="#语音与智能体">语音与智能体</a> · <a href="#技术写作">技术写作</a> · <a href="#微信交流">微信交流</a></p>

<p align="center">著有《OpenClaw 深度解析：从架构原理到 Agent 工程实践》（清华大学出版社） · <a href="https://dev.to/wangguode">DEV.to</a> · <a href="https://www.zhihu.com/people/wang-guo-ha-53">知乎</a> · <a href="mailto:hello@statementflow.win">hello@statementflow.win</a></p>

| 做个实验 | 核对账单 | 推广产品 |
| :-- | :-- | :-- |
| [预测机械臂的下半秒](https://terra.statementflow.win/) | [找出漏掉的两笔 800 美元](./cases/statement.md) | [筛选推广目录](https://pulse.statementflow.win/tools/directory-finder) |

## 研究

### TERRA · 机器人运动预测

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

[空间记忆](https://terra.statementflow.win/research/rollouts#sampling) · [DreamerV3 与 PPO](https://terra.statementflow.win/research/dreamer) · [马特洪峰飞行](https://terra.statementflow.win/earth?flight=matterhorn)

</details>

**下一项实验**：[LIBERO 离线校验工具](https://github.com/wangguode/terra-world-travel/blob/main/docs/libero-import.md)检查同一仿真任务在 10 个初始状态下的运行记录。离线测试只验证流程，不代表策略成绩。

**[llm-prod-bench](https://github.com/wangguode/llm-prod-bench)** · 模型提取的字段对不对？工具有没有调错？长上下文中的干扰会不会改变答案？用代码逐项判定，公开脚本与原始结果。

## 独立产品

<table>
<tr>
<td width="50%" valign="top">
<strong><a href="https://statementflow.win/#workbench">StatementFlow AI</a></strong>
<p><a href="https://statementflow.win/#workbench"><img src="./assets/statementflow-workbench.png" width="100%" alt="StatementFlow 账单核对工作台"></a></p>
<p>导出账单前，除了核对余额，还要逐行比对。<a href="./cases/statement.md">这个例子</a>删掉了一笔收入和一笔等额支出，余额仍完全正确。</p>
<a href="https://statementflow.win/#workbench">工作台</a> · <a href="https://statementflow.win/tools/ofx-qbo-to-csv">转换 QBO</a> · <a href="https://statementflow.win/tools/quickbooks-csv-fixer">检查 CSV</a> · <a href="https://github.com/wangguode/statementflow-ai">GitHub</a>
</td>
<td width="50%" valign="top">
<strong><a href="https://pulse.statementflow.win/dashboard?sample=1">LaunchPulse</a></strong>
<p><a href="https://pulse.statementflow.win/dashboard?sample=1"><img src="./assets/launchpulse-dashboard.webp" width="100%" alt="LaunchPulse 控制台首页"></a></p>
<p>帮助独立开发者选推广目录、生成渠道链接、比较获客效果。UTM 直链看落地页统计，追踪短链才在平台计点击。控制台和报告均为示例数据。</p>
<a href="https://pulse.statementflow.win/tools/directory-finder">推广目录</a> · <a href="https://pulse.statementflow.win/tools/channel-links">渠道链接</a> · <a href="https://pulse.statementflow.win/report?id=demo-acmeflow">示例报告</a> · <a href="https://github.com/wangguode/launchpulse">GitHub</a>
</td>
</tr>
</table>

## 语音与智能体

### HardCall · 语音打断

来电人打断了开场白，问拖车派出去没有。你能听清编号 **4819** 吗？对比两段录音，听听语音网关清空播放队列前后的区别。

[![HardCall 两组通话波形，左侧重叠 920 毫秒，右侧约 52 毫秒停止播放](./assets/voice.png)](https://hardcall.statementflow.win/#enterprise-b2b)

[对比两段录音](https://hardcall.statementflow.win/#enterprise-b2b) · [FreeSWITCH / RTP 公开实验](https://github.com/wangguode/ai-agent-voice/tree/main/01-voice-agent-rtp-bargein)

两段通话为预录样例，时间是演示参数，不是线上延迟实测值。

### zhishu 与 Traceleaf RAG

**[zhishu · 个人助手](https://traceleaf-lab.pages.dev/chat/zhishu/)**

现在是第 100 秒，为什么不能计入第 105 秒的请求？[调整时间](https://traceleaf-lab.pages.dev/work/zhishu/)，核对规则。

**[Traceleaf · 文档问答](https://traceleaf-lab.pages.dev/chat/rag/)**

17:59 和 18:00 取消酒店订单，为什么只差一分钟就要收费？打开引用核对条款。[从 1,560 元报销额查回制度原表 · 70 秒旁白录屏](https://traceleaf-lab.pages.dev/work/)。

[![zhishu · 对话预览](./assets/zhishu-chat-089.png)](https://traceleaf-lab.pages.dev/chat/zhishu/)

两个聊天预览使用固定规则和虚构数据，不调用在线模型。三个产品的商业实现保持私有。需要评估时，可以[提供一个虚构输入和预期结果](mailto:hello@statementflow.win)。

## 技术写作

我在[知乎 @王果ai](https://www.zhihu.com/people/wang-guo-ha-53) 记录智能体工程实践。

- [Graph Engineering 刷屏了，但先问一个问题：你的 Agent Loop 收敛过吗？](https://zhuanlan.zhihu.com/p/2064476217709949350)
- [从“能聊”到“能干”：Function Calling、MCP 与 Anthropic Skills](https://zhuanlan.zhihu.com/p/78345307884)
- [Harness Engineering 和 Loop Engineering](https://zhuanlan.zhihu.com/p/2051682264325546663)

## 微信交流

欢迎[发邮件](mailto:hello@statementflow.win)讨论机器人评测、语音交互或文档处理。提供一个虚构的输入和预期结果即可，请勿发送客户文件或密钥。

<img src="./assets/wechat-qr.png" width="132" alt="王果微信二维码">

加微信请备注 **GitHub + 你的研究或产品方向**。
