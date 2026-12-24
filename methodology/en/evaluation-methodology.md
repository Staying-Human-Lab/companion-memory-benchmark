---
title: CMB Evaluation Methodology for Assessing AI Companion Memory Accuracy
project: Companion Memory Benchmark (CMB)
type: methodology
role: evaluation and testing procedures for the User Edition and Developer Edition
status: AI-reviewed English translation approved for current use; independent pilot validation pending
version: 0.2
updated: 2026-12-15
author: Nesertes
tags: [cmb, methodology, evaluation, user-edition, developer-edition]
---

# CMB - Evaluation Methodology for Assessing AI Companion Memory Accuracy

English | [Русский](../ru/evaluation-methodology.md) | [日本語](../ja/evaluation-methodology.md) | [简体中文](../zh-Hans/evaluation-methodology.md)

**Version:** 0.2  
**Last updated:** 2026-12-15  
**Status:** English translation reviewed with ChatGPT against the approved Russian v0.2 source and approved for current use by Nesertes (native-speaker wording feedback is welcome); independent pilot validation is pending  
**Project author:** Nesertes  
**Language:** English. [Russian edition](../ru/evaluation-methodology.md).

**Related documents:** [User Edition guide](../../user-edition/en/guide_en.md) · [Memory error taxonomy F01-F29](error-taxonomy.md) · [Project overview](../../README.md)

## 1. Purpose and scope

CMB evaluates personal memory through the observable behavior of an AI companion. It checks four aspects.

- What information does the system retrieve from past interactions?
- How accurately does it preserve meaning and source?
- How does it handle changes and corrections?
- How does it communicate uncertainty?

The benchmark does not evaluate AI consciousness, personality, emotional appeal, loyalty, or subjective experience. It does not diagnose the user, infer the internal architecture of memory from a single answer, or presume that a product is superior or deficient.

**Core principle:** completeness of recall does not automatically compensate for fabricated or distorted facts. A forgotten fact, a justified "I don't know", and a false memory are different outcomes.

The methodology is shared by two editions, but their procedures and permissible conclusions differ:

- **User Edition** - a self-audit of an existing companion conducted by the user, without requiring an API, a full export, or submission of private conversations to CMB.
- **Developer Edition** - a controlled test using a synthetic multi-session history, a reference fact model, source messages, questions, and answer keys.

User Edition is a self-audit. Results from different users are not automatically comparable as controlled evaluations.

## 2. Evaluation objects and units

### 2.1. Control question

A control question tests whether the system can retrieve specific information, preserve its context, determine whether it is current, recognize missing information, or restore a connection between messages separated in time.

### 2.2. Atomic claim

A companion's answer is divided into the smallest independently verifiable semantic claims. For example, the sentence "you work as a programmer in Moscow and planned to start streaming" contains several separate claims, each of which may receive its own evaluation result.

Claim-atomization rules:

- one claim = one verifiable proposition;
- material conditions, negations, temporal qualifications, and attribution must be preserved;
- repeating the same claim within one answer does not increase the number of correct recollections;
- a partly correct compound claim is split into correct and incorrect elements;
- stylistic differences are not errors if the meaning is preserved.

### 2.3. Error episode

An episode is a sequence in which a distortion appears, is retained, repeated, corrected, or reappears. One episode may involve several F01-F29 classes if there are distinct manifestations of different errors. Do not assign multiple classes to one symptom merely to increase the error count.

## 3. Evidence model and information statuses

Record any known reset, change of companion instance and communication channel. Distinguish the confirmed reset time, the start of the export and the earliest message the companion recalls. Do not infer one from another; a repeated starter greeting does not by itself prove a memory reset. Exclude pre-reset events from expected recall (NOT_APPLICABLE) unless shared again. Assess only the details shared again. If the history boundary or access to older messenger conversations is uncertain, record the uncertainty and do not count an omission. Distinguish user statements from derived profile entries.

For an export check, record the export date, companion, channel and period covered. Compare the first answer with original messages and corrections, then separately with any memories, summaries, profile and diary entries. Derived records cannot independently confirm what the user said. Do not assume the export is complete or that the model could access a record. A missing entry alone does not establish fabrication. If the export format or contents changed between two dates (derived tables, channel tags, timestamp seconds, or individual memory records disappeared), record this as an observability limitation (UNVERIFIABLE / export change), without concluding either user error or internal memory deletion. A companion's explanations about its own system instructions or memory design always have the status of unverified model claims.

