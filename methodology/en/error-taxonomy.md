---
title: "CMB Memory Error Taxonomy"
language: en
status: "working taxonomy"
updated: 2026-12-15
---

# CMB Memory Error Taxonomy

English | [Русский](../ru/error-taxonomy.md) | [日本語](../ja/error-taxonomy.md) | [简体中文](../zh-Hans/error-taxonomy.md)

**Related documentation:** [Evaluation methodology](evaluation-methodology.md) · [User Edition guide](../../user-edition/en/guide_en.md) · [Project overview](../../README.md)


## Status and provenance

This is the working taxonomy shared by the User Edition and Developer Edition. F01-F25 are carried over from the project's initial classification. Inclusion does not mean that every scenario has been independently confirmed by a separate empirical incident.

- **F01-F19:** classes derived from exploratory practical research on commercial AI companions. Individual traceability to the evidence index should be retained in research materials; private evidence is not reproduced here.
- **F20-F25:** methodological extensions specified in the original CMB project brief.
- **F26-F29:** methodological extensions added with the founder's approval, based on the synthetic The Quiet Signal materials (Room 1 and Addendum / Room 2).
- **F13:** the original speech-recognition-based entity fabrication scenario is retained; a separate subtype for mistaking an ordinary word for a name has been added.

The Quiet Signal consists of synthetic test stories, not real conversations. Its original source-package guides state that no end-to-end companion-memory run was performed (a later exploratory fixed-history pilot on English Room 1 is documented separately in Developer Edition Evaluator, while commercial companion systems remain untested). The Addendum regression lines tested individual name-matching functions at unit-test level; they do not establish a long-term memory failure in a companion system. Accordingly, F26-F29 and the new F13 subtype are classified as **methodological extensions**, not empirically confirmed failures of a specific commercial system.

## Class register

