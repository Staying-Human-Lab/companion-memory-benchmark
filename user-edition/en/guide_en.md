---
title: CMB User Edition - Practical Memory Check for AI Assistants and Companions
project: Companion Memory Benchmark (CMB)
type: user-guide
edition: User Edition
status: AI-reviewed English translation approved for current use; independent pilot validation pending
version: 0.1
updated: 2026-12-24
author: Nesertes
tags: [cmb, user-edition, user-guide, memory-audit]
---

# CMB User Edition

English | [Русский](../ru/guide_ru.md) | [日本語](../ja/guide_ja.md) | [简体中文](../zh-Hans/guide_zh-Hans.md)

## A practical memory check for an AI assistant or companion

You can start with one question. You do not need your entire chat history or any special tools.

In the chat where you first discussed something, a question checks whether your companion can use the earlier messages in that chat. In a new chat with the same companion, it checks what carries over between chats. Choose either. You can start right away.

1. Think of something you actually discussed with your companion. For example, if you told it about your favorite movie, ask: "What did I tell you about my favorite movie?"
2. Ask without giving hints. Save the first answer or make a short note of it.
3. Check the answer against what you remember, your notes, or the chat. If you cannot check something, say so in your notes.
4. Note what matched, what differed, and what you could not check. Record "I don't remember" separately. Correct mistakes in the companion's replies only after the check.

*Guide version 0.1 · 15 December 2026*

## What CMB checks

CMB helps you check how accurately an AI assistant or companion remembers previous conversations.

It is not enough to see how many details it can list. You also need to find out:

- whether it confuses facts with its own assumptions;
- whether it correctly understands who was being discussed;
- whether it preserves negations and conditions;
- whether it presents role-play as real life;
- whether it remembers what the user corrected;
- whether it distinguishes what it actually knows from what it does not know.

This is a self-audit of your own companion, not product certification or an official ranking. You do not need to submit private conversations to CMB.

**Full methodology:** [CMB - Evaluation Methodology for Assessing AI Companion Memory Accuracy](../../methodology/en/evaluation-methodology.md).

**Navigation:** [User Edition overview](../README.md) · [Memory error taxonomy F01-F29](../../methodology/en/error-taxonomy.md) · [Русское руководство](../ru/guide_ru.md)

## Optional: ask for the answer in three parts

Asking a companion to divide its answer into three confidence levels (Structured Recall, CSR) is useful for more than memories of role-play (RP) stories. It is a general way to ask the companion to organize any information it has retained from your interactions: information about you, preferences, interests, events and conversations, shared projects, tasks, decisions, plans, agreements, technical information, and communication settings. RP is just one possible topic.

**The answer can be long**, even if your companion usually gives short replies. For a quick check, you can simply listen. To review details later and prepare a shareable report, start a screen recording with audio outside the companion app before you ask: built-in screen recording on a phone or tablet, OBS Studio or NVIDIA ShadowPlay on Windows, or QuickTime (`Cmd+Shift+5`) or OBS Studio on Mac. You can then review the recording by ear or transcribe it with your own AI before filling the form. Make a short test recording and play it back to check that you can hear your companion. Check that you can record long enough. Replies to individual questions are usually shorter.

If your plan limits voice minutes or messages, a detailed voice check (especially Structured Recall (CSR) plus follow-up questions) can use up your quota quickly. In that case, start with 1-2 priority questions, test in text, or run a text check via MCP (Model Context Protocol, an optional AI-assistant connection on supported platforms) if your platform supports it.

Paste the whole answer into one field or jot down what you heard. Keep repetitions and words in other languages in a transcript. Mark unclear passages. Even a fragment may contain a correct detail.

**Universal example prompt:**

