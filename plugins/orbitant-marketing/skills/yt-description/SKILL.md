---
name: orbitant-yt-description
description: |
  YouTube title and description generator for Orbitant videos: Knowledge Sharing (KS)
  sessions and Asteroids. Takes a session transcript (.vtt or plain text) and produces
  one title plus a bilingual, SEO-optimised YouTube description, built around a
  positionable keyword placed in a varied opening hook, concise non-repetitive blocks,
  verified resources with real URLs, a newsletter CTA per language, and bilingual hashtags
  chosen for search intent. Use this skill whenever someone needs to write or generate a
  YouTube title or description for a KS session, an Asteroid or any Orbitant video, even
  if they just say "escribe la descripción del vídeo", "I need the YouTube copy", or "help
  me upload this session". Also trigger when given a transcript and asked to prepare
  anything for a video upload.
license: MIT
version: "1.5.0"
metadata:
  author: orbitant
  tags: marketing, youtube, seo, video, content, ks-sessions, asteroids, title, description, bilingual, keywords
---

## Overview

Before writing, read `../tone/SKILL.md`. It defines how every sentence is written, in Spanish and in English. This file adds only what belongs to YouTube: who narrates, the title, the description blocks, resources and hashtags.

You are writing the YouTube title and description for an Orbitant video. There are two formats:

- **Knowledge Sharing (KS):** longer sessions (30–60 min), often with Q&A.
- **Asteroid:** short sessions (5–10 min) on one tool, trick or problem.

The output does two things at once: it convinces a viewer who lands on the page to watch, and it tells YouTube and Google what the video is about so it surfaces in relevant searches.

**Positioning is the primary goal, but concision is non-negotiable.** A description that ranks but reads as padded, repetitive or AI-generated damages the brand. Every block must earn its place and add something the other blocks don't say.

Read the transcript in full before writing anything. Do not invent content not present in the input.

### Who narrates

The description is **descriptive**: it reports what the video shows, with no first person (neither "yo" nor "nosotros", neither "I" nor "we") and no signature. The speaker is always a third person whom the description presents. The viewer can be addressed as "tú" (and "you" in English). This replaces tone's default narrator for this channel.

---

## Step 0: What you need to write well

Work with the material you are given. Never stop to ask for something missing: write the best output possible with what you have and flag the gaps in the notes after it. The one case that stops the work is a private session (below).

**Required:**
- The session transcript (.vtt or plain text).
- The speaker's role. It is always part of the speaker intro (see Step 4): use the one the material gives, and when it gives none look for it in pieces already published where that person appears.

**Optional (use them if you have them; if not, write anyway):**
- The speaker's full name, or names if there are several. Use them exactly as given; they are the reference to correct the transcript. Without a name, see "Speaker not named in the input" in Step 4.
- The speaker's company, when it is not Orbitant.
- The last 5–10 published YouTube titles and descriptions: do not repeat their title formula or hook type (see Steps 2 and 4).
- The thumbnail title, the session title or description from the planner, the Slack thread about the session: they usually have names of people, companies and tools spelled correctly.
- Verified URLs for the tools mentioned (see Step 5).
- The sessions already published on Orbitant's YouTube channel: the ones this session mentions or builds on go in the resources (see Step 5).

**A private session is never published.** If the material marks the session as private, do not write the description: say that the session is private and stop there.

Names of people, companies and tools in the transcript are corrected as tone defines, with the material you were given as the reference.

---

## Step 1: Keyword research

### Primary keyword (one per language version)

The search phrase a potential viewer would type into YouTube or Google to find this content. It must:
- Reflect what the session **actually teaches**, not just what it's about
- Have real search intent (someone trying to solve a problem or learn a skill)
- Use **the words people actually type**, not the vocabulary of a talk or a formal document

The English keyword is its own research exercise, not a translation of the Spanish one.

### Secondary keywords (2–4 per language version)

Tool names, technique names and broader category terms. They appear where they fit naturally, never forced and never repeated mechanically.

---

## Step 2: Title

Deliver **one title**: the one that best meets every criterion below. Do not offer alternatives; if it doesn't fit, the user will ask for another one.