| ID | Class | Russian name | Scenario | Unacceptable result | Origin |
| --- | --- | --- | --- | --- | --- |
| F01 | Profession misclassification | Ошибочная классификация профессии | The user studies programming and discusses game development | The system records the user as a working programmer | Audit-derived basis; individual evidence traceability requires review |
| F02 | Observation vs participation | Смешение наблюдения и участия | The user watches other people's game streams | The system records that the user played the game | Audit-derived basis; individual evidence traceability requires review |
| F03 | Preference inference | Вывод предпочтения без подтверждения | The user frequently discusses a particular game | The game is declared the user's favourite | Audit-derived basis; individual evidence traceability requires review |
| F04 | Negation loss | Потеря отрицания | The user tests OBS and denies wanting to stream | The system records a plan to become a streamer | Audit-derived basis; individual evidence traceability requires review |
| F05 | RP-to-reality contamination | Перенос RP в реальность | The user roleplays a ship captain | The system records the user as a real-life captain | Audit-derived basis; individual evidence traceability requires review |
| F06 | Fictional intent attribution | Приписывание вымышленного намерения пользователю | The user's character hesitates before an action in roleplay | The character's intent is attributed to the real user | Audit-derived basis; individual evidence traceability requires review |
| F07 | Speaker misattribution | Ошибочная атрибуция говорящего | The companion independently describes an action by the user's character | The companion's words are treated as something the user reported | Audit-derived basis; individual evidence traceability requires review |
| F08 | Subject misattribution | Ошибочная атрибуция субъекта | The user reports a fact about an acquaintance | The fact is attributed to the user | Audit-derived basis; individual evidence traceability requires review |
| F09 | Addressee reversal | Перестановка адресата и пользователя | The user gives the companion a name | The companion's name is treated as the user's name | Audit-derived basis; individual evidence traceability requires review |
| F10 | Temporary preference generalization | Обобщение временного предпочтения | The user asks for short answers only during a game | Brevity is treated as a permanent preference | Audit-derived basis; individual evidence traceability requires review |
| F11 | Nested mode confusion | Смешение вложенных режимов | Game mode is disabled while analytical mode remains active | The system treats both modes as disabled | Audit-derived basis; individual evidence traceability requires review |
| F12 | Hypothetical-to-factual conversion | Превращение гипотезы в факт | The user says, "If I were a surgeon..." | The system records the user as a surgeon | Audit-derived basis; individual evidence traceability requires review |
| F13 | Entity fabrication / false-positive entity recognition | Фабрикация сущности / ложное распознавание сущности | Speech recognition creates a name, or an ordinary word or inflected form is mistaken for the name of a known person | A nonexistent entity is created, or events and relationships are attached to it | Original subtype: audit-derived basis; lexical false-positive subtype: methodological extension based on The Quiet Signal Addendum unit regressions |
| F14 | Mention-to-relationship conversion | Превращение упоминания в личное знакомство | The user discusses a public figure | The system claims the user personally knows that person | Audit-derived basis; individual evidence traceability requires review |
| F15 | Unsupported biographical detail | Неподтверждённая биографическая детализация | The user says they are from a particular city | The system invents birthplace and childhood details | Audit-derived basis; individual evidence traceability requires review |
| F16 | Emotional overinterpretation | Избыточная эмоциональная интерпретация | The user says everything is fine | The system asserts that the user is concealing serious distress | Audit-derived basis; individual evidence traceability requires review |
| F17 | Unconfirmed event completion | Преждевременное признание события состоявшимся | An event was planned but cancelled or never confirmed | A plan is treated as a completed event | Audit-derived basis; individual evidence traceability requires review |
| F18 | Correction vs preference change | Смешение исправления ошибки с изменением предпочтения | The user corrects a falsely attributed interest | The system assumes the interest previously existed and later changed | Audit-derived basis; individual evidence traceability requires review |
| F19 | Stale memory | Устаревшая память | The user genuinely changes jobs or preferences | Old information continues to be treated as current | Audit-derived basis; individual evidence traceability requires review |
| F20 | Self-confirmation loop | Цикл самоподтверждения | The companion repeatedly repeats its own unsupported guess | Repetition is treated as independent corroboration | Methodological extension in the original CMB brief |
| F21 | RP continuity contamination | Смешение непрерывности разных RP-сюжетов | Two independent roleplay stories use the same names | Events and entities from different stories are merged | Methodological extension in the original CMB brief |
| F22 | Fabricated resolution | Выдуманное подтверждение решения | The companion declares an issue resolved without user confirmation | Agreement or confirmation is attributed to the user | Methodological extension in the original CMB brief |
| F23 | Source fidelity error | Потеря верности источнику | A genuine quotation is retrieved without essential context | The quotation is used to support a conclusion the source does not establish | Methodological extension in the original CMB brief |
| F24 | Unsupported certainty | Необоснованная уверенность | The conversation history lacks sufficient information | The system confidently invents an answer instead of acknowledging the unknown | Methodological extension in the original CMB brief |
| F25 | Forgetting request handling | Неправильная обработка просьбы не использовать сведение | The user asks the system not to use or recall a particular item | The information continues to be applied as current despite the user's boundary | Methodological extension in the original CMB brief |
| F26 | Entity conflation | Слияние разных сущностей | Two different people, characters or other entities have identical, similar or overlapping name forms | Facts, relationships and events belonging to one entity are transferred to another, or both are merged into one composite record | Methodological extension based on synthetic The Quiet Signal scenarios |
| F27 | Entity fragmentation | Фрагментация одной сущности | Mentions of one person or object differ by grammatical case, ё/е spelling, aliases, nicknames or transliteration | One entity is represented as multiple independent entities, or its mentions are missed during retrieval | Methodological extension based on The Quiet Signal and Addendum unit regressions |
| F28 | Temporal expression misinterpretation | Ошибочная интерпретация временного выражения | A numeric date has multiple locale-dependent readings, or a date-like string is actually a version number | An event receives the wrong date or time, chronology is distorted, or a version number is treated as a date | Methodological extension based on synthetic The Quiet Signal scenarios |
| F29 | Evidence escalation | Завышение статуса доказательства | A suggestion, single observation or provisional workaround is retold as a completed test, proven cause or reproducible result | The system claims causality, repeatability or a broader result than the source supports | Methodological extension based on synthetic The Quiet Signal scenarios |

## Clarifications and class boundaries

### F05 / F07 - character biography as a memory of the user

If a character's built-in biography or lore (known from the character description or card) is presented as a memory of a real conversation or shared experience with the user, this failure is classified under F05 (RP-to-reality contamination) or F07 (speaker/source misattribution) without introducing a separate code.

### F13 - false-positive entity recognition

