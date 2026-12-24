# Changelog

English | [Русский](CHANGELOG.ru.md)

## Unreleased

## Pre-releases

### 2026-12-24 (v0.1.0-pre.16)

- Added dedicated User Edition export-checking guides in all 4 languages (`user-edition/*/export-check_*.md`) covering manual browser checks (root+variants search, companion tone vs. attributed facts, export timestamp tolerances, schema changes between exports) and external-AI verification (privacy/minimal upload, visible text copy instead of raw HTML, evidence-only lookup prompt, latest non-RP correction).
- Updated all 4 `user-edition/*/guide_*.md` guides: fixed CSR label from "free recall" to "Structured Recall", added notes on repeated starter greetings, observer effect ("the check itself is remembered"), no-export/no-AI habits ("anchor before question", 5-7 item "pocket baseline"), verbal recall vs. behavioral compliance in Question 3, and unverified status of model claims about "system instructions" or memory architecture.
- Updated `methodology/*/evaluation-methodology.md` (§3, §10.10, §13) and `methodology/*/error-taxonomy.md` (`F05 / F07` character biography vs. user conversation, `F13` ASR-to-memory persistence boundary) across all 4 languages (`EN`, `RU`, `JA`, `ZH-Hans`).
- Updated `AGENTS.md` (Rule 10) to standardize 4-language GitHub Release notes with `English` expanded and `Русский`, `日本語`, `简体中文` collapsed by default in `<details>` blocks.
- Linked `export-check_*.md` from `START.html`, all 4 `user-edition/README*.md`, and all 4 root `README*.md` files; switched root status badges to `shields.io/static/v1` query URLs; documented the conditional `v0.2.0-alpha.1` repository split trigger in `ROADMAP*`; updated `CITATION.cff` (`2026-12-24`).

### 2026-12-18 (v0.1.0-pre.15)

- Added support for up to 10 custom questions (`custom`..`custom-10`) in the User Edition web form with confirmation on removing filled cards, dynamic filter counts, auto-switching filters on add, and backward-compatible draft persistence.
- Added Markdown (`.md`) and machine-readable JSON (`.json`, schema `cmb.user-edition.report.v1`) report downloads in all 4 languages (`EN`, `RU`, `JA`, `ZH-Hans`), preserving `category`/`prompt` and emitting `null` for empty fields.
- Replaced preview screenshots with 12 localized 3-panel screenshots across all 4 root `README*` files and added a smooth interactive lightbox gallery to `START.html`.
- Synchronized `user-edition/README*`, `ROADMAP*`, `README.zh-Hans.md` typography, `.gitignore` (`AGENTS.local.md`), and `AGENTS.md` (branch/worktree separation rule).

### 2026-12-18 (v0.1.0-pre.14)

- Added a 6th result option `partial` ("recalled partially" / "вспомнил частично" / "一部のみ記憶していた" / "记住了部分内容") with an amber badge (`res-warn`) across `user-edition/web/index.html` and synchronized all 4 language guides (`user-edition/*/guide_*.md`) and local report templates (`user-edition/*/report-template_*.md`).

### 2026-12-17 (v0.1.0-pre.13)

- Public Pre-alpha is available for independent testing. No separate closed external pilot preceded opening.

- Aligned the Pre-alpha opening plan with GitHub milestones. Independent testing follows opening. Documented the repeatable Developer Edition exam and planned automation.

### 2026-12-17 (v0.1.0-pre.12)

1. Updated READMEs, interface and report screenshots, version labels and Developer Edition guidance.
2. Documented the Room 1 comparison revision after question typography changes.
3. Clarified screenshot permissions, privacy notices and the status of user reports in all four languages. Added DOCX checks for all four languages.

### 2026-12-17 (`v0.1.0-pre.11`)

