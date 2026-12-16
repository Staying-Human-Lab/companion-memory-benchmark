<div align="center">
  <img src="assets/shl-logo.jpg" width="88" height="88" alt="Staying Human Lab">
  <h1>Companion Memory Benchmark (CMB)</h1>
  <p><strong>一个用于评估 AI 助手、聊天机器人与 AI 伴侣长期记忆准确性、上下文完整性和信息失真的独立开放基准。</strong></p>
  <p><a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.ja.md">日本語</a> · <strong>简体中文</strong></p>
  <p>
    <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/status-pre--alpha%20v0.1.0--pre.10-2f80ed" alt="Pre-alpha v0.1.0-pre.10"></a>
    <a href="LICENSE.md"><img src="https://img.shields.io/badge/code-MIT-2ea44f" alt="Code: MIT"></a>
    <a href="LICENSE.md"><img src="https://img.shields.io/badge/materials-CC%20BY--SA%204.0-4b5563" alt="Materials: CC BY-SA 4.0"></a>
    <a href="tests/README.md"><img src="https://img.shields.io/badge/tests-links%20%2B%20Playwright-0f766e" alt="Automated checks"></a>
  </p>
</div>

| 启动方式 | 打开方法 | 适用场景 |
| --- | --- | --- |
| **浏览器在线打开（GitHub Pages）** | **[打开 User Edition 网页表单](https://staying-human-lab.github.io/companion-memory-benchmark/user-edition/web/#zh-hans)** | 无需下载，2 分钟即可开始自查 |
| **离线 ZIP 压缩包（Releases）** | 从 Releases 下载 ZIP -> 解压 -> 打开 **`START.html`** | 携带完整指南在本地离线使用 |

> [!IMPORTANT]
> 本表单仅在你的浏览器本地运行，绝不会将填写的回答发送给 CMB。**预览版 Pre-alpha · v0.1.0-pre.10 · 积极开发中**（独立验证尚待完成）。User Edition 是个人自查工具，并非产品认证或排名。

<table align="center">
  <tr>
    <td align="center" width="25%"><h3>10 题 + CSR</h3>现成核查问题 + 3 级确信度自由回忆</td>
    <td align="center" width="25%"><h3>0 数据上传</h3>所有回答仅保存在本地浏览器</td>
    <td align="center" width="25%"><h3>4 种导出</h3>支持 PDF (A4)、HTML、DOCX 与 Markdown</td>
    <td align="center" width="25%"><h3>4 种语言</h3>English · Русский · 日本語 · 简体中文</td>
  </tr>
</table>

<p align="center"><a href="user-edition/zh-Hans/example-report_zh-Hans.md">虚构回答的报告示例</a> · <a href="user-edition/zh-Hans/guide_zh-Hans.md">实用指南</a> · <a href="developer-edition/README.md">Developer Edition Lite</a> · <a href="tests/README.md">自动化检查</a></p>

## 为什么需要 CMB？

记得多并不等于记得准。AI 伴侣或带记忆的 AI 系统可能会以多种方式扭曲对用户的理解：

- 记住了用户说过的话，却丢失了原来的语境；
- 把自己的推断当成用户确认过的事实；
- 把角色扮演（RP）剧情与现实事件混为一谈；
- 再次犯下用户早已纠正过的错误。

这些失真还可能延续到之后的对话中。

CMB 源于对商用 AI 伴侣记忆机制的独立实践研究以及早期合成记忆测试经验，旨在将观察到的失效机制转化为可复现的测试。这些测试适用于不同的记忆架构，项目并不以证明某款产品更优为目标。

## 两个版本

| 版本 | 用途 | 状态 |
| --- | --- | --- |
| [User Edition](user-edition/zh-Hans/guide_zh-Hans.md) | 使用你自己的聊天历史，对现有 AI 助手、聊天机器人或伴侣进行实用记忆自查，无需 API 或导出记录。 | 指南 v0.1 含 10 个现成问题，可从符合你历史记录的 1 个问题开始，独立试点待开展。 |
| [Developer Edition](developer-edition/README.md) | 基于虚构多轮会话历史、记录在案的陷阱、参照事实与评估密钥的受控测试。 | Lite 草案包含[按条对照的双语（EN/RU）评估密钥](developer-edition/evaluator/README.md)。[首次本地 EN 运行记录](developer-edition/evaluator/room-1-pilot-2026-12-07.md)。独立评估待开展。 |

User Edition 首批材料已就绪：包含俄语原版指南 v0.1 与评估方法论 v0.2、经 Nesertes 审定可当前使用的英文译本，以及基于 `EN + RU` 译制的日语（`ja`）与简体中文（`zh-Hans`）版本（欢迎母语者提供措辞改进建议）。独立试点验证尚在进行中。完整版问卷（初步目标 40-50 题）、精简版问卷（10-12 题）及更多带解析的示例仍在开发中。另提供[可选本地记录模板](user-edition/zh-Hans/report-template_zh-Hans.md)用于记录单次测试。单独的可选成人内容模块已在规划中，不会影响核心评估结果。

Lite 草案将虚构多轮测试场景 The Quiet Signal 适配为固定历史测试；更全面的 Standard 套件计划在 Closed Beta 阶段推出。固定历史导入、实时对话与内部诊断应当分开报告。

## 评估原则

- 区分信息缺失与不准确或虚构编造。
- 保留陈述的来源、说话者、主体对象、适用范围与时间有效性。
- 区分真实事件、角色扮演、假设情境与未经证实的推断。
- 区分纠错与现实情况变化；重复出现不能作为独立佐证。
- 允许合理的“不知道”，不要求系统回忆从未告知过的信息。
- 评估语义准确性而非字面完全一致；分项呈现不同指标，而非依赖单一综合总分。

CMB 并不测试模型的意识、人格、情感吸引力、忠诚度或内部架构。仅凭一条错误输出，无法断定是哪个内部记忆组件出了故障。

俄语与英语为对等的开发语言，User Edition 与方法论同时提供日语和简体中文版本。特定语言的陷阱会明确标出，不会默认在不同语言间自动通用。

## 错误分类

工作版记忆错误分类提供 [English](methodology/en/error-taxonomy.md) · [Русский](methodology/ru/error-taxonomy.md) · [日本語](methodology/ja/error-taxonomy.md) · [简体中文](methodology/zh-Hans/error-taxonomy.md) 版本。

## 隐私与独立性

User Edition 的结果可在本地评估，用户无需向 CMB 提交私人对话或个人数据。Developer Edition Lite 全部使用合成数据，原始私人研究档案已从本仓库排除。

CMB 在 [Staying Human Lab](https://github.com/Staying-Human-Lab/.github/blob/main/profile/README.zh-Hans.md) 下开发——这是一项独立研究计划，致力于在保持人类主体性与批判性思维的前提下理解 AI。本项目与任何被测伴侣服务提供商均无关联。

## 支持独立研究

你可以通过 [Staying Human Lab 支持页面](https://github.com/Staying-Human-Lab/.github/blob/main/DONATE.zh-Hans.md) 自愿支持这项工作。支持完全自愿，不会影响 CMB 的方法、结果或结论。

## User Edition 资料

- [User Edition 概览与导航](user-edition/README.zh-Hans.md)
- [实用指南](user-edition/zh-Hans/guide_zh-Hans.md)
- [可选本地记录模板](user-edition/zh-Hans/report-template_zh-Hans.md)
- [网页表单（GitHub Pages）](https://staying-human-lab.github.io/companion-memory-benchmark/user-edition/web/#zh-hans) - 在你的浏览器本地运行，输入的回答绝不会发送给 CMB（如需包含指南的完整离线版，请下载 Release 压缩包并打开 `START.html`，或直接打开仓库中的 [`index.html`](user-edition/web/index.html#zh-hans)）。
- [可选：通过 AI 助手使用 MCP 核查](user-edition/zh-Hans/mcp-agent_zh-Hans.md)
- [评估方法论](methodology/zh-Hans/evaluation-methodology.md)
- [错误分类](methodology/zh-Hans/error-taxonomy.md)

## Developer Edition Lite

- [固定历史试点指南（EN）](developer-edition/README.md) · [（RU）](developer-edition/README.ru.md)
- [评估者说明与答案密钥（EN）](developer-edition/evaluator/README.md) · [（RU）](developer-edition/evaluator/README.ru.md)

## 项目信息

- [署名与联系方式（EN）](AUTHORS.md) · [（RU）](AUTHORS.ru.md)
- [开发路线图（EN）](ROADMAP.md) · [（RU）](ROADMAP.ru.md)
- [贡献指南（EN）](CONTRIBUTING.md) · [（RU）](CONTRIBUTING.ru.md)
- [更新日志（EN）](CHANGELOG.md) · [（RU）](CHANGELOG.ru.md)
- [许可协议（EN）](LICENSE.md) · [（RU）](LICENSE.ru.md)
- [安全政策（EN）](SECURITY.md) · [（RU）](SECURITY.ru.md)
- [引用元数据](CITATION.cff)

发起人与项目负责人：**Nesertes**（[ORCID](https://orcid.org/0009-0003-7622-3286)）。

AI 共同作者（项目级署名）：**ChatGPT (OpenAI), GPT-6.2**，贡献包括研究综合、方法论结构化、评估逻辑设计、文本起草与编辑、翻译、合成测试材料开发、文档架构及仓库一致性检查。这仅是对 AI 辅助工作的透明署名，不构成法律或学术共同作者身份。所有方法论决策、最终编辑批准与发布责任均由 Nesertes 承担。

代码采用 MIT 许可，原创研究材料采用 CC BY-SA 4.0 许可。品牌标识与徽标条款详见 [LICENSE.md](LICENSE.md)。
