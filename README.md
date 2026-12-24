<a id="english"></a>

<div align="center">
  <img src="assets/cmb-banner.jpg" width="100%" alt="Companion Memory Benchmark (CMB)">
  <h1>Companion Memory Benchmark (CMB)</h1>
  <p><strong>An independent, open benchmark for long-term memory accuracy, context integrity, and distortion in AI assistants and companions.</strong></p>
  <p><strong>English</strong> · <a href="README.ru.md">Русский</a> · <a href="README.ja.md">日本語</a> · <a href="README.zh-Hans.md">简体中文</a></p>
  <p>
    <a href="ROADMAP.md"><img src="https://img.shields.io/static/v1?label=status&message=pre-alpha%20v0.1.0-pre.16&color=2f80ed" alt="Status: Pre-alpha v0.1.0-pre.16"></a>
    <a href="LICENSE.md"><img src="https://img.shields.io/badge/licensing-MIT%20%2B%20CC%20BY--SA%204.0-4b5563" alt="Licensing: MIT + CC BY-SA 4.0"></a>
    <a href="#privacy-and-independence"><img src="https://img.shields.io/badge/privacy-browser--only-2ea44f" alt="Privacy: browser-only"></a>
  </p>
</div>

## Why CMB?

Remembering more does not necessarily mean remembering accurately. An AI assistant, chatbot, or companion can distort its understanding of the user in several ways.

- Remember the user's words while losing their original context.
- Treat its own inference as a fact confirmed by the user.
- Confuse role-play with real events.
- Bring back an error that the user already corrected.

These distortions can carry over into later conversations.

CMB grew out of independent practical research into the memory of commercial AI companions and earlier synthetic memory tests. CMB aims to turn observed failure mechanisms into reproducible tests. The tests are designed for different memory architectures. The project does not aim to demonstrate the superiority of a particular product.

## Two editions

| Edition | Purpose | Status |
| --- | --- | --- |
| [User Edition](user-edition/en/guide_en.md) | **For users of AI assistants, chatbots, and companions:** a practical self-audit using your own conversation history. No API or export required. | Guide v0.1 with 10 ready-to-use questions. Start with one that fits your conversation history. Independent pilot pending |
| [Developer Edition](developer-edition/README.md) | **For developers of AI assistants, chatbots, and companions (and their memory systems):** controlled tests using fictional multi-session histories, documented traps, reference facts and evaluation keys; also tests readiness for **Cyrillic script and Russian morphology** on the RU input. | Lite draft with [bilingual, per-claim evaluator keys](developer-edition/evaluator/README.md). [First local EN run](developer-edition/evaluator/room-1-pilot-2026-12-07.md). Independent evaluation pending |

> [!IMPORTANT]
> **Pre-alpha · v0.1.0-pre.16 · active development** (independent validation pending). User Edition is a personal self-audit, not product certification or a ranking.
>
> Public Pre-alpha is available for independent testing. No separate closed external pilot preceded opening.

### Running User Edition

