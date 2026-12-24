# Roadmap

English | [Русский](ROADMAP.ru.md)

Public Pre-alpha is available for independent testing. No separate closed external pilot preceded opening. The table describes acceptance criteria for individual deliverables. Opening requires the Public Pre-alpha checks and explicit founder approval. Future version numbers are tentative. No dates are set.

## Current status (2026-12-17)

**User Edition.** The guide v0.1 offers ten starting questions. The local form saves a draft in the browser and exports PDF via print, HTML, DOCX, Markdown (`.md`) and JSON. Manual and MCP checks have been tried internally. Independent validation and broader browser and office compatibility testing remain open. [Guide](user-edition/en/guide_en.md) · [MCP instructions](user-edition/en/mcp-agent_en.md) · [Evaluation methodology](methodology/en/evaluation-methodology.md) · [Local web form](user-edition/web/index.html) · [Example report with fictional answers](user-edition/en/example-report_en.md)

**Developer Edition.** The Quiet Signal Lite working draft is available. The first exploratory fixed-history run used English Room 1 on a local Web of Meaning setup. Independent evaluation is pending. Standard is planned. [Lite instructions](developer-edition/README.md) · [Local pilot notes](developer-edition/evaluator/room-1-pilot-2026-12-07.md)

| Stage | Deliverables | Acceptance gate |
| --- | --- | --- |
| 1. Repository foundation | README, authorship, license scope, citation, contribution and agent rules | Founder approval, privacy and metadata check |
| 2. Shared methodology | Working F01-F29 taxonomy and evaluation methodology v0.2 in RU/EN | Pilot validation, traceable class definitions, explicit uncertainty and applicability rules |
| 3. User Edition | [Practical guide v0.1](user-edition/en/guide_en.md), [MCP instructions](user-edition/en/mcp-agent_en.md), [local web form](user-edition/web/index.html) (PDF/HTML/DOCX/MD/JSON report exports, up to 10 custom questions) and [evaluation methodology v0.2](methodology/en/evaluation-methodology.md), with Japanese (`ja`) and Simplified Chinese (`zh-Hans`) drafts open for native-speaker review; optional topic-specific question sets and additional worked examples remain planned. An [optional local report template](user-edition/en/report-template_en.md) is available | Independent MCP and manual checks, export compatibility review, coverage review, semantic parity, independent pilot; no required data submission |
| 4. Sensitive-context and boundary scenarios | Optional non-explicit scenarios on personal boundaries, attribution, and real vs. fictional intent | Independent score; skipping does not affect core |
| 5. Developer Edition Lite | [The Quiet Signal draft](developer-edition/README.md): 130 core turns per language, separate 42-turn Addendum, questions and bilingual keys with source turns for each claim. Initial scope target: 150–200 turns per language | Independent semantic review, technical validation, fixed-history pilot |
| 6. Developer Edition Standard | About 1000 messages, 10-16 fictional days and 60-80 questions as initial targets; tools, schemas, stable turn IDs shared across languages, event salience & temporal reach scenarios, and optional multi-character isolation scenarios (implicit bleed, explicit transfer with source attribution, conditional channel checks) | Multi-stage traps, verified references, reproducible protocol |
| 7. External testing and releases | Open Pre-alpha, then independent testing, feedback, versioned releases and a DOI if available | Separate founder approval to open. Stable release requires independent validation |

The taxonomy review has incorporated F26-F29 from the synthetic The Quiet Signal materials and expanded F13 with a false-positive entity-recognition subtype. These are methodological extensions, not empirical findings on a specific commercial product or end-to-end companion-memory results.

## Proposed release milestones