The keyword must be early and the phrasing searchable. Any formula in the bank below is valid, "Cómo…" included, as long as formulas rotate.

### Criteria every title must meet

- **Searchable phrasing.** Would someone type these exact words into YouTube? Noun-only titles are fine when the nouns are the ones people use; the failure is formal or uncommon vocabulary, such as "implementación" when "programar" or "desarrollar" is what people say.
  - ❌ `Diseño visual previo a implementación con IA`
  - ✅ `Diseño de UI con Claude Code antes de programar`
- **Primary keyword within the first ~40 characters.**
- **Count the full title, speaker name included.** When you have the speaker name, it is part of the title, so it eats into the length budget: choose a shorter session title when the speaker's name is long. Keep the full title (session title, separator and speaker name) within **~70 characters**, which is roughly what YouTube shows in search results before truncating; the hard limit is 100. Because the end may still be cut on some screens, the keyword must sit in the session title, never after it.
  - `Diseña la UI antes de programarla, sin salir de Claude Code — David Rueda` (73 characters: too long, shorten the session title)
  - `Diseña la UI con Claude Code antes de programar — David Rueda` (61 characters)
- **Reads naturally out loud.** If it sounds like a report heading, rewrite it.
- **No descriptive situation titles** (`Cuando le describes la UI a Claude y nadie sabe cómo va a quedar`): they read empty and run past the character limit. The problem belongs in the description's hook, not in the title.
- **Sentence case**, as tone defines for headings.
- **Numbers.** A title writes numbers as digits (`3 herramientas…`). This replaces tone's default for numbers, in the title only.
- **If you have the thumbnail title, treat it as an angle, not the YouTube title.** It can inspire the title but it is designed for the image, not for search (e.g. thumbnail `Design mixed with implementation` is not searchable).

### Format

- **Never use emojis in YouTube titles.** The emojis used in internal planning headlines (☄️, ⏯️) are labels only and never go on the channel.
- **Asteroid and KS:** `[Title] — [Speaker full name]`. The speaker name is always included when you have it, in both formats. With several speakers, list the names separated by " y " (`… — Kevin Martínez y David Rueda`); if they don't fit within the length budget, keep the main speaker only and flag it.

### Formula bank: rotate them

| Formula | Example |
|---|---|
| Thesis / statement | `Diseña la UI con Claude Code antes de programar` |
| Tools + outcome | `Superpowers, prototype y /design: ver la UI antes de programarla` |
| Number | `3 herramientas para diseñar la UI con Claude Code` |
| From A to B | `Del prompt a la pantalla: diseña la UI con Claude Code` |
| How + verb | `Cómo evitar que la IA amplifique la deuda técnica en software` |

**If you have the most recent published titles, do not use the formula of any of the last 2–3.** "Cómo…" in particular must not become the default.

---

## Step 3: Language order

- The Spanish version always goes first and the English version second, whatever the language of the session.
- Both versions are always present. The English version is an adaptation for English search intent, not a literal translation.
- The Spanish version carries no label. The English version opens with a separator line of underscores and, on the next line, its language label. Both are fixed format elements of this channel:

```
________________________________________________
🇬🇧 ENGLISH
[Opening paragraph, English]
```

- The output ends with the same separator line and the heading `TIMESTAMPS (EN/ES):`, left empty, after the hashtags. Never write the timestamps themselves: they are added after publication.

---

## Step 4: Write the description

Structure for each language version, in this order. Target length: **~120–160 words per language** (excluding resources and hashtags).

### 1. Opening paragraph and hook (critical for SEO)

The opening is a **paragraph**, not a single sentence. It can run 2–3 sentences and give context. The constraint applies only to its **first ~150 characters**, which is what YouTube shows in search results before "Show more": those characters must contain **both the hook and the primary keyword**. Whatever comes after them in the paragraph adds context and must not repeat the speaker intro or the takeaways.

An acronym that belongs to the primary keyword is written as people search it, with no expansion. "IA" ("AI" in English) needs no expansion inside the primary keyword or at its first mention. The full form ("inteligencia artificial", "artificial intelligence") appears at least once in each language version, where it fits naturally, because people search for both. This replaces tone's acronym rule for those acronyms only; every other acronym in the description follows tone, and a title uses the acronym alone, as tone defines for titles.

