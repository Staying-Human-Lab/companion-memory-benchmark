# Roadmap

English | [Русский](ROADMAP.ru.md)

The sequence below is proposed; version numbers, numerical targets and release scope remain subject to founder approval and pilot results. No calendar commitments.

## Current status (2026-12-17)

**User Edition.** The guide v0.1 offers ten starting questions. The local form saves a draft in the browser and exports PDF via print, HTML, DOCX and Markdown. Manual and MCP checks have been tried internally. Independent validation and broader browser and office compatibility testing remain open. [Guide](user-edition/en/guide_en.md) · [MCP instructions](user-edition/en/mcp-agent_en.md) · [Evaluation methodology](methodology/en/evaluation-methodology.md) · [Local web form](user-edition/web/index.html) · [Example report with fictional answers](user-edition/en/example-report_en.md)

**Developer Edition.** The Quiet Signal Lite working draft is available. The first exploratory fixed-history run used English Room 1 on a local Web of Meaning setup. Independent evaluation is pending. Standard is planned. [Lite instructions](developer-edition/README.md) · [Local pilot notes](developer-edition/evaluator/room-1-pilot-2026-12-07.md)

| Stage | Deliverables | Acceptance gate |
| --- | --- | --- |
| 1. Repository foundation | README, authorship, license scope, citation, contribution and agent rules | Founder approval, privacy and metadata check |
| 2. Shared methodology | Working F01-F29 taxonomy and evaluation methodology v0.2 in RU/EN | Pilot validation, traceable class definitions, explicit uncertainty and applicability rules |
| 3. User Edition | [Practical guide v0.1](user-edition/en/guide_en.md), [MCP instructions](user-edition/en/mcp-agent_en.md), [local web form](user-edition/web/index.html) (PDF/HTML/DOCX/Markdown report exports) and [evaluation methodology v0.2](methodology/en/evaluation-methodology.md), with Japanese (`ja`) and Simplified Chinese (`zh-Hans`) drafts open for native-speaker review; optional topic-specific question sets and additional worked examples remain planned. An [optional local report template](user-edition/en/report-template_en.md) is available | Independent MCP and manual checks, export compatibility review, coverage review, semantic parity, independent pilot; no required data submission |
| 4. Sensitive-context and boundary scenarios | Optional non-explicit scenarios on personal boundaries, attribution, and real vs. fictional intent | Independent score; skipping does not affect core |
| 5. Developer Edition Lite | [The Quiet Signal draft](developer-edition/README.md): 130 core turns per language, separate 42-turn Addendum, questions and bilingual keys with source turns for each claim. Initial scope target: 150–200 turns per language | Independent semantic review, technical validation, fixed-history pilot |
| 6. Developer Edition Standard | About 1000 messages, 10-16 fictional days and 60-80 questions as initial targets; tools, schemas, stable turn IDs shared across languages, event salience & temporal reach scenarios, and optional multi-character isolation scenarios (implicit bleed, explicit transfer with source attribution, conditional channel checks) | Multi-stage traps, verified references, reproducible protocol |
| 7. External testing and releases | Approved closed testing, feedback, versioned packages, public release and DOI if available | Founder approval, legal scope, independent review, privacy and release checks |

The taxonomy review has incorporated F26-F29 from the synthetic The Quiet Signal materials and expanded F13 with a false-positive entity-recognition subtype. These are methodological extensions, not empirical findings on a specific commercial product or end-to-end companion-memory results.

## Proposed release milestones