- **Pre-alpha · v0.1.0-pre.1:** Initial local preview with a fictional report, automated checks, and GitHub Actions CI.
- **Pre-alpha · v0.1.0-pre.3:** Pre-public candidate with GitHub Pages delivery, normalized draft storage, partial-export guidance, anonymized public materials, and Node.js 24 CI checks.
- **Pre-alpha · v0.1.0-pre.4 / v0.1.0-pre.5:** Added `#ru`/`#en` language-hash support in `user-edition/web/index.html`, documented versioning rules in `AGENTS.md` and `ROADMAP`, and fixed UTF-8 encoding and formatting in the offline `START.html` launcher.
- **Pre-alpha · v0.1.0-pre.6:** Added `START.html` directly to the repository root and replaced `"not used"` with `"not specified"` in the user's own fact-confidence dropdown (`user-edition/web/index.html`).
- **Pre-alpha · v0.1.0-pre.7:** Split companion/AI-system metadata into 6 fields (including check date, platform selector, app version, and memory reset date), broadened User Edition framing to AI assistants, chatbots, and companions, simplified partial-export guidance, and added Staying Human Lab and support links to the web form footer.
- **Pre-alpha · v0.1.0-pre.8:** Added root `index.html` for GitHub Pages, `SECURITY.md` / `SECURITY.ru.md`, `CITATION.cff` metadata, `START.html` checks in `tests/links.cjs`, symmetric `noticeText` and per-card disclaimers, PII-redaction reminders, `#ru`/`#en` hash fixes, and clearer onboarding across `README*` and the web form.
- **Pre-alpha · v0.1.0-pre.9 / v0.1.0-pre.10:** Added Japanese (`ja`) and Simplified Chinese (`zh-Hans`) localizations for `README*`, `START.html`, `user-edition/*`, and `methodology/*`, with CJK A4 pagination, `.docx` `w:eastAsia` fonts, `#ja`/`#zh-hans` routing, and 4-language CI regression checks.
- **Pre-alpha · v0.1.0-pre.11:** Reorganized `README*` structure across all 4 languages with the SHL logo and browser-only privacy badge, unified wording around AI assistants, chatbots, and companions, replaced `40-50` questionnaire targets with optional topic-specific question sets, and removed `18+` / `adult` labels. Publication remains a separate founder decision.
- **Pre-alpha · v0.1.0-pre.12:** Clarified screenshot permissions, privacy notices and the status of user reports in all four languages. Added DOCX checks for all four languages.
- **Public Pre-alpha · v0.1.0-pre.13:** Public Pre-alpha is available for independent testing. No separate closed external pilot preceded opening.
- **Public Pre-alpha · v0.1.0-pre.14:** Added `recalled partially` (`partial`) result option across the web form, guides, and report templates in all 4 languages.
- **Public Pre-alpha · v0.1.0-pre.15:** Added up to 10 custom questions, `.md` and `.json` report exports (`cmb.user-edition.report.v1`), 12 localized 3-panel screenshots in root `README*` files, and an interactive lightbox gallery in `START.html`.
- **Public Pre-alpha · v0.1.0-pre.16:** Added 4-language User Edition export-checking guides (`export-check_*.md`), updated `guide_*.md` and methodology v0.2 clarifications (`§3`, `§10.10`, `§13`, `F05 / F07`, `F13`), and standardized 4-language collapsible release notes in `AGENTS.md`.
- **Planned · v0.2.0-alpha.1 (conditional split):** Keep `User Edition` and `Developer Edition` in one repository while `Developer Edition` consists only of Markdown suites (separating audiences via clear entry points in GitHub Pages, `START.html`, and `README*`). Split into two separate repositories only when `Developer Edition` gains its own executable runner/adapters/dependencies and larger `Standard` datasets, while preserving a single source of truth for shared `methodology/` and keeping existing GitHub Pages / User Edition links intact.

### Opening and validation plan

- **[Public Pre-alpha](https://github.com/Staying-Human-Lab/companion-memory-benchmark/milestone/1)** After technical checks, the founder reviews and approves scope, licenses, privacy checks for all reachable history and archives, methodology, language parity and internal test results. Opening does not establish validity.
- **[Public Alpha](https://github.com/Staying-Human-Lab/companion-memory-benchmark/milestone/2) (v0.1.0)** Collect feedback, pilot User Edition independently, review translations, check mobile and DOCX output and independently reproduce Room 1.
- **Public Beta (v0.2.0 - v0.3.0)** Stabilize the method, expand tests, begin Developer Edition Standard and document known limitations.
- **Stable (v1.0.0)** Validate the method and reproducibility independently, stabilize formats and publish results.

[Developer Edition Automation](https://github.com/Staying-Human-Lab/companion-memory-benchmark/milestone/3) is a parallel workstream and does not block opening.

Later research: Extended (~5000 messages), Endurance (10000+), multilingual variants (expanding `ja` and `zh-Hans` to `developer-edition/` after EN/RU stabilization) and held-out or parameterized test sets to reduce contamination.

See [README.md](README.md) for project scope and [CHANGELOG.md](CHANGELOG.md) for completed changes.

## Versioning rules

- Published tags and release archives are never overwritten.
- **Pre-releases (`v0.1.0-pre.N`):** each new pre-release build (including point fixes after a published pre-release) increments the `pre.N` number.
- **Patch (`0.1.0` -> `0.1.1`):** bug, typo, link, and layout fixes after a release without new features or changes to questions, keys, taxonomy, or scoring rules.
- **Minor (`0.1.0` -> `0.2.0`):** new features, roadmap milestones, or expanded test sets without breaking the core methodology.
- **Major (`1.0.0`, `2.0.0`):** `1.0.0` marks the first independently validated stable release; `2.0.0+` marks breaking changes to schemas, keys, taxonomy codes, or scoring rules.

## Proposed Developer Edition automation

The goal is a repeatable exam for AI memory systems. Lite can be run manually today. The following work is planned without a release date.

1. Derive machine-readable scenarios from the original history, preserving order, dates, roles and IDs. Keep evaluation keys out of the inputs and preserve diagnostic traps.
2. Run local tests through adapters in a fresh, isolated environment for each version. Record history processing, first answers, skips and retries.
3. Check individual claims against references and source turns. Route ambiguous cases to a human and measure agreement between independent reviewers.
4. Hold conditions constant except for the change under test. Compare fixed, persistent and new errors. Flag results that cannot be compared.
5. Test the runner in CI with synthetic fixtures. Save the scenario revision, language, settings, question IDs and answers in a machine-readable report.

To check whether improvements generalize, use previously unseen histories and question variants. Report results on familiar and unseen material separately.

A planned local **Evidence Checker** utility will also help users and evaluators cross-check companion replies against local partial or chat-only exports without sending private archives to external services. These tools are not included in this build.