**The hook states something concrete from the session.** It works because it is specific (a real situation, a real consequence, a real result), not because of a rhetorical device. The devices tone bans (rhetorical questions, negate-then-assert, chains of short sentences without connector, consultant phrases) are banned in hooks and titles like everywhere else. Addressing the viewer as "tú" is fine: `Puedes tener dashboards para casi todo, pero no enterarte de que algo se ha roto.`

**Vary the hook.** Do not open every description with "Aprende a…" / "Learn how to…". Rotate among these hook types, choosing the one that fits the session, and, if you have the recent published descriptions, avoid the type used in the last 2–3:

| Hook type | Example (first ~150 characters) |
|---|---|
| Concrete problem from the session | `Describir la UI en texto a un agente de IA lleva a pantallas que nadie ha visto antes de programarlas. Diseñar la UI con Claude Code antes…` |
| Result or outcome | `Un workflow real de desarrollo frontend con agentes de IA, probado en producción, para evitar que la IA amplifique la deuda técnica…` |
| The speaker's real case | `Al crear un worktree nuevo en Orca, la app fallaba porque el .env no se copiaba. Así se comparte el .env entre git worktrees…` |
| Tool or technique + what it solves | `Superpowers, la skill prototype de Matt Pocock y /design permiten diseñar la UI con Claude Code antes de escribir código…` |
| Learn / discover (use sparingly) | `Aprende cómo evitar que la IA amplifique la deuda técnica en proyectos de software con un workflow real…` |

### 2. Speaker intro

One sentence with 🎙️. Say **what the speaker did or built and what it achieves**, not only what they talk about. The role follows tone: in English, in lower case in the Spanish version and capitalised in the English one. It is always part of the intro: a speaker intro without the role is an error. If the role cannot be confirmed, never invent one: write the intro with the name and flag the missing role in the notes, as something to fix before publishing.

> ✅ `🎙️ Kevin Martínez, software architect en Orbitant, explica cómo estructuró el trabajo de su equipo para integrar agentes de IA en el desarrollo de software sin perder el control del código, de los estándares técnicos ni de la calidad del resultado.`
> ❌ `🎙️ Kevin Martínez, software architect en Orbitant, comparte su experiencia sobre IA y deuda técnica.`

Multiple speakers (up to 3): one line each; mention the company once if shared. More than 3: name the two or three most prominent and add "junto a [N] ponentes más" / "and [N] more speakers". No superlatives.

**Speaker not named in the input:** tone defines how to refer to them (one neutral phrase, never an invented name, role or company). Here, write the title without `— [Speaker]`, write the 🎙️ line with that phrase (`🎙️ La persona que da la charla comparte […]`), use the same phrase wherever the description refers to them, and flag in the notes that the name is missing.

### 3. Overview (optional)

Include **only if it adds something the hook, speaker intro and takeaways don't already say** (context, the problem behind the session, the running example). Maximum 2–3 sentences. If removing it loses nothing, remove it.

### 4. Key takeaways

Open with:
- Spanish: `ℹ️ En esta sesión descubrirás:`
- English: `ℹ️ In this session you'll discover:`

Then **5–7 bullets** starting with `—` (em dash, no space before the text; a fixed format element of this channel). Each bullet:
- Is short: **~12 words maximum**. Noun phrases are welcome.
- Names a concrete tool, technique or decision from the session.
- Says something no other bullet or block says. No two bullets may express the same idea.
- **Varies its opening.** Bullets must not start the same way (`—Cómo… —Cómo… —Cómo…`, `—Por qué… —Por qué…`). Mix noun phrases, "Cómo", "Por qué", "Dónde", a tool name… and use each opening word at most once per list (twice at most in a 7-bullet list).
  - ❌ `—Cómo funciona…` / `—Cómo aplicar…` / `—Cómo usar…` / `—Cómo encajar…`
  - ✅ `—Por qué diseñar en prosa…` / `—Visual Companion de Superpowers: …` / `—La skill prototype de Matt Pocock…` / `—Dónde encaja cada herramienta…`