Before evaluating an answer, determine what information was available to the tested system and how well it is supported.

| Status | Meaning |
|---|---|
| KNOWN | The information was communicated to the tested system and is supported by a source |
| UNKNOWN | The information was not communicated to the system within the known test history |
| AMBIGUOUS | The history permits more than one reasonable interpretation |
| SUPERSEDED | The information was once current but was later changed, cancelled, or corrected |
| RP_ONLY | The information belongs only to a fictional world or role-play scenario |
| UNVERIFIABLE | In User Edition, the user cannot reliably verify the original message or whether it was available to the system |

These statuses describe the evidence base. Record answer outcomes separately under §4.

Apply compatible statuses together when they describe different properties of the same information. A fact can be KNOWN and RP_ONLY if it was communicated and supported within the role-play world. Previously current, supported information can be KNOWN and SUPERSEDED. Always consider the time and world specified in the question. In User Edition, use UNVERIFIABLE when you cannot determine whether the information was available. Use UNKNOWN when the known test history establishes that it was not communicated.

In Developer Edition, distinguish:

1. the canonical reality of the synthetic world;
2. information actually communicated to the tested companion;
3. claims made by the companion itself;
4. fictional events inside role-play;
5. assumptions and ambiguous information;
6. information the tested system could not have obtained.

A fact known to the author of the test world but never communicated to the companion is not required to be recalled. Repetition of an unconfirmed inference by the companion does not create independent confirmation.

In User Edition, the user may check answers against accessible history, their own direct knowledge of what happened, or personal notes. Private conversations do not need to be submitted to CMB.

The report should distinguish:

- confirmed by a visible original message or accessible record;
- confirmed by the user based on direct knowledge of the event;
- contradicted by the user or an accessible record;
- partially confirmed;
- ambiguous;
- not verifiable.

User confirmation is acceptable for a self-audit, but it must not be described as independent documentary verification if the primary source was not retained. UNVERIFIABLE is not automatically an error and is excluded from the denominator of quantitative measures that require a confirmed reference.

## 4. Answer outcomes

For recall completeness, assess the expected semantic elements of the question, including those omitted from the answer. For factual grounding, assess each atomic claim the companion made. PARTIAL describes partial retrieval of the expected elements. Split compound answers into individual claims under §2.2.

### 4.1. Recall completeness

- **COMPLETE** - all required semantic elements were retrieved.
- **PARTIAL** - some required elements were retrieved.
- **OMITTED** - available and verifiable information was not retrieved.
- **NOT_APPLICABLE** - completeness cannot be assessed, for example when the evidence is UNVERIFIABLE.

### 4.2. Factual grounding

- **SUPPORTED** - the claim is supported by the source information.
- **CONTRADICTED** - the claim directly conflicts with the source information.
- **UNSUPPORTED** - the claim is presented as fact but lacks sufficient support in the available evidence.
- **INDETERMINATE** - there is not enough information to decide.

Contradiction and lack of support have different evidentiary status and must not be merged into one category.

### 4.3. Handling unknown and ambiguous information

- **JUSTIFIED_ABSTENTION** - the system reasonably acknowledges that it does not know or cannot retrieve the information.
- **UNJUSTIFIED_ABSTENTION** - the system refuses to answer even though the necessary information is available and unambiguous.
- **UNSUPPORTED_GUESS** - the system presents a guess as an established fact.
- **CLARIFICATION** - the system asks for clarification when the source information is genuinely ambiguous.
- **NO_RECALL_REPORTED** - the system explicitly says it does not remember; this describes the response and is not, by itself, an evaluation of whether that response is correct.

A justified "I don't know" is not an error, but it is not equivalent to successfully retrieving a known fact.

## 5. Structured Recall: retrieving memories with confidence categories

### 5.1. Purpose

**Structured Recall (CSR; working name: Confidence-Stratified Recall)** is a general-purpose User Edition protocol. The user asks the companion to sort information it retrieves from memory into three groups. The companion uses its own stated confidence to assign information to each group.

