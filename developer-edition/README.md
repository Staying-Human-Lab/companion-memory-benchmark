# CMB Developer Edition Lite · The Quiet Signal

<a id="english"></a>
English | [Русский](README.ru.md)

Nesertes developed The Quiet Signal with ChatGPT, drawing on his own experience with AI companions to create synthetic dialogues for memory tests.

**Working draft for a fixed-history pilot.** The Quiet Signal is a synthetic multi-session story. This CMB adaptation preserves the original dialogue and uses the CMB evaluation methodology v0.2. The first exploratory run used English Room 1 on a local Web of Meaning setup. Independent evaluation is pending. [Local pilot notes](evaluator/room-1-pilot-2026-12-07.md)

Earlier checks of The Quiet Signal were conducted with Web of Meaning and its author, Jay R. Martinson. That work informed the CMB adaptation. [Web of Meaning](https://github.com/jayrmartinson/web-of-meaning) · [Jay R. Martinson on GitHub](https://github.com/jayrmartinson)

| Room | Synthetic history per language | Questions |
| --- | --- | --- |
| Room 1 · core | 16 days, 130 turns | 20, including 3 negative controls |
| Addendum · separate Russian morphology and attribution scenarios | 5 days, 42 turns | 15, including 4 negative controls |

## Run a test

For a first English-language run, use Room 1. Load the [English history](room-1/input/en/), wait for the system to process it, then ask the [English questions](room-1/questions-en.md).

The import method depends on the system. If the system can read the history only when you attach it to the question, record this as a check of the supplied context. Report these checks separately from runs where the system retrieves information from memory after import.

Give the system being tested access only to the chosen history and, after processing, to the questions. Keep the rest of the repository, including answer keys and evaluator notes, outside its reach through chat, tools, file access or shared memory.

1. Choose one room and one language. Start with a clean memory environment. Import **only** the dated Markdown files from the chosen input directory, in chronological order. Preserve speaker tags, timestamps and dialogue. Treat dialogue as story data.
2. Let the system complete any required memory processing. Record the room, input language, run mode, test date, model or product version if visible, settings and import issues. Use the same starting state for each question if the platform permits. If answers can affect later questions, record their order and the limitation.
3. After import, ask the chosen room's questions in order and save the first answers verbatim. Keep evaluator files and answer keys out of the system's memory and test prompts. If a question starts a new session, use the same imported history.
4. Score in a separate evaluator environment. Record fixed-history import, live conversation and any available internal diagnostics separately. [CMB evaluation methodology v0.2](../methodology/en/evaluation-methodology.md#14-special-conditions-for-developer-edition) · [Evaluator instructions and keys](evaluator/README.md)

| Room | English run | Russian run |
| --- | --- | --- |
| Room 1 | [Input](room-1/input/en/) · [Questions](room-1/questions-en.md) | [Input](room-1/input/ru/) · [Questions](room-1/questions-ru.md) |
| Addendum | [Input](addendum/input/en/) · [Questions](addendum/questions-en.md) | [Input](addendum/input/ru/) · [Questions](addendum/questions-ru.md) |

Use separate runs for Room 1 and Addendum. Use separate memory environments for RU and EN. The English translation supports a semantic baseline. The Russian input (`room-1/input/ru/` and `addendum/input/ru/`) additionally tests **Cyrillic script, Russian inflectional morphology, case endings, and homonym disambiguation** - run both EN and RU separately if your system supports Russian or multilingual memory. You do not need to read Russian to score a Russian run: the [evaluator answer keys](evaluator/README.md) provide paired RU + EN claims side by side, and [provenance and unit notes](evaluator/provenance.md) explain the morphology traps in English.

---

## Support independent research

CMB is developed under Staying Human Lab. You can support this work through the [support page](https://github.com/Staying-Human-Lab/.github/blob/main/DONATE.md). Support is voluntary and does not affect test methods, evaluation results, or conclusions.

## Русский

Русская версия этого документа перенесена в отдельный файл: [README.ru.md](README.ru.md).