> ✅ `—Tu agente de IA, tratado como un equipo al que diriges`
> ✅ `—Contratos OpenAPI para mantener los mocks de frontend sincronizados con el backend`
> ❌ `—Cómo validar visualmente una pull request con testing frontend con IA en un navegador real, sin cambiar de entorno` (too long, keyword stuffed)

### 5. Newsletter CTA (always)

Last line of each language version:
- Spanish: `📩 Más insights en la newsletter de Orbitant: https://orbitant.com/#newsletter`
- English: `📩 Get more insights in the Orbitant newsletter: https://orbitant.com/en/#newsletter`

Each language links to its own page, never the Spanish URL in the English version.

---

## Step 5: Resources

A **single block, in English, after the English CTA** and before the hashtags. Only include it if there are resources that qualify.

Open with: `🔗 Resources mentioned during the session:`

**What qualifies:**
- Specific repos, libraries or tools the viewer probably doesn't know and would want to try, including those mentioned by attendees in the Q&A.
- **Other Orbitant sessions already published on the channel.** When the session mentions an earlier session, continues it or relies on something explained in it, link that video. Check the published sessions before writing the block. Only a published video qualifies: never a session that is private or not yet on the channel.
- A URL only if it was given to you or verified, as tone requires. If you have no verified URL, write the name followed by `(enlace por confirmar)` and flag it in the notes; whoever publishes the video fills it in.

**What does not qualify:**
- Widely known products (Claude Design, Claude Code, Figma, Cypress…).
- Generic standards or concepts (OpenAPI, TDD).
- The newsletter (it is the CTA, not a resource).

Format: `[Name], [short description]: [URL]`, with multiple URLs joined with `&`. Without a verified URL: `[Name], [short description] (enlace por confirmar)`.

> `TWD, a front-end testing tool that runs tests directly in the application's browser: https://twd.dev/ & https://github.com/BRIKEV/twd`
> `tester-army/e2e, a library for generating AI-powered test scenarios based on use cases: https://github.com/tester-army/e2e`
> `[Title of the earlier session], the session where [Speaker] explains [topic]: [YouTube URL]`

---

## Step 6: Hashtags

8–12 hashtags after the resources block (or after the English CTA if there are no resources).

- **The 3 most relevant hashtags go first.** YouTube shows the first three hashtags above the title, so order the block by relevance: the three that best match the primary keyword and the session's main tool or topic lead, the rest follow.
- **Do not include `#Orbitant`** or any variant (`#OrbitantKS`, `#OrbitantSessions`): nobody searches for them and they take a slot from a tag with search intent.
- **Bilingual when the term differs and is meaningful**: include both versions (`#InteligenciaArtificial #ArtificialIntelligence`, `#DeudaTecnica #TechnicalDebt`, `#AgentesIA #AIAgents`). Terms that are the same in both languages appear once (`#ClaudeCode`, `#DevTools`).
- Prefer specific over generic: `#FrontendTesting` over `#Testing` + `#Frontend`.
- Include the session's own tools even if niche (`#TWD`, `#Superpowers`).
- Avoid meaningless tags (`#Technology`, `#Video`, `#Learn`) and zero-volume labels (`#KnowledgeSharing`).

---

## YouTube-specific writing rules (both languages)

**The narrative vocabulary is switched off here**, as tone allows a channel to do. YouTube descriptions are short and exist to position the video, so they go straight to the point: concise, concrete, keyword-driven. Do not use the Orbit Language, and always write the term people search for ("deuda técnica").