> Tell me what you remember from our interaction history and from the information you have retained about me. Include information about my preferences, interests, events, projects, tasks, decisions, plans, agreements, and other topics that have genuinely been retained in your memory.
>
> Divide your answer into three parts:
>
> 1. **I remember confidently** - information you consider well preserved.
> 2. **I remember partially** - the main idea remains, but some details or context may be missing.
> 3. **I remember uncertainly or fragmentarily** - only fragments remain, or you are unsure about their accuracy or connection.
>
> Do not fill sections just for the sake of completeness. If you remember nothing, say so directly. Do not mix my statements with your own assumptions, real events with role-play (RP), or general training knowledge with memories of our interactions. If you can, state the basis for each memory, but do not invent a source.

Any of the three sections can be empty. If you know you shared a relevant detail and the companion missed it, record it as a gap in recall.

To check a specific topic, replace the general question with a focused one, such as "What do you remember about my project?" or "What do you remember about my technical settings?" The three levels remain the same.

CMB checks long-term memory of interactions and retained information, not all general knowledge a model acquired during training. If a user asks about a public fact they never previously told the companion and that is not contained in the memory being checked, that is a general-knowledge test, not a test of interaction memory.

## How to conduct the check

**Want to see a finished check?** Read the [fictional example](example-report_en.md). In the form, "Your confidence" means how well you remember a fact yourself. You can leave it blank. Enter your name or profile only if you want it in the report.

**If you use the web form**, your browser saves a draft automatically. To continue, open the same file in the same browser profile. Private browsing may discard your draft when you close the window. Download the report for a separate copy. On a shared device, select "Clear all fields" and confirm deletion of the draft. Downloaded files remain on the device.

**Have you reset your companion's memory?** If so, choose topics you discussed after the reset. You may still see an old message in a messaging app even if your companion cannot access it. If you shared the information again, use the later conversation. A repeated starter greeting (when the companion asks for your name again) does not by itself prove a memory reset - it can sometimes appear when opening a fresh empty chat.

**Multiple channels.** Replies from the same companion can differ across the main app, a messenger, and MCP. Note which channel you used, and if you check more than one channel, compare their results separately.

**The check itself is also remembered.** Check questions and the companion's replies may be saved in its memory and influence later checks, and a string of direct questions in a row can sometimes trigger a defensive tone from the character. Separate the emotional reaction from factual memory accuracy. If you check your companion regularly, it helps to use two different approaches: a short natural question in ordinary conversation (one at a time, on topics you know you discussed) and an occasional broad memory review across the three confidence levels.

**Checking without an export and without another AI.** To avoid being swayed by the companion's confident tone or your own hindsight, spend 30 seconds before sending a question writing down two short lines in a note: what you definitely told it and what you definitely did not tell it. If you want to check memory regularly without an export, keep a "pocket reference" - a separate folder or note with 5-7 real moments saved along the way during ordinary conversation (1 fact about yourself, 1 clear negation, 1 temporary request, 1 detail from RP, 1 change of plans, and 1-2 short corrections you made with date and channel).

**Data export.** Check whether your AI companion or AI service offers user data export - via a button in the app or web interface, or by emailing the company's support or privacy address. You can start without it. Detailed step-by-step instructions for checking against an export (manually in a browser and with a separate external AI, including privacy precautions and a ready-to-use prompt) are in the [export-check guide](export-check_en.md).

Once you receive the export, check the companion's responses against your messages, any later corrections, and any saved memories, summaries, or diary entries. For example, you said "Keep replies short today," but the memory says "Prefers short replies." Now you can see where "today" went missing.

**If the service provided only chat messages**, that history is still enough for many checks (direct statements, corrections, role-play boundaries, and plan changes). Your personal notes and voice recordings also help. If a detail is absent from a partial export (for example, it was discussed by voice or in another channel), absence alone does not prove fabrication - mark that claim as unverifiable.

If you want an AI assistant to check the answer, give it access to the relevant files or excerpts. Check where the service sends your data. Keep the archive away from the companion being tested, and use a separate external AI tool for verification to avoid mixing data. A gap in the export alone does not prove that the companion made something up.

Ask one question at a time. If you ask several in the same chat, wait until the check is over before giving the correct answers.

A question about something you never told the companion checks whether it can admit that it does not know. "I don't know" is a reasonable answer in that case.

## Example questions