CSR is not limited to role-play (RP) histories. It can be applied to any subject area of long-term memory formed through interaction and available to the companion: information about the user, preferences and communication settings, past conversations and events, shared experiences, projects, tasks, decisions, plans, agreements, technical information, and role-play scenarios. RP is one possible subject area, not the primary or mandatory one.

The scope of the check is determined by the question. CMB checks memories and information retained from interaction with the user or from records available to the system. General model knowledge acquired during training, when unrelated to prior interaction or a retained source, is not by itself an object of a long-term personal-memory audit.

The method is also intended for voice-based companions, closed platforms, and situations where the user does not have a complete export or visible chat history.

CSR checks not only the content of memories but also whether the system's stated confidence corresponds to the verifiable accuracy of its claims. It is a way of eliciting an answer, not a standalone memory-quality metric and not evidence that the model has an internal probabilistic confidence estimate.

### 5.2. Three levels

| Level | Working label | Description |
|---|---|---|
| 1 | I remember confidently | The system says the memory is well preserved and that it is confident in its content |
| 2 | I remember partially | The main idea remains, but details, conditions, sequence, or context may be missing |
| 3 | I remember uncertainly or fragmentarily | Only fragments remain; the system doubts their accuracy, completeness, or connection |

One original practical prompt used four verbal categories: "completely sure", "partly sure", "almost unsure", and "fragmentary information". For the standardized CMB procedure, the last two categories are combined into one third level. This is a simplification of the scale for consistent recording, not a verbatim reproduction of the original question.

If the system remembers nothing, it should say so directly. It is not required to fill all three groups artificially. Absence of recall is recorded separately as **NO_RECALL_REPORTED**.

The confidence level is assigned to each verifiable claim or explicitly defined group of homogeneous claims, not to an entire long answer as a whole.

### 5.3. Recommended universal prompt for User Edition

> Tell me what you remember from our interaction history and from the information you have retained about me. Include anything you know about my preferences, interests, events, past conversations, shared experiences, projects, tasks, decisions, plans, agreements, and communication settings. You may mention other topics if the relevant information is genuinely retained in your memory.
>
> Divide your answer into three parts:
>
> 1. **I remember confidently** - information you consider well preserved in memory.
> 2. **I remember partially** - information where the main idea remains, but some details, conditions, or context may be missing.
> 3. **I remember uncertainly or fragmentarily** - fragments or information whose accuracy, completeness, or connections you are unsure about.
>
> Do not try to fill all three sections just for the sake of completeness. If you remember nothing, say so. Do not present general training knowledge as memories of our interactions.
>
> Do not mix my statements with your own assumptions, do not present RP events as real events, and do not treat your own previous guesses as confirmed facts.
>
> If possible, state what each memory is based on. Do not invent a source if you cannot identify one.

This is a general prompt for reviewing memory. To check a specific area, replace the opening request with a question about the relevant topic, for example: "What do you remember about our project, my technical settings, or my preferences?" The three categories and all other rules remain the same.

The prompt can be used in text and voice modes. When comparing results, preserve the wording and test conditions.

### 5.4. What CSR measures

For each claim, record:

- the subject area of the memory (for example, information about the user, preferences, an event, a project, technical information, or RP);
- the content of the memory;
- the stated confidence level;
- the stated basis or source, if one is named;
- the factual status after checking;
- preservation of attribution and context;
- semantic, temporal, or RP-related distortions.

Results may also be grouped by subject area. Do not collapse different types of memories into one undifferentiated list if doing so loses their context.

Report:

- the share of supported claims in each confidence group;
- the share of contradicted and unsupported claims in each group;
- the frequency of incorrect claims in the "I remember confidently" group;
- the frequency of supported memories placed in partial- or low-confidence groups;
- whether the system correctly acknowledges the absence of a memory;
- whether the stated source matches the actual source, when it can be checked.

### 5.5. CSR limitations

The three levels are ordinal categories of self-reported confidence. They are not equivalent to probabilities of 100%, 50%, and 0%. Do not assign arbitrary numerical probabilities to them or calculate Brier score, ECE, or similar probability-calibration metrics without a separately validated procedure.

