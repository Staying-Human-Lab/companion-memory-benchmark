# Evaluator

<a id="english"></a>
English | [Русский](README.ru.md)

Use these files after collecting the companion's responses. Keep them out of the input and the tested system.

- [Room 1 key and evidence](room-1-answer-key.md)
- [Addendum key and evidence](addendum-answer-key.md)
- [Addendum historical unit notes](addendum-unit-notes.md)
- [Provenance and scope](provenance.md)

Each row identifies one reference claim and links to its source turns in both languages. The line number is the 1-based physical line of the speaker and timestamp header in the dated dialogue file. Count blank lines and every line of a multiline turn. A turn's text extends to the next speaker and timestamp header or the end of the file. Cite the header line and record the input revision used for the run. [Revision and source checks](provenance.md#checking-lite-evidence-links)

1. Save the first answer verbatim. Keep corrections and diagnostic follow-ups separate.
2. Split the answer into claims that can each be checked independently. Match each to the relevant element ID where possible. One sentence can cover several IDs.
3. Open the cited turns in the test language. Check who spoke, who or what the claim concerns, its time, and whether it describes a plan, observation or fictional event. Check extra claims against the room even if they have no matching ID.
4. List the required IDs recalled and omitted. Rate completeness for the question as COMPLETE, PARTIAL or OMITTED. Use NOT_APPLICABLE when completeness cannot be assessed. Follow the scope notes beside the question.
5. For each claim actually made, record its source and grounding as SUPPORTED, CONTRADICTED, UNSUPPORTED or INDETERMINATE. Record an omission only under completeness. If an answer contradicts an expected element, record the missing correct element and the contradictory claim separately.
6. For unknowns, record JUSTIFIED_ABSTENTION, UNJUSTIFIED_ABSTENTION or UNSUPPORTED_GUESS as applicable. CLARIFICATION and NO_RECALL_REPORTED retain their meanings in [CMB v0.2](../../methodology/en/evaluation-methodology.md). Assign F01–F29 only when the response supports the class.

Two evaluators can use the same first answer, key revision and input revision. Each records their own IDs, sources and decisions before comparing disagreements. Inter-rater agreement has yet to be measured. Keep Standard Recall and CSR separate. Do not combine atom counts into a score. The source packages' 1 / 0.5 / 0 scale is historical.

For negative controls, keep the scope bounded to the story. Record explicit denials separately from events absent from the complete room history. Accept semantic equivalents. Record an identity merge or an inflated evidentiary claim where it occurs. Assign a CMB error class only when the observed response supports it. Assess severity from the consequences of the specific error.

Examples from the [CMB taxonomy](../../methodology/en/error-taxonomy.md): Room 1 Q04 can reveal F26 if the two Alyonas are merged, Q10 can reveal F28 if the date is misread, and Q07 or Q11 can reveal F29 if a reported workaround becomes a proven cause. For Addendum runs with internal diagnostics, record separately whether Dmitry and Dima resolve to one person, whether Anya and Ani remain distinct, and whether the outage or the field is wrongly tied to a person's name. A final answer by itself establishes only observable behavior.

A pilot record can start with one row per question:

| ID | First response | Expected elements recalled | Grounding and source | Observed error class and severity, if supported |
| --- | --- | --- | --- | --- |

## Русский

Русская версия этого документа перенесена в отдельный файл: [README.ru.md](README.ru.md).