- **Pre-alpha · v0.1.0-pre.1:** Initial local preview with a fictional report, automated checks, and GitHub Actions CI.
- **Pre-alpha · v0.1.0-pre.3:** Pre-public candidate with GitHub Pages delivery, normalized draft storage, partial-export guidance, anonymized public materials, and Node.js 24 CI checks.
- **Pre-alpha · v0.1.0-pre.4 / v0.1.0-pre.5:** Added `#ru`/`#en` language-hash support in `user-edition/web/index.html`, documented versioning rules in `AGENTS.md` and `ROADMAP`, and fixed UTF-8 encoding and formatting in the offline `START.html` launcher.
- **Pre-alpha · v0.1.0-pre.6:** Added `START.html` directly to the repository root and replaced `"not used"` with `"not specified"` in the user's own fact-confidence dropdown (`user-edition/web/index.html`).
- **Pre-alpha · v0.1.0-pre.7:** Split companion/AI-system metadata into 6 fields (including check date, platform selector, app version, and memory reset date), broadened User Edition framing to AI assistants, chatbots, and companions, simplified partial-export guidance, and added Staying Human Lab and support links to the web form footer.
- **Pre-alpha · v0.1.0-pre.8:** Added root `index.html` for GitHub Pages, `SECURITY.md` / `SECURITY.ru.md`, `CITATION.cff` metadata, `START.html` checks in `tests/links.cjs`, symmetric `noticeText` and per-card disclaimers, PII-redaction reminders, `#ru`/`#en` hash fixes, and clearer onboarding across `README*` and the web form.
- **Pre-alpha · v0.1.0-pre.9 / v0.1.0-pre.10:** Added Japanese (`ja`) and Simplified Chinese (`zh-Hans`) localizations for `README*`, `START.html`, `user-edition/*`, and `methodology/*`, with CJK A4 pagination, `.docx` `w:eastAsia` fonts, `#ja`/`#zh-hans` routing, and 4-language CI regression checks.
- **Local candidate · v0.1.0-pre.12:** Clarified screenshot permissions, privacy notices and the status of user reports in all four languages. Added DOCX checks for all four languages.

- **Pre-alpha · v0.1.0-pre.11:** Reorganized `README*` structure across all 4 languages with the SHL logo and browser-only privacy badge, unified wording around AI assistants, chatbots, and companions, replaced `40-50` questionnaire targets with optional topic-specific question sets, and removed `18+` / `adult` labels. Publication remains a separate founder decision.
- **v0.1.0 Internal Alpha:** User Edition pilot and Developer Edition Lite validation; validation status explicit.
- **v0.2.0 Closed Beta:** initial Developer Edition Standard work, complete controlled package, and approved independent testing.
- **v0.3.0 Public Beta:** approved public materials, documentation and known limitations.
- **v1.0.0 Stable:** validated methodology and stable formats with documented results.

An earlier standalone User Edition release may be considered after its pilot; this is not yet a release commitment.

Later research: Extended (~5000 messages), Endurance (10000+), multilingual variants (expanding `ja` and `zh-Hans` to `developer-edition/` after EN/RU stabilization) and held-out or parameterized test sets to reduce contamination.

See [README.md](README.md) for project scope and [CHANGELOG.md](CHANGELOG.md) for completed changes.

## Versioning rules

- Published tags and release archives are never overwritten.
- **Pre-releases (`v0.1.0-pre.N`):** each new pre-release build (including point fixes after a published pre-release) increments the `pre.N` number.
- **Patch (`0.1.0` -> `0.1.1`):** bug, typo, link, and layout fixes after a release without new features or changes to questions, keys, taxonomy, or scoring rules.
- **Minor (`0.1.0` -> `0.2.0`):** new features, roadmap milestones, or expanded test sets without breaking the core methodology.
- **Major (`1.0.0`, `2.0.0`):** `1.0.0` marks the first independently validated stable release; `2.0.0+` marks breaking changes to schemas, keys, taxonomy codes, or scoring rules.

## Proposed Developer Edition automation

Start with a repeatable Lite run on the same history. Adapters for different memory systems should pass only the conversations and questions to the system under test. The evaluator keeps the keys separate. A machine-readable report should record the scenario version, settings, question IDs, answers and skipped items so developers can repeat the check after memory system changes. A planned local **Evidence Checker** utility will also help users and evaluators cross-check companion replies against local partial or chat-only exports without sending private archives to external services. These tools are not included in this build.