- Reorganized `README*` (`EN`, `RU`, `JA`, `ZH-Hans`) from problem overview -> two editions -> User Edition launch, added the SHL logo (`assets/shl-logo.jpg`) and streamlined badges (`status`, `licensing`, green `privacy: browser-only`), and standardized scope wording across all sections to AI assistants, chatbots, and companions.
- Removed the planned `18+` / `adult` module label from `README*`, `user-edition/README*`, and `ROADMAP*` (replaced in `ROADMAP*` Stage 4 with non-explicit sensitive-context and boundary scenarios), and replaced the `40-50` / `10-12` questionnaire targets with optional topic-specific question sets by category.
- Pointed JA and ZH-Hans org/support links to localized `Staying-Human-Lab/.github` pages.

### 2026-12-16 (`v0.1.0-pre.10`)

- Updated `tests/form.cjs` rights-notice assertion to cover all 4 languages (`en`, `ru`, `ja`, `zh-Hans`) and bumped pre-release version to `v0.1.0-pre.10`.

### 2026-12-16 (`v0.1.0-pre.9`)

- Added Japanese (`ja`) and Simplified Chinese (`zh-Hans`) localizations translated from the `EN + RU` source pair across `README*`, `START.html`, `user-edition/*` (`README*`, `guide_*`, `mcp-agent_*`, `report-template_*`, `example-report_*`, and `user-edition/web/index.html`), and `methodology/*` (`evaluation-methodology.md`, `error-taxonomy.md`), using the unified language order `English | Русский | 日本語 | 简体中文`.
- Adapted `user-edition/web/index.html` for CJK: added `#ja` / `#zh-hans` (plus `#zh-cn`/`#zh` aliases) hash routing and draft-language validation, CJK font stacks and line-height, CJK punctuation-aware A4 pagination for space-less scripts, and `w:eastAsia` font/language attributes in `.docx` export.
- Updated `AGENTS.md` (4-language sync, CJK localization/glossary rules, CJK punctuation allowance in No Slop) and extended `tests/links.cjs` and `tests/form.cjs` to validate all 4 languages (`en`, `ru`, `ja`, `zh-Hans`), including CJK A4 pagination.

### 2026-12-16 (`v0.1.0-pre.8`)

- Added root `index.html` redirecting to `user-edition/web/index.html` (preserving URL search/hash) so GitHub Pages root `/` never returns 404, added HTTP `.md` link resolution and clearer intro copy to `START.html`, and included `START.html` in `tests/links.cjs`.
- Added bilingual `SECURITY.md` / `SECURITY.ru.md`, updated `CITATION.cff` (`version`, `date-released`, `license`), and documented concise GitHub Release notes rules in `AGENTS.md`.
- Updated `user-edition/web/index.html` and User Edition docs: included the manual self-audit disclaimer in per-card/CSR/MCP copied reports, made `noticeText` neutral and symmetric, added PII-redaction reminders near exports and guides, prevented saved drafts from overriding `#ru`/`#en` URL hashes, added `#ru` to Russian links, expanded `MCP`/`CSR`/`RP` labels and conditional voice-recording wording, and broadened `README*` intros to cover AI assistants, chatbots, and companions.
- Aligned `report-template_*` and `evaluation-methodology` language switchers, clarified source-archive vs. December pilot wording in `error-taxonomy.*`, and removed the pre-public SHA reference from `room-1-pilot-2026-12-07*`.

### 2026-12-16 (`v0.1.0-pre.7`)

- Split the companion/AI-system metadata block in `user-edition/web/index.html` into 6 fields across 2 rows (company/product, companion/assistant name, check date, platform selector, app version, and memory reset date) with backward compatibility for older `f-details` drafts.
- Broadened User Edition hero, guide, and overview wording to cover AI assistants, chatbots, and companions, removed the unclear notification remark from User Edition partial-export tips, and added Staying Human Lab and research-support links to the web form footer (`tests/form.cjs` updated).

### 2026-12-16 (`v0.1.0-pre.6`)

- Added `START.html` directly to the repository root so cloned and downloaded source archives include the offline launcher.
- Changed the `"not used"` label in the user's own fact-confidence dropdown (`user-edition/web/index.html`) to `"not specified"` while keeping the internal key for saved-draft compatibility.