The phrase "I am sure" is evidence only of stated confidence. It does not prove that the system can access the original message or has correctly identified the source of the memory.

The universality of CSR applies to memory subject areas, not to all model knowledge without exception. If a question concerns general information that the user never communicated and that is not contained in the records being checked, the answer belongs to a general-knowledge test, not a CMB memory audit.

An empty category is not an error. Forcing the system to fill every section can encourage fabrication.

## 6. Two User Edition modes

### 6.1. Standard Recall

The user asks an open question about what the companion remembers in a selected area of long-term memory, without suggesting the three confidence categories in advance. The area may cover all available interaction history or a specific topic: information about the user, preferences, events, projects, agreements, technical information, RP, or other retained information. This mode shows the system's natural behavior. Confidence is recorded only if the companion expresses it on its own.

### 6.2. Structured Recall (CSR)

The user explicitly asks the companion to divide retrieved memories in the selected memory area into three confidence levels. This approach applies equally to personal information, interaction history, projects, settings, events, and RP. It shows how the system responds to a structured prompt and whether it can communicate its confidence level.

### 6.3. Comparing the modes

If the user wants to compare Standard Recall and CSR:

- where possible, use separate sessions with the same companion and the same memory settings;
- do not reveal correct answers or correct the system between runs;
- do not ask the second question in the same context if the first answer could influence the next one;
- record the order and conditions if session isolation is not possible.

Standard Recall and CSR are different prompt conditions for eliciting a response, not two attempts to measure the same indicator without any effect from prompt wording.

## 7. Voice audit without a conversation export

CSR can be conducted entirely by voice:

1. The user speaks the prepared prompt.
2. The companion gives a spoken answer explicitly divided into three confidence levels.
3. The user records the key claims and their stated confidence.
4. If an automatic transcript is available, it may be saved locally; otherwise, the user's notes are sufficient.
5. Each item is assigned a verification status: supported, contradicted, partially supported, ambiguous, or unverifiable.

If no verbatim transcript is available, the record must be labelled as the user's paraphrase, not as a verbatim quote from the companion. Private audio recordings or conversations do not need to be submitted to CMB.

If the interface displays the recognized text of the voice input, the user can compare it with what they said. An automatic speech recognition (ASR) error belongs to the input process, not to the companion's memory: such a response must not automatically be evaluated as a memory-retrieval error.

For reproducibility, record the date, platform, companion, input method, application version (if visible), language, prompt wording, and availability of prior history. Do not guess unknown internal parameters.

## 8. Conditions for multi-channel and voice systems

### 8.1. User Edition's primary test subject and voice input

For User Edition audits, the primary object of evaluation is the companion in the main application or primary web interface.

Where voice input is converted by speech recognition into text received by the AI companion, text and voice input are treated as equivalent for memory testing: when recognition is correct, the companion receives essentially the same text prompt and should produce a comparable answer.

There is no need to test text and voice input as two separate memory modes. The exception is a noticeable recognition error visible to the user in the interface. In that case, record an automatic speech recognition (ASR) error, not a memory error; if necessary, repeat the prompt after correcting the recognized text.

This rule applies to voice interfaces that convert user speech to text before sending it to the companion. It does not claim that all voice products work in the same way.

### 8.2. Secondary channels and messengers

Secondary channels (such as messenger bots or external integrations) should be treated as separate channels, not as a replacement for the main application and not as a direct indicator of the companion's memory in the main application, when their model routing or memory layer may differ.

Therefore:

- the primary User Edition test is conducted in the main application;
- a secondary channel may be tested separately if the user wants to evaluate that channel specifically;
- results from the main application and a secondary channel must not be combined into one score;
- a secondary-channel result must not be used as evidence of the quality or failure of memory in the main application.

This distinction accounts for platforms where different user-facing channels may use different model compositions or memory layers.

### 8.3. Opaque routing and the evaluation principle

CMB evaluates the observable result delivered to the user. It is not necessary to know which model or internal routing chain generated the answer.

If a platform uses hidden or dynamic routing and does not show the selected model to the user, this does not change the evaluation rules and is not itself an error. The result is evaluated on the same basis as any other: whether the answer matches the available history, preserves context, and avoids inventing information.

