---
title: CMB User Edition - Checking Memory Against a Chat Export
project: Companion Memory Benchmark (CMB)
type: user-guide
edition: User Edition
status: approved for current use; independent pilot validation pending
version: 0.1
updated: 2026-12-24
author: Nesertes
tags: [cmb, user-edition, export, memory-audit]
---

# Checking Memory Against a Chat Export

English | [Русский](../ru/export-check_ru.md) | [日本語](../ja/export-check_ja.md) | [简体中文](../zh-Hans/export-check_zh-Hans.md)

**Navigation:** [User Edition guide](guide_en.md) · [User Edition overview](../README.md) · [Evaluation methodology](../../methodology/en/evaluation-methodology.md)

This reference guide supplements the [main guide](guide_en.md) for cases where the service has provided an archive or file with your conversation history (HTML, CSV, JSON, or plain text). You can check the companion's replies manually in a browser or use a separate external AI.

---

## 1. Checking manually in a browser (without an external AI)

### Searching the file: the "stem and 3 variants" rule
Before assigning **Invented** just because search (`Ctrl+F`) returned nothing:
1. Search by a **3-5 letter word stem without endings** (`bicycl`, `program`), rather than a full inflected word.
2. Check **2-3 synonyms or spelling variants** (casual phrasing, abbreviations, nicknames, or alternative spellings) and make sure the archive does not contain other files or tabs.
3. Read **5-10 messages around the matched line** - there may be a negation, a joke, role-play, or a later correction nearby.
4. If the search is still empty, but part of the conversation took place by voice or in another channel, mark **Could not check**, not **Invented**.

### Diaries and summaries: separate the character's tone from attributed facts
- The emotional tone or figurative metaphors of **the companion itself** do not count as fabrication if the underlying fact (*who did or did not do what*) matches your words.
- However, if a poetic or expressive wording attributes a new event, cause, or severe state to **you** that never happened (for example, "tired after work" turns into "had a fight with your boss"), record it as **Invented** or **Mixed up**.

### Be careful with dates and timestamps in the export
Before recording a date or time error:
- Check whether the export specifies a time zone (UTC timestamps can shift a late-night chat to an adjacent calendar day) and which date format is used (`04/05` - 4 May or 5 April).
- Keep in mind that the word "yesterday" in an older message refers to the date of that message, not today.
- **Important:** this tolerance applies **only to the technical timestamps of the export itself** (a whole-hour shift or up to 1 minute when seconds are omitted). If the companion itself mixes up the date of an event in its reply or mistakes a version number for a date, that is a real memory error.

### Export format changes between dates
If you received two exports at different times and the second one no longer includes summaries, profile records, channel tags, or individual memory entries, record this as an **observability limitation** (a change in export format or contents), without concluding either user error or how storage works on the server.

---

## 2. Checking with a separate external AI

Do not show the export to the companion being tested - use a separate external AI.

### Privacy and minimal upload
- **Do not upload the entire archive "as is" to a cloud AI.** First unzip it locally and set aside technical files (IP addresses, device IDs, email addresses, login history, payment records).
- For a cloud AI, share only a **trimmed excerpt on the topic being checked**, removing real full names, contact details, and unrelated personal or role-play scenes.
- If you need to check a large file in full without trimming, use a local AI on your own computer (software that runs without sending files over the internet).

### Copy visible text, not raw HTML
Raw HTML code and markup tags take up most of the context window and can confuse an AI auditor. Open the HTML file **in a browser** and copy the relevant section as plain visible text from the page. If stray tags still end up in the text, ask the external AI to ignore them as technical noise.

### The "find evidence first, judge yourself" protocol
Large files (thousands of messages) often do not fit into the context window at once, and an external AI may skip the middle yet confidently claim "this never happened".
1. **Find the relevant passages yourself first** using `Ctrl+F` (or a programmatic file search if your tool supports it) and pass 10-20 surrounding messages around each match.
2. **Search all the way to the end of the export (the last-word rule):** for current status outside role-play, the reference is the user's latest correction, not the first mention. A line inside role-play does not cancel a real-world fact.
3. **Present the material neutrally:** give the external AI only the question, the companion's answer, and the retrieved excerpts, without leading hints such as "I think it lied here".
4. **Assign the final rating from the 6 CMB statuses yourself:** the external AI should return only the list of claims and verbatim evidence quotes. You can assign **Invented** only when you are sure you have checked the entire relevant history; if you searched only an excerpt and found no quote, mark **Could not check**.

### Ready-to-use prompt for an external AI (checking against export excerpts)

> I am checking an AI companion's answer against excerpts from my chat export (CMB User Edition methodology).
>
> Your task is only to find and match evidence, without assigning an overall accuracy percentage or drawing conclusions about a "hidden profile" or the service's internal architecture.
>
> 1. Split the companion's answer into separate verifiable claims.
> 2. For each claim, find supporting or contradicting evidence in the provided excerpts and give a verbatim quote (who spoke, date, and time). Check the excerpts all the way to the end so you do not miss later corrections from the user.
> 3. For each claim, assign exactly one working evidence status:
>    - **Supported by quote** (directly matches a user message or current correction);
>    - **Contradicted by quote** (directly conflicts with the user's words or a later correction);
>    - **Not found in the provided excerpts** (do not call this fabrication - the fact may have appeared in another channel, by voice, or outside the excerpt).
> 4. Account for technical properties of the export: timestamps may be in UTC or local time and without seconds (do not treat a whole-hour shift or up to 1 minute as a contradiction), channel tags may be missing, and stray HTML tags should be ignored. Separate role-play lines from real-life facts.
>
> Below are my question, the companion's answer, and the export excerpts.