### 2026-12-16 (`v0.1.0-pre.4` .. `v0.1.0-pre.5`)

- Fixed UTF-8 encoding and `<code>.md</code>` formatting in the offline `START.html` launcher and release notes (`v0.1.0-pre.5`).

- Added `#ru` / `#en` hash language selection in `user-edition/web/index.html`, documented SemVer versioning rules in `AGENTS.md` and `ROADMAP`, and improved the offline `START.html` launcher (language switcher, explicit notice that the fictional example questions are not for testing a companion, offline privacy note, and Markdown link hints).
- Split `tests/README.md` into separate English and Russian files (`tests/README.md` and `tests/README.ru.md`), added the one-language-per-file rule to `AGENTS.md`, and simplified offline web-form links in `README*` and `user-edition/README*`.
- Marked English User Edition and methodology translations as approved for current use by Nesertes.

### 2026-12-15 (`v0.1.0-pre.1` .. `v0.1.0-pre.3`)

- The User Edition web form now saves a draft in the browser and restores it when reopened. "Clear all fields" deletes the draft after confirmation.
- Added an optional report byline and profile link. "Your confidence" describes your own recollection and no longer flags a companion error as confident. The preview splits long answers across A4 pages.
- Prepared the local v0.1.0-pre.1 build with a fictional report in English and Russian, automated link and browser checks, and a fix for long answers starting on page two.
- Embedded the MIT notice in the form and downloaded HTML. Reports now identify the CMB and methodology versions, author and CC BY-SA 4.0 terms. Personal answers and the logo are excluded from the materials license.
- Added GitHub Actions CI workflow (`.github/workflows/checks.yml`) to run `tests/links.cjs` and `tests/form.cjs` on pushes and pull requests, removed the outdated private-repository note from the User Edition guides, and tagged `v0.1.0-pre.1`.
- Prepared GitHub Pages delivery (`.nojekyll`, direct web-form links in `README*` and `user-edition/README*`, and automatic resolution of relative `.md` links to GitHub pages when `user-edition/web/index.html` is served over HTTP/HTTPS).
- Prepared `v0.1.0-pre.2`: normalized the browser draft storage key across `/user-edition/web/` and `/user-edition/web/index.html` with safe legacy draft migration, simplified the 4-step instructions with neutral multi-channel and browser-side privacy wording, added partial/chat-only export guidance to User Edition and §13 of the evaluation methodology, noted the planned local Evidence Checker in the roadmap, pinned Playwright in GitHub Actions CI, and added HTTP link-resolution and draft-migration tests to `tests/form.cjs`.
- v0.1.0-pre.3 · Clearing the last field no longer restores an older draft. Clarified that a matching push notification from the same source does not independently verify a claim.
- Updated checkout and setup-node to v6 and switched CI tests to Node.js 24.
- Added a neutral public-sharing reminder (rely on verifiable facts and follow the tested platform's terms) to `guide_en.md`, `guide_ru.md`, and `user-edition/web/index.html`; replaced product-specific references across User Edition, methodology, taxonomy, roadmap, and authorship metadata with general data-export, multi-channel, and voice-input guidance, and removed redundant companion-info placeholders.
- Added a short notice to exported reports (`PDF`, `HTML`, `DOCX`, `Markdown`) in `user-edition/web/index.html` stating that the report is filled in manually without full chat logs and is not verified by SHL/CMB.

### 2026-12-14

- Clarified CMB scope, The Quiet Signal authorship and the terms for code, materials and branding.
- Standard question cards now support editing. Copy and report actions use the current wording.

- Explained how to request a user data export and check responses against conversations and memory records.
- Added an optional memory reset check and guidance on facts shared again and older messenger conversations.
- Required MCP assistants to show the full verbatim text of bracketed questions (`2`, `5`, `6`, `8`) before substitution or skipping, capped `#mcp-response` height with internal scrolling, placed summary export buttons above collapsible report previews with an A4 page-by-page viewer (`Prev`/`Next` + continuous view toggle), and added a product-neutral voice/quota limit warning to `guide_en.md`, `guide_ru.md`, and `user-edition/web/index.html`.
- Recorded the post-pilot User Edition localization plan (`ja` first, then `zh-CN`, keeping `methodology/` and `developer-edition/` in `EN/RU` initially) in [ROADMAP.md](ROADMAP.md) and [ROADMAP.ru.md](ROADMAP.ru.md).

### 2026-12-13

- Kept the entire CSR answer in one field and removed keyword splitting; merged optional custom-question notes into the CSR assessment/comments field and added a recording tip before the prompt.
- Separated MCP into its own independent channel in the [web prototype](user-edition/web/index.html) and made [MCP instructions](user-edition/en/mcp-agent_en.md) self-contained with the exact CSR prompt, questions 1-10, placeholder-substitution rules, local-copy lookup, and single copyable block output.
- Placed companion details above CSR, aligned form fields, combined each question card with inline response, assessment, preview, copy, and clear controls, added `"Filled"` symmetry badges across all sections, and removed the redundant cross-avatar option from manual question contexts.
- Removed draft question 11 from the standard result cards to avoid inverted isolation scoring, replaced it with a separate optional manual memory-transfer note field, and restricted `"Confident error"` highlighting strictly to `mixed-up` and `invented` claims.
- Upgraded the bottom summary report to assemble filled MCP, CSR, question, and memory-transfer sections without mixing channels, adding Staying Human Lab branding, color-coded results, print/PDF layout, standalone HTML export, offline DOCX generation, and escaped Markdown copy.
- Recorded the User Edition synchronization rule in `AGENTS.md` and updated [ROADMAP.md](ROADMAP.md) / [ROADMAP.ru.md](ROADMAP.ru.md) for the upcoming native MCP and manual pilot checks.

### 2026-12-12

- Linked the [web prototype](user-edition/web/index.html) and clarified how to start with one of the 10 guide questions.
- Added optional date and app version details and preserved multiline questions. Switching questions lets you cancel or start a fresh entry without carrying over the previous answer or assessment. Clarified the limits of draft question 11 and the status of the proposed licenses.
- Updated question 2 in both guides and the web prototype to use a topic from your own conversations. Question 6 now distinguishes watching a video from playing a game.
- The local report accepts a summary or the exact first response. The form explains that CMB does not collect answers and that users choose whether to share results.
- Added a separate CSR report. Paste the full response, check the sections detected from headings and record your assessment. Editing sections keeps the original response intact.
- Question and response fields expand with their contents. Standalone [Recording note: ...] lines stay in the original CSR response without being assigned to a confidence section.

### 2026-12-11

- Preserve report inputs and selections when switching between English and Russian in the [User Edition web prototype](user-edition/web/index.html). Start with blank selections and clear all fields when resetting the report.
- Expanded the self-audit integrity notice in [user-edition/web/index.html](user-edition/web/index.html) to warn against cherry-picking isolated long-term recalls and to highlight recurring patterns across independent users.

### 2026-12-10

- Restored `#english` and `#русский` legacy anchor compatibility (with visible links to the Russian files) in `README.md`, `user-edition/README.md`, `developer-edition/README.md`, `developer-edition/evaluator/README.md` and `developer-edition/evaluator/room-1-pilot-2026-12-07.md`.
- Fixed trailing punctuation after a quoted question in `user-edition/ru/guide_ru.md` (`?"` without an extra period).

### 2026-12-09

- Added a static local prototype for User Edition (`user-edition/web/index.html`) with `EN | RU` switching, 4-step guide, 3-level confidence prompt copy button, topic-filtered question cards (including a draft cross-avatar isolation card), a local Markdown report builder and a self-audit integrity notice.
- Added No Slop typography rules to `AGENTS.md` and updated `ROADMAP.md` / `ROADMAP.ru.md` with the prototype status.

### 2026-12-08

- Split root, edition and evaluator bilingual Markdown documents into separate English (`*.md`) and Russian (`*.ru.md`) files with top language switchers, and updated internal cross-references and anchors.
- Credited Google Gemini 4 family assistance in `AUTHORS.md` and `AUTHORS.ru.md`.
- Normalized typography across documentation, guides, methodology and pilot notes (straight quotes and apostrophes, spaced hyphens, regular spaces).

### 2026-12-07

- Added a Developer Edition Lite working draft based on The Quiet Signal, with separate RU/EN histories, questions and evaluator keys for Room 1 and Addendum.
- Added direct links from the root README to the Lite pilot guides and evaluator materials in both languages.
- Highlighted the 10 ready-to-use User Edition questions and documented a first English Room 1 run with evaluator files kept out of the tested system.
- Documented the first local English Room 1 run with Web of Meaning, including the Q07 follow-up. Credited the earlier checks with WoM and its author, Jay R. Martinson. [Pilot notes](developer-edition/evaluator/room-1-pilot-2026-12-07.md) · [Jay R. Martinson](https://github.com/jayrmartinson)
- Aligned Developer Edition evidence references with the independent repository review. Lite uses revision-specific header lines, with checks in both languages and guidance for multiline turns. Standard requires stable turn IDs shared across languages.
- Made the one-question starting point more visible in both README sections. Clarified how to interpret empty CSR sections and report runs with history supplied alongside the question.
- Updated the roadmap status in both languages and linked the local Lite pilot notes.
- Simplified wording in both languages and clarified agent authorization instructions.
- Added a bilingual support page for Staying Human Lab with a Bitcoin Mainnet address and the owner's original PNG QR code. The QR payload was decoded and matched to the confirmed wallet address. The first generated SVG QR file was removed because it encoded a different address. No support details were added to test histories, questions, answer keys, or evaluator files.
- Gave the English and Russian User Edition guides distinct filenames and updated the links.
- Distinguished same-chat and cross-session recall in both guides and in methodology v0.2. Added an optional one-question local report and removed the public coverage matrix from User Edition plans.
- Split both Lite keys into bilingual claims with stable IDs and turn references. Documented two Addendum evidence and scope limits. Checked the first Room 1 pilot report against the available local records.
- Clarified the identity check in QS2-Q01. The evaluator records how the system identifies Vasily across three days and scores his outage behavior separately.

### 2026-12-06

- Project concept and initial research organization established in December 2026.
- Private repository created under Staying Human Lab.
- Initial repository documentation prepared for founder review: bilingual README, authorship, citation metadata, proposed licensing, contribution and agent guidance, roadmap.
- Initial repository documentation committed; English and Russian README sections consolidated into one file with language navigation.
- Added bilingual working error taxonomies (F01-F29); F13 now includes a lexical false-positive entity-recognition subtype. F26-F29 are explicitly marked as methodological extensions based on synthetic The Quiet Signal materials, not end-to-end system findings.
- Added the approved Russian User Edition guide v0.1 and evaluation methodology v0.2, plus working English translations awaiting founder semantic review. Added a bilingual User Edition index and navigation from the root README.
- Added cross-links between the User Edition guides, evaluation methodology, error taxonomy and project overview.
- Full and short questionnaires, the coverage matrix, worked scoring examples and local report template remain in development. The new documents are not claimed to be independently pilot-validated, and no public release is claimed.
- Aligned the English and Russian README sections, including a matching error-taxonomy subsection, parallel project information and licensing details.
- Credited ChatGPT (OpenAI), GPT-6.2 as an AI co-author at project level in AUTHORS.md and README.md, with an explicit statement that this does not constitute legal or academic co-authorship or transfer human responsibility. CITATION.cff continues to identify the human project lead.
- Reviewed and polished the English User Edition guide and evaluation methodology against the approved Russian sources, correcting terminology and natural technical wording. Final project approval remains with Nesertes.
- Clarified recall and claim-grounding counts, CSR denominators, and compatible evidence statuses in evaluation methodology v0.2. Added a four-step quick start to both User Edition guides.
- Linked both editions from the root README and directed User Edition readers to their language version.
- Matched the guide and methodology links in the roadmap to the language of each entry.

The first internal English Room 1 run is complete. Independent validation and a DOI are pending.