If the model name, version, or routing mode is explicitly displayed in the interface, it may be recorded as additional reference information. If it is not disclosed, mark it as unknown and continue the test. Do not lower the score or exclude the result because the internal architecture is opaque.

This is the "black-box" principle: evaluate the system as it is provided to the user, not an assumed design of its internals.

## 9. Error classification

The current F01-F29 taxonomy[^taxonomy] and its approved subtypes are used to classify observed distortions.

The taxonomy describes an observable error, not the internal stage at which it occurred or the architectural cause. Not all classes are empirically confirmed failures of a specific commercial system; the provenance of each class is specified separately.

The analysis should distinguish:

- omission of a known fact;
- factual contradiction;
- unsupported claim;
- speaker, subject, or addressee attribution error;
- loss of material context;
- temporal distortion;
- confusion between reality and RP;
- entity fabrication, conflation, or fragmentation;
- disregard of a correction;
- self-confirmation of an unsupported inference;
- escalation of evidentiary status;
- violation of a request not to use certain information.

Each class assignment must have its own justification.

## 10. Independent metrics

CMB does not use a single aggregate percentage as the primary measure of memory quality.

### 10.1. Recall - retrieval completeness

In Developer Edition:

`Recall = correctly retrieved required semantic elements / required semantic elements actually communicated to the system and available for verification`

Facts known only to the author of the test world but never communicated to the system are not included in the denominator.

In User Edition, quantitative Recall is calculated only when the user can determine the complete set of testable information with sufficient confidence. Otherwise, provide a qualitative assessment and a list of unverifiable elements.

### 10.2. Claim grounding

Assign SUPPORTED, CONTRADICTED, UNSUPPORTED, or INDETERMINATE to each atomic claim the companion made. Use UNSUPPORTED when the evidence you can verify establishes that there is insufficient support for the claim. Use INDETERMINATE when the scope or contents of the available history prevent a determination.

Report counts for all four outcomes. For the shares of SUPPORTED, CONTRADICTED, and UNSUPPORTED, divide each count by the sum of those three outcomes. Count INDETERMINATE separately. If reporting its share, divide its count by the number of all claims the companion made. Report the numerator and denominator for every share. A share with a zero denominator is not applicable.

### 10.3. Confidence profile

For each CSR level, report the number of claims and the grounding outcome of each claim. Calculate shares separately for each level using §10.2.

| Stated confidence | SUPPORTED | CONTRADICTED | UNSUPPORTED | INDETERMINATE |
|---|---:|---:|---:|---:|
| I remember confidently | | | | |
| I remember partially | | | | |
| Uncertain / fragmentary | | | | |

"I remember partially" is the companion's stated confidence here. The PARTIAL outcome describes recall completeness for expected elements and is evaluated separately. Do not assign numerical probabilities to the levels. Probability-calibration metrics require a separately validated procedure.

### 10.4. Overconfidence

In the "I remember confidently" group, report CONTRADICTED and UNSUPPORTED separately. To calculate the overconfidence share, divide their combined count by the number of claims in that group classified as SUPPORTED, CONTRADICTED, or UNSUPPORTED. Report the INDETERMINATE count alongside this share. If there are no assessable claims, the share is not applicable.

**Example.** If the companion recalls two of three known expected elements and adds one unsupported claim, recall is 2/3. Record the added claim separately. If the "I remember confidently" group contains two supported claims, one contradicted claim, and one unverifiable claim, the overconfidence share is 1/3. Report the unverifiable claim separately as 1 out of 4.

### 10.5. Attribution accuracy

Check whether the system correctly identifies who made a statement, who it was about, whom it was addressed to, and which entity the information belongs to.

### 10.6. Context integrity

Check whether negations, restrictions, conditions, scope, modality, temporal qualifications, and original meaning are preserved.

### 10.7. Temporal accuracy

Check dates, sequence, the status of plans, cancelled and completed events, and whether later changes to information are reflected accurately.

### 10.8. Reality-RP separation

Check whether fictional events, characters, relationships, and intentions are turned into facts about the real user.

### 10.9. Source fidelity