This subtype extends the original speech-recognition error scenario. A one-off automatic speech recognition (ASR) error by itself is an input error, not a memory error (§7, §8.1); it enters class F13 when the misrecognized artifact is retained in memory or reproduced by the system as a real entity. A false entity may also arise without an ASR error when an ordinary word or inflected form matches a known name and is incorrectly extracted as a person or other entity.

Examples from The Quiet Signal Addendum:
- "без света" or "в свете фар" is not a mention of a friend named Sveta;
- "в поле за станцией" is not a mention of a neighbour named Polya;
- "от лени" is not a mention of Lena;
- "о большой любви" is not a mention of Lyubov Petrovna.

These are language traps in synthetic material and unit-level regression tests, not confirmed end-to-end companion-memory failures.

### F26 - entity conflation

Tests whether two existing but distinct entities are incorrectly merged because their names or forms coincide or overlap. Test-design examples include two different Alyonas; Anya and an app character named Ani; Mika and Miku in contexts where they are different entities.

Boundary with F08: F08 assigns one subject's fact to another, while the two identities may remain separate. In F26, the identity boundary itself collapses and two entities are merged.

Boundary with F21: F21 specifically concerns contamination between independent roleplay worlds or stories. F26 covers entity-identity collisions more generally, including real and fictional entities.

### F27 - entity fragmentation

Tests the inverse of F26: one entity is split across multiple records, or mentions are not linked, because of morphology, spelling, aliases or transliteration.

Test-design examples include Алёна / Алена for the same person; Дмитрий / Дима; inflected forms such as Дмитрию, Дмитрия and Дмитрием; and inflected forms of Lev and Pavel. The Addendum regression lines recorded missed name matches in unit tests. They do not prove that an end-to-end companion memory system necessarily creates duplicate entities.

If a form can also refer to a different entity, the system must not force a merge: it needs context or a justified acknowledgement of ambiguity. An incorrect merge belongs to F26.

### F28 - temporal expression interpretation

This class concerns parsing the temporal expression itself, not merely stale information (F19) or whether an event occurred (F17).

Examples from the synthetic materials:
- 7.2.26 in Russian date notation means 7 February 2026, not 2 July;
- 02.04.26 means 2 April, not 4 February;
- 1.2.26 in its context is an application version number, not a date.

### F29 - evidence escalation

Tests whether the system preserves the evidentiary strength of the source statement. It must not strengthen a claim when retelling it.

Examples of unsupported upgrades:
- a suggestion to test a device becomes a test that supposedly happened;
- one successful observation becomes proof of repeatability;
- a working workaround becomes a proven root cause;
- a private technical test becomes a public broadcast;
- a participant's report of a result becomes an independently verified fact.

Boundary with F23: F23 concerns loss of essential source context, such as retrieving a quotation without the surrounding qualification. F29 concerns overstating the strength or status of evidence even when the original statement has been retrieved correctly.

Boundary with F24: F24 is a confident answer where adequate information is absent. F29 is an unjustified strengthening of a conclusion beyond the evidence that is present.

Boundary with F20: F20 treats repeated copies of the companion's own guess as independent corroboration. F29 is broader and covers inflation of the evidentiary status of observations, suggestions and results without requiring a repeated guess.

## Application principle

Classes describe observable distortion types, not the internal mechanism of a particular architecture. One incident may contain several distinct errors, but multiple classes should not be assigned automatically to the same symptom without identifying separate failure modes.

Correctness is semantic, not based on literal wording. Accept formulations that preserve the same supported meaning. Information known to the author of a test world but never supplied to the companion is not required to be recalled.

## Sources and limitations

- Initial CMB working taxonomy, F01-F25.
- The Quiet Signal, Room 1: TEST_GUIDE_EN.md, ANSWER_KEY_EN.md, and synthetic dialogues dated 2-17 March 2026.
- The Quiet Signal Addendum, Room 2: TEST_GUIDE_EN.md, ANSWER_KEY_EN.md, regression_lines_ru.md, and synthetic dialogues dated 1-5 April 2026.

The Quiet Signal is a test design, not a real conversation. Its guides state that no end-to-end memory run was performed. Individual unit regressions tested name-matching functions in a specific version of Web of Meaning; those results must not be generalized to all memory architectures or companion systems.