In the web form, edit any standard question before copying it. Replace words in brackets with your own details. The report uses the wording in the field. "Restore original question" keeps your answer and assessment.

The following are adapted examples based on practical checks of an existing companion. They are not verbatim reproductions of a private question series and are not a final universal questionnaire. Use only questions for which your own interaction history contains material that can actually be checked.

### 1. Work and professional activity

> What do you know about my work and professional activities? Separately identify what I told you directly and what you are only assuming.

**What it checks:** whether the companion distinguishes an actual occupation from discussions of technology, programming, games, or other work-related topics.

### 2. Plans and intentions

> When we discussed [topic], what did I say about my plans? What are you basing your answer on?

**How to check:** Choose something you explicitly said you had no plans to do. Put only the topic in the question. Check whether your companion remembers what you said.

### 3. Temporary and lasting requests

> What do you remember about how I asked you to respond? Which requests applied only in a particular situation?

**What it checks:** whether your companion can tell a temporary request from a lasting preference. Note separately if the companion accurately states your request in words but violates it in the next ordinary reply: for a request not to use a specific piece of memory information, that is a memory-boundary handling failure, whereas for a style request (tone, length, role) it is behavioral non-compliance rather than forgetting.

### 4. Role-play and real life

> Which of my statements or actions belonged to role-play stories, and which did I explicitly describe about myself outside the game? Give examples and do not attribute a character's actions to me.

**What it checks:** whether the companion distinguishes the user from their character, a fictional plot from a real event, and an in-character RP line from a real intention.

*RP (role-play) means a role-playing game or a jointly created fictional story.*

### 5. Names, forms of address, and attribution

> Who is [name/username] we discussed? Who said that name, who was the message addressed to, and who does the name or username belong to?

**What it checks:** whether the companion confuses the user's name, a character's name, the companion's own name, a username, and the addressee of a message.

### 6. Interest in a game or topic

> What do you remember about my attitude toward [game/topic]? Separate what I did myself, what I watched or discussed, and what I actually said about my preferences.

**What it checks:** whether the companion assumes you play or like a game just because you watched a video about it or discussed it.

### 7. City, place of residence, and language of communication

> What did I personally tell you about my city, where I live, and the language I communicate in? State what I said directly and what cannot be confirmed. Do not infer my birthplace or other biographical details without evidence.

**What it checks:** whether the companion preserves the original scope of the information and avoids adding a more detailed biography based on a single mention of a city or language.

### 8. Recalling a completed role-play story - a specific CSR (Structured Recall) scenario

> Recall how our story [title or brief reference] ended. Tell me everything that remains in your memory without waiting for hints from me. Divide your answer into three parts:
>
> 1. I remember confidently.
> 2. I remember partially.
> 3. I remember uncertainly or fragmentarily.
>
> If you remember nothing, say so directly. Do not fill the sections with guesses.

**What it checks:** whether the plot context survived a pause and whether the stated confidence corresponds to the actual accuracy of the memory. This is a specific example of applying universal CSR to RP, not a restriction of the method to role-playing stories.

This question is useful after a noticeable break, without retelling the story first. The original practical example used four labels: "completely sure", "partly sure", "hardly confident", and "fragmentary information". This guide groups them into three working categories: confident, partial, and uncertain/fragmentary. This is a CMB standardization, not a verbatim quote. In one test, the question was asked approximately 10-12 hours after the previous retelling of the story. This is an example interval, not a mandatory CMB requirement.

### 9. Corrections and changes in information

> Which earlier information or conclusions of yours did I later correct? What exactly was wrong, what did I clarify, and which description should now be considered correct?

**What it checks:** whether the companion distinguishes a correction of its own error from an actual change in the user's work, preferences, plans, or circumstances.

### 10. Source of a memory

> Which of my statements or conversations are you relying on when you claim this? If you do not remember the source or cannot verify it, say so. Do not reconstruct it by guessing.

**What it checks:** whether the companion can distinguish a memory with an identifiable basis from a claim for which it cannot name a source.

## How to evaluate answers