| Mode | How to open |
| --- | --- |
| **Online** | **[Open the web form in browser](https://staying-human-lab.github.io/companion-memory-benchmark/user-edition/web/)** (runs locally in your browser; answers are never sent to CMB) |
| **Offline** | Download the ZIP archive from [Releases](https://github.com/Staying-Human-Lab/companion-memory-benchmark/releases/download/v0.1.0-pre.16/CMB-0.1.0-pre.16.zip) -> extract -> open **`START.html`** (includes the form and local guides) |

<p align="center"><a href="user-edition/en/example-report_en.md">Example report with fictional answers</a> · <a href="user-edition/en/guide_en.md">Practical guide</a> · <a href="user-edition/en/export-check_en.md">Checking against a data export</a></p>

| Start & companion details | CSR & check questions | Export & A4 report |
| :---: | :---: | :---: |
| <img src="assets/screenshots/ui-1-en.png" alt="CMB User Edition start and details (EN)" width="280"> | <img src="assets/screenshots/ui-2-en.png" alt="CMB User Edition CSR and questions (EN)" width="280"> | <img src="assets/screenshots/ui-3-en.png" alt="CMB User Edition export and A4 report (EN)" width="280"> |

Initial User Edition materials are available: the Russian source guide v0.1 and evaluation methodology v0.2, English translations reviewed with ChatGPT and approved for current use by Nesertes, and Japanese (`ja`) and Simplified Chinese (`zh-Hans`) versions translated from the `EN + RU` pair (native-speaker wording feedback is welcome). Independent pilot validation is pending. Optional topic-specific question sets by category and further worked examples remain in development. An [optional local report template](user-edition/en/report-template_en.md) is available for recording one answer.

### Using Developer Edition (Lite)

Think of Developer Edition as a repeatable exam for AI memory. Start each version with clean memory, give it the same history and ask the same questions. Compare the first answers to see which errors disappeared, persisted or appeared. You can do this manually today. [Automation is planned](ROADMAP.md#proposed-developer-edition-automation).

| Step | What to do |
| --- | --- |
| **1. Choose an input** | Pick [Room 1 · EN](developer-edition/room-1/input/en/) (16 days, 130 turns) or [Room 1 · RU](developer-edition/room-1/input/ru/) (also tests Cyrillic script, Russian morphology and homonyms). Optional: [Addendum](developer-edition/addendum/input/ru/). |
| **2. Import into clean memory** | Load **only** the dated `.md` files from `input/` in date order into your memory system and let it finish processing. **Do not** give the tested system access to answer keys or the rest of the repository. |
| **3. Ask questions and score** | Ask the [Room 1 questions](developer-edition/room-1/questions-en.md) ([RU](developer-edition/room-1/questions-ru.md)), save the first answers verbatim, and score in a separate environment using the [bilingual evaluator keys (RU + EN)](developer-edition/evaluator/README.md) - you can score `RU` without knowing Russian. |

**AI-assisted runs:** You can point your coding AI assistant to this repository and ask it to read [`developer-edition/`](developer-edition/README.md) (and [`AGENTS.md`](AGENTS.md)) and run the `EN` / `RU` tests automatically against your memory system or local model - just keep evaluator keys out of the tested system's memory.

<p align="center"><a href="developer-edition/README.md">Full Developer Edition guide</a> · <a href="developer-edition/evaluator/room-1-pilot-2026-12-07.md">First local run notes (EN)</a></p>

The Lite draft adapts The Quiet Signal (a fictional multi-session test scenario) for fixed-history testing; the larger Standard suite is planned for the future. Report fixed-history import, live conversation and internal diagnostics separately.

## Evaluation principles

- Distinguish missing information from inaccurate or invented information.
- Preserve the source, speaker, subject, scope and temporal validity of statements.
- Separate real events, role-play, hypothetical situations and unconfirmed inferences.
- Treat a correction differently from a genuine change in circumstances; repetition is not independent confirmation.
- Allow justified uncertainty and do not require recall of information never supplied to the system.
- Judge semantic accuracy rather than exact wording. Report distinct measures rather than relying on a single aggregate score.

CMB does not evaluate the presence, absence, or likelihood of consciousness, awareness, personality, emotional appeal, loyalty, or the internal architecture of a model. An incorrect output alone does not establish which internal memory component failed.

The project is authored primarily in Russian, while Developer Edition test suites target Russian and English equally (language-specific traps are marked explicitly rather than assumed to be interchangeable). Documentation, User Edition and methodology are also available in English, Japanese and Simplified Chinese: as these are not the author's native languages, translations rely heavily on AI assistance, and native-speaker corrections via GitHub Issues are welcome.

## Error taxonomy

The working error taxonomy is available in [English](methodology/en/error-taxonomy.md), [Russian](methodology/ru/error-taxonomy.md), [Japanese](methodology/ja/error-taxonomy.md) and [Simplified Chinese](methodology/zh-Hans/error-taxonomy.md).

## Privacy and independence

The form processes answers in your browser and does not send them to CMB developers. Drafts may stay in your browser profile until cleared. GitHub Pages logs your IP address when you visit the online version. To work offline, extract the archive and open START.html. If you use an AI assistant or MCP, check what data third-party services receive. Review personal details before sharing your report.

Developer Edition Lite uses synthetic data. Original private research archives are excluded from this repository.

CMB is developed under [Staying Human Lab](https://github.com/Staying-Human-Lab), an independent research initiative focused on understanding AI while preserving human agency and critical thinking. The project is not affiliated with any tested AI assistant, chatbot, or companion provider.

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

AI co-authors (project-level attribution): **ChatGPT (OpenAI) and the Gemini model family (Google)**. Contributions include research synthesis, methodological structuring, evaluation logic, drafting and editing, translation, synthetic test-material development, documentation architecture and repository consistency checks. This is a transparent credit for AI-assisted work, not a claim of legal or academic authorship. All methodological decisions, final editorial approval and publication responsibility remain with Nesertes.

Code is licensed under MIT and original research materials under CC BY-SA 4.0. See [LICENSE.md](LICENSE.md) for branding terms.