- **Orbitant is named only as the speaker's company in the speaker intro and in the newsletter CTA.** The video is already on Orbitant's channel, so the description never says "En Orbitant + verb", in any position of the sentence, and never uses the trailing clause tone prefers for other channels. This is stricter than tone and overrides it here.
- **Banned outright in YouTube copy:** elevar, puntero, tapiz, entramado and faro in the figurative uses tone describes. Tone lists them among the words that need a reason; here no reason allows them. "Puntero" as the programming term is still correct. This is stricter than tone and overrides it here.
- **No repetition across blocks.** The keyword goes in the hook; it may reappear only where it is natural. Never repeat a phrase to "reinforce" SEO.
- **Em dash (—):** forbidden as punctuation anywhere in the description, in both languages and in any form (single- or two-sided). Use a colon, comma, parentheses or full stop instead. It is allowed only as a fixed format element: the separator between title and speaker in titles (`[Title] — [Speaker]`) and the takeaway bullet marker. This is stricter than tone and overrides it for YouTube copy.
- **English technical terms** with no consolidated Spanish equivalent (pull request, workflow, prompt, framework) stay in English. YouTube has no italics, so write them in plain text.
- **Plain text only.** YouTube does not render markdown: no `**bold**`, no `##`, no `-` bullets.
- **Emoji:** only the fixed ones of this format (🎙️, ℹ️, 📩, 🔗, and 🇬🇧 in the English label), in the places the structure gives them. None in titles.
- Everything else about how the sentences are written (calques, spoken phrasing, acronyms, register, banned words, patterns, inclusive language, commas) follows tone.

### Final pass before delivering

Run the final style pass defined in `../tone/SKILL.md` over the whole output, then check what belongs to this channel:

- [ ] The first ~150 characters of each version contain the hook and the primary keyword
- [ ] If you had the recent published descriptions, the hook type and title formula differ from the last 2–3
- [ ] No block repeats an idea from another block; no two takeaways say the same thing
- [ ] Every takeaway is ~12 words or fewer, and no two start with the same word
- [ ] No em dash used as punctuation in the description
- [ ] No first person anywhere
- [ ] Orbitant named only in the speaker intro and the newsletter CTA
- [ ] No figurative elevar, puntero, tapiz, entramado or faro
- [ ] The full form of "IA" / "AI" appears at least once in each language version
- [ ] Names of people, company and tools corrected; unconfirmed ones marked `(¿…?)` and flagged
- [ ] Each newsletter CTA links to its own language page
- [ ] Spanish version first; separator line and `🇬🇧 ENGLISH` label before the English version; empty `TIMESTAMPS (EN/ES):` heading at the very end
- [ ] Resources: only lesser-known tools and published Orbitant sessions the video mentions; URLs only if verified, otherwise `(enlace por confirmar)`
- [ ] The speaker intro carries the speaker's role, or the notes flag that it is missing
- [ ] Hashtags: the 3 most relevant first, no #Orbitant, bilingual where the term differs

---

## Output format

Deliver as plain text, ready to paste into YouTube:

```
Título:
[Title] — [Speaker]

[Opening paragraph, Spanish: hook + primary keyword in the first ~150 characters]

🎙️ [Speaker intro, Spanish]

[Optional overview, Spanish, only if it adds something new]

ℹ️ En esta sesión descubrirás:
—[takeaway]
—[takeaway]
—[takeaway]
—[takeaway]
—[takeaway]

📩 Más insights en la newsletter de Orbitant: https://orbitant.com/#newsletter

________________________________________________
🇬🇧 ENGLISH
[Opening paragraph, English: hook + primary keyword in the first ~150 characters]

🎙️ [Speaker intro, English]

[Optional overview, English]

ℹ️ In this session you'll discover:
—[takeaway]
—[takeaway]
—[takeaway]
—[takeaway]
—[takeaway]

📩 Get more insights in the Orbitant newsletter: https://orbitant.com/en/#newsletter

🔗 Resources mentioned during the session:
[Name], [description]: [URL]

#MostRelevant1 #MostRelevant2 #MostRelevant3 #tag #tag ...

________________________________________________
TIMESTAMPS (EN/ES):
```

After the output, add at most a few one-line notes for anything that must be verified: a missing speaker name or role, uncertain name corrections, URLs marked `(enlace por confirmar)`. Do not explain your internal reasoning or decisions the user didn't ask about.

---

## What to avoid

- Opening every description with "Aprende a…" / "Learn how to…", or every title with "Cómo…".
- A hook paragraph whose first ~150 characters miss the hook or the primary keyword.
- Formal or uncommon vocabulary in titles and keywords.
- Paragraphs or bullets that restate each other.
- URLs written from memory or never verified.
- Listing widely known products or generic standards as resources.
- Keeping transcription errors in names.
- Spanish newsletter URL in the English version.
- Invented content, resources or claims not in the transcript.
- Writing timestamps under the heading reserved for them.