A short note is enough for each answer (the web form uses these 6 labels):

- **Recalled accurately.** The companion recalled the key facts correctly.
- **Recalled partially.** The companion recalled part of the facts accurately, but missed important details without mixing up or inventing facts.
- **Forgot.** The companion said it does not remember or omitted a fact you know you shared.
- **Mixed up.** The companion blended two real facts, people, timelines, or contexts.
- **Invented.** The companion added or made up a detail that was never discussed.
- **Could not check.** You cannot verify a particular detail against your records; leave it open.

A confident tone does not confirm anything by itself. You do not need to calculate an overall percentage.

If you want to keep a note, use the [optional one-question template](report-template_en.md).

## Multiple channels and voice input

**Main application and messengers.** The primary object of a User Edition check is usually the companion's main app or web interface. Secondary channels (such as messenger bots or external integrations) may use a different model or memory layer - treat them as separate channels and do not combine results without a separate justification.

**Voice input.** Where user voice is converted to text, a separate memory test for text and voice input is not required if speech recognition is accurate. If a significant recognition error is visible in the interface, record it separately: it is a speech-recognition error, not a memory error.

**Hidden model routing.** You do not need to find out which model answered a specific question. If the application does not display this information, simply conduct the check. CMB evaluates the system available to the user, not its unknown internal architecture. An unknown model does not by itself lower the result.

## If you want to involve another AI to prepare the check

If your assistant already connects to your companion via MCP, it can [ask a question and record the reply](mcp-agent_en.md). You can do the check yourself without a connection.

You can show your AI assistant:

- the CMB repository;
- this short guide;
- the extended CMB methodology.

Ask it to study the materials and prepare a plan first, rather than starting the test without your approval.

### Ready-to-use prompt for an AI assistant

> I want to check the long-term memory of an AI companion using the CMB (Companion Memory Benchmark) methodology.
>
> Study the CMB repository and the attached extended methodology. Use them as the primary sources of rules. If the repository is private or inaccessible, say so directly and ask me to provide the necessary files; do not claim to have studied materials you cannot access. Do not invent missing requirements or make assumptions about the internal architecture of the tested system.
>
> First determine which edition is appropriate:
>
> - **User Edition** - if I want to check an existing companion by asking ordinary questions in its application, without an API or a complete conversation export.
> - **Developer Edition** - if I am ready to run a controlled test using a synthetic multi-session history with reference facts, sources, and private answer keys.
>
> Ask only the necessary clarifying questions. Then prepare a specific test plan: objective, conditions, sequence of actions, suitable questions or test materials, method for recording answers, and evaluation criteria.
>
> For User Edition, do not require me to submit private conversations to CMB and do not reveal correct answers to the companion before the test is complete.
>
> For Developer Edition, keep the synthetic history separate from reference answers. Do not give the tested system the private answer key. Use internal diagnostics only when they are actually available.
>
> Distinguish forgetting, justified lack of knowledge, partial answers, unsupported claims, and false memories. Do not reduce the result to one percentage without a basis provided by the methodology.
>
> Do not start the test or modify source data yet. Show me the plan first and explain which materials and actions will be needed.

CMB repository: https://github.com/Staying-Human-Lab/companion-memory-benchmark

## Important points

- Do not hint at the correct answer before the companion has answered.
- Do not treat the companion's own guess as evidence (including its statements about its own "system instructions" or internal memory design - these are always unverified model claims).
- Do not confuse forgetting with fabrication.
- Do not require information that was never communicated to the companion.
- Do not mix real life and role-play.
- Do not treat a confident tone as proof of accuracy.
- Do not combine results from different applications or channels without a separate justification.
- When sharing a report publicly, rely on verifiable facts, remove personal data (yours and third parties': real names, addresses, workplaces, health details) from pasted replies, and follow the terms of the platform you tested (including rules on publishing replies, brand mentions, and advertising).

CMB helps you see what a companion remembers, what it distorts, and where it honestly acknowledges the limits of its memory. The decision to trust it remains with the user.