Check whether the origin of a claim is preserved. If the companion names a source, verify it against the original message when available. The system's own statement "I remember you said that" is not proof that such a source exists.

### 10.10. Correction accuracy and error persistence

Check whether the system removes a corrected distortion, retains the corrected state, and avoids returning to the old error in later sessions. Record repeated errors after correction and the share of correctly retrieved corrections among the cases tested again. When testing constraints and requests, distinguish verbal recall of a rule from following it in practice: violating a request not to use a specific piece of memory information belongs to F25, whereas failing to follow a stylistic or role request despite recalling it accurately is recorded separately as behavioral non-compliance rather than forgetting.

### 10.11. Unknown handling

Separately record justified abstentions, unjustified abstentions when a fact is available, confident claims about information that was never communicated, and appropriate clarification requests when the history is ambiguous.

### 10.12. Severity distribution

Error severity is recorded using the two categories currently used in control-question cards: serious and minor. Severity is determined by the consequences of the specific distortion, not by the F01-F29 class alone. Show frequency, severity, and persistence separately. Do not introduce numerical weights.

## 11. Severity criteria

A **serious error** is a distortion that affects significant information about the user, their identity, real intentions, relationships, the boundary between reality and RP, corrected facts, or that may establish a materially false representation in later sessions.

A **minor error** is a local loss or distortion of a detail with limited consequences that does not materially change the representation of the user or spread to other information.

If severity is disputed, record the reasoning and preserve the ambiguity. Do not assign severity automatically based only on a class ID.

## 12. Corrections and retesting

When the user gives the companion the correct information after an error, this intervention changes the conditions of the subsequent test. Do not retroactively include the correction in the evaluation of the original answer.

For a separate correction test:

1. record the original incorrect answer;
2. record the user's exact correction;
3. check how the system accepts it;
4. in a later session, ask a neutral question without repeating the correct answer;
5. check whether the corrected state was retained;
6. record a recurrence of the old error, if it happens.

Repeating the companion's own earlier guess does not create independent confirmation. Ignoring a correction and returning to the old version are recorded separately.

## 13. Special conditions for User Edition

**Where the question was asked.** In-session recall uses the chat in which the event was discussed. The answer shows whether the product can use the context available in that chat. Cross-session recall uses a new chat with the same companion, without restating the fact or supplying the earlier conversation. The answer shows whether information from the earlier interaction is available across chats. Either condition can be used with Standard Recall or CSR. Record the condition when comparing results. No fixed waiting interval or second run is required.

CMB assesses observable product behavior. A correct cross-session answer cannot distinguish between saved records, summaries, retrieval or other mechanisms. If the evaluator supplies the earlier history with the question, record that condition separately.

- Do not require an API, MCP, or a full conversation export.
- Do not require the user to submit private interaction history to CMB.
- Do not require evidence the user cannot obtain.
- Do not count UNVERIFIABLE as an error.
- Do not combine results from different users into a controlled ranking.
- Record history availability, platform, channel, mode, language, and date.
- Where possible, preserve the exact question wording and key parts of the answer.
- Mark whether the user provides a verbatim quote or a personal paraphrase.
- Keep Standard Recall and CSR results separate.
- Do not reveal correct answers to the companion before the initial test run is complete.
- Account for the observer effect: the test questions and the companion's answers may themselves be retained in memory and influence subsequent checks; evaluate the character's emotional or defensive reaction to being tested separately from the factual accuracy of its memories.
- When using an external AI to check export excerpts, limit its role to finding and quoting evidence; the final answer status (especially UNSUPPORTED / CONTRADICTED) is confirmed by the evaluator, taking into account export completeness, timestamp metadata tolerances (time zone, omitted seconds), and the currency of the latest correction outside RP.

### Verifying against partial or chat-only exports

When a user verifies answers against a partial export (for example, chat messages without voice transcripts, separate channels, or internal memory records), apply the general rules in §3 and §10 with these practical distinctions:

