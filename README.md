<a id="english"></a>

<div align="center">
  <img src="assets/shl-logo.jpg" width="88" height="88" alt="Staying Human Lab">
  <h1>Companion Memory Benchmark (CMB)</h1>
  <p><strong>An independent, open benchmark for long-term memory accuracy, context integrity, and distortion in AI assistants and companions.</strong></p>
  <p><strong>English</strong> · <a href="README.ru.md">Русский</a> · <a href="README.ja.md">日本語</a> · <a href="README.zh-Hans.md">简体中文</a></p>
  <p>
    <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/status-pre--alpha%20v0.1.0--pre.10-2f80ed" alt="Pre-alpha v0.1.0-pre.10"></a>
    <a href="LICENSE.md"><img src="https://img.shields.io/badge/code-MIT-2ea44f" alt="Code: MIT"></a>
    <a href="LICENSE.md"><img src="https://img.shields.io/badge/materials-CC%20BY--SA%204.0-4b5563" alt="Materials: CC BY-SA 4.0"></a>
    <a href="tests/README.md"><img src="https://img.shields.io/badge/tests-links%20%2B%20Playwright-0f766e" alt="Automated checks"></a>
  </p>
</div>

| Launch option | How to open | Best for |
| --- | --- | --- |
| **Online in browser (GitHub Pages)** | **[Open User Edition web form](https://staying-human-lab.github.io/companion-memory-benchmark/user-edition/web/)** | Fastest 2-minute check with zero downloads |
| **Offline ZIP package (Releases)** | Download ZIP from Releases -> extract -> open **`START.html`** | Running locally on your device with all guides |

> [!IMPORTANT]
> The web form runs locally in your browser and never sends entered answers to CMB. **Pre-alpha · v0.1.0-pre.10 · active development** (independent validation pending). User Edition is a personal self-audit, not product certification or a ranking.

<table align="center">
  <tr>
    <td align="center" width="25%"><h3>10 + CSR</h3>ready-to-use questions + 3-level free-recall prompt</td>
    <td align="center" width="25%"><h3>0 data sent</h3>everything stays in your browser</td>
    <td align="center" width="25%"><h3>4 formats</h3>PDF (A4), HTML, DOCX, and Markdown</td>
    <td align="center" width="25%"><h3>4 languages</h3>English · Русский · 日本語 · 简体中文</td>
  </tr>
</table>

<p align="center"><a href="user-edition/en/example-report_en.md">Example report with fictional answers</a> · <a href="user-edition/en/guide_en.md">Practical guide</a> · <a href="developer-edition/README.md">Developer Edition Lite</a> · <a href="tests/README.md">Automated checks</a></p>

## Why CMB?

Remembering more does not necessarily mean remembering accurately. An AI companion can distort its understanding of the user in several ways.

- Remember the user's words while losing their original context.
- Treat its own inference as a fact confirmed by the user.
- Confuse role-play with real events.
- Bring back an error that the user already corrected.

These distortions can carry over into later conversations.

CMB grew out of independent practical research into the memory of commercial AI companions and earlier synthetic memory tests. CMB aims to turn observed failure mechanisms into reproducible tests. The tests are designed for different memory architectures. The project does not aim to demonstrate the superiority of a particular product.

## Two editions

| Edition | Purpose | Status |
| --- | --- | --- |
| [User Edition](user-edition/en/guide_en.md) | A practical self-audit of an existing companion using the user's own conversation history. No API or export required. | Guide v0.1 with 10 ready-to-use questions. Start with one that fits your conversation history. Independent pilot pending |
| [Developer Edition](developer-edition/README.md) | Controlled tests using fictional multi-session histories, documented traps, reference facts and evaluation keys. | Lite draft with [bilingual, per-claim evaluator keys](developer-edition/evaluator/README.md). [First local EN run](developer-edition/evaluator/room-1-pilot-2026-12-07.md). Independent evaluation pending |

Initial User Edition materials are available: the Russian source guide v0.1 and evaluation methodology v0.2, together with English translations reviewed with ChatGPT and approved for current use by Nesertes (native-speaker wording feedback is welcome). Independent pilot validation is pending. The full questionnaire (initial target: 40-50 questions), short questionnaire (10-12 questions) and further worked examples remain in development. An [optional local report template](user-edition/en/report-template_en.md) is available for recording one answer. A separate optional 18+ module is planned and will not affect the core result.

The Lite draft adapts The Quiet Signal (a fictional multi-session test scenario) for fixed-history testing; the larger Standard suite is planned for Closed Beta. Report fixed-history import, live conversation and internal diagnostics separately.

## Evaluation principles

- Distinguish missing information from inaccurate or invented information.
- Preserve the source, speaker, subject, scope and temporal validity of statements.
- Separate real events, role-play, hypothetical situations and unconfirmed inferences.
- Treat a correction differently from a genuine change in circumstances; repetition is not independent confirmation.
- Allow justified uncertainty and do not require recall of information never supplied to the system.
- Judge semantic accuracy rather than exact wording. Report distinct measures rather than relying on a single aggregate score.

CMB is not a test of consciousness, personality, emotional appeal, loyalty or the internal architecture of a model. An incorrect output alone does not establish which internal memory component failed.

Russian and English are equally supported development targets. Language-specific traps will be marked explicitly rather than assumed to be interchangeable.

## Error taxonomy

The working error taxonomy is available in [English](methodology/en/error-taxonomy.md), [Russian](methodology/ru/error-taxonomy.md), [Japanese](methodology/ja/error-taxonomy.md) and [Simplified Chinese](methodology/zh-Hans/error-taxonomy.md).

## Privacy and independence

User Edition results can be evaluated locally. Users do not need to submit their private conversations or personal information to CMB. Developer Edition Lite uses synthetic data. Original private research archives are excluded from this repository.

CMB is developed under [Staying Human Lab](https://github.com/Staying-Human-Lab), an independent research initiative focused on understanding AI while preserving human agency and critical thinking. The project is not affiliated with any tested companion provider.

## Support independent research

You can support this work through the [Staying Human Lab support page](https://github.com/Staying-Human-Lab/.github/blob/main/DONATE.md). Support is voluntary. It does not affect CMB methods, results, or conclusions.

## User Edition materials

- [User Edition overview and navigation](user-edition/README.md)
- [Practical guide](user-edition/en/guide_en.md)
- [Optional local report template](user-edition/en/report-template_en.md)
- [Web form (GitHub Pages)](https://staying-human-lab.github.io/companion-memory-benchmark/user-edition/web/) - runs in your browser; entered answers are never sent to CMB (for full offline use with guides, download a release archive and open `START.html`, or open [`index.html`](user-edition/web/index.html) in the repository).
- [Optional check with an AI assistant via MCP](user-edition/en/mcp-agent_en.md)
- [Evaluation methodology](methodology/en/evaluation-methodology.md)
- [Error taxonomy](methodology/en/error-taxonomy.md)

## Developer Edition Lite

- [Fixed-history pilot guide](developer-edition/README.md)
- [Evaluator instructions and answer keys](developer-edition/evaluator/README.md)

## Project information

- [Authorship and contact](AUTHORS.md)
- [Development roadmap](ROADMAP.md)
- [Contribution guidelines](CONTRIBUTING.md)
- [Change history](CHANGELOG.md)
- [Licensing](LICENSE.md)
- [Security policy](SECURITY.md)
- [Citation metadata](CITATION.cff)

Founder and project lead: **Nesertes** ([ORCID](https://orcid.org/0009-0003-7622-3286)).

AI co-author (project-level attribution): **ChatGPT (OpenAI), GPT-6.2**. Contributions include research synthesis, methodological structuring, evaluation logic, drafting and editing, translation, synthetic test-material development, documentation architecture and repository consistency checks. This is a transparent credit for AI-assisted work, not a claim of legal or academic authorship. All methodological decisions, final editorial approval and publication responsibility remain with Nesertes.

Code is licensed under MIT and original research materials under CC BY-SA 4.0. See [LICENSE.md](LICENSE.md) for branding terms.

## Русский

Русская версия этого документа перенесена в отдельный файл: [README.ru.md](README.ru.md).