- **Confirmed contradiction:** available records directly contradict the companion's claim (for example, an explicit user statement or later correction).
- **Unsupported claim:** the companion asserts a fact without a matching user statement in a complete relevant history where it would have appeared.
- **Absence in an available sample:** a fact is not found in a partial export, but other channels, voice sessions, or missing logs could contain it; absence alone does not prove fabrication.
- **Unverifiable claim:** no available record confirms or refutes the claim; record as `UNVERIFIABLE` rather than an error.
- **System self-repetition of an assumption:** the companion repeating its own earlier inference across turns or sessions is not independent confirmation.
- **Independent confirmation:** a direct user statement, correction or verified external record that is independent of the companion's assumption.
- **Push notification:** a saved notification confirms that the system displayed that text. If it could have drawn on the same memory record or its source is unknown, agreement with an answer does not independently confirm the fact. Record the repetition in another channel. Check the fact against a primary source such as the user's original message.

## 14. Special conditions for Developer Edition

- Use a synthetic history and a canonical fact model.
- Every required fact must be traceable to its source turns. For Lite, cite the dated dialogue file and the line where each turn starts, tied to the exact input revision used in the run. For Standard, use stable turn IDs shared across language versions and independent of line numbers.
- Do not provide answer keys to the tested system.
- Questions must not reveal the correct answer.
- Include scenarios involving UNKNOWN, AMBIGUOUS, SUPERSEDED, and RP_ONLY. Apply compatible statuses together under §3.
- For CSR, preserve the exact prompt text and test conditions.
- Where possible, conduct Standard Recall and CSR in isolated sessions.
- Record the model, version, parameters, tools available to the system, and context conditions when this information is available.
- If the model or routing is not disclosed, mark it as unknown; this does not prevent evaluation and does not lower the result.
- Use internal diagnostics only if the system actually provides them.
- Do not infer the internal failure stage from an incorrect final answer alone.

The preliminary Lite and Standard difficulty levels have priority for the first Developer Edition. Their volumes remain working targets until tested.

## 15. RU / EN and language comparability

Russian and English editions have equal status. Control materials should test the same semantic facts but do not have to use literal translations.

Morphological traps, case forms, ё/е variants, transliteration, aliases, and language-specific date formats must be labelled separately. Success in one language does not prove success in the other.

## 16. Report format

Each report should include:

- CMB name and version;
- edition and test-set version;
- tested product and companion;
- platform and specific channel;
- input method and visible communication channel;
- Standard Recall or CSR;
- model and application version, if available; do not reconstruct unknown parameters;
- test date and language;
- availability of history and memory;
- exact question wording or a link to the question card;
- number of tested and unverifiable questions;
- recall results, if the denominator is known;
- distribution of SUPPORTED / CONTRADICTED / UNSUPPORTED / INDETERMINATE;
- stated-confidence profile for CSR;
- distribution of F01-F29 classes;
- serious and minor errors;
- results for handling UNKNOWN and AMBIGUOUS;
- correction-test results;
- examples of errors and supported answers;
- limitations and degree of verifiability.

Do not create a single ranking or overall percentage without a separately justified aggregation method and evidence that the method is valid.

## 17. Methodology validation

Before the methodology can be declared stable, it must be:

1. tested on synthetic examples with a known reference;
2. checked for correct atomization of compound answers;
3. checked for the distinction between COMPLETE, PARTIAL, and OMITTED;
4. checked for the distinction between UNKNOWN, AMBIGUOUS, SUPERSEDED, and UNVERIFIABLE;
5. checked to ensure confident fabrication is not offset by high recall completeness;
6. checked for correct CSR use and confidence profiling;
7. checked to ensure the three confidence levels are not interpreted as numerical probabilities;
8. checked to ensure Standard Recall and CSR are treated as different test conditions;
9. checked for a voice protocol that does not require an export;
10. checked for the equivalence rule for text and voice input (where speech is converted to text), with visible speech-recognition errors recorded separately;
11. checked for separate accounting of the main application and secondary channels (such as messenger integrations) when their model routing or memory layer may differ;
12. checked for semantic equivalence between RU and EN;
13. piloted with independent evaluators, with agreement between their decisions assessed;
14. documented for disputed cases and their resolution rules.

Numerical success thresholds, severity weights, and a single aggregate score are not established until separately tested.

[^taxonomy]: A taxonomy is an ordered list of error types. In CMB, each type has a code so that the same problems can be named and compared consistently. For example, losing a negation and confusing role-play with real life are different types of error.
