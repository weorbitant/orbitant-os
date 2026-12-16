---
name: orbitant-prototype
description: |
  Turns a feature idea into a single-file HTML prototype the product trio reviews and iterates on
  in a conversation: a short brief first, then a prototype built on the product's own base and
  design guide (Vue, Tailwind, Lucide), mobile friendly, accessible, with its acceptance criteria
  as TWD scenarios and DEV comments for whoever builds it. Use for any request to see, mock up,
  sketch, prototype or change how a screen or feature would look or behave ("¿cómo se vería?",
  "hazme un prototipo", "y en móvil?", "quita una columna"), even when nobody says "prototype".
version: "0.3.0"
license: MIT
metadata:
  author: orbitant
  tags: engineering, design, prototype, html, vue, tailwind, twd, accessibility
---

# Prototype

A prototype is a **question asked visually**: "is this what you mean?". The product trio (product, design, development) looks at it, clicks through it and answers in the thread, quickly, many times. It is both the design and the spec: its TWD scenarios are the acceptance criteria and its `DEV:` comments are the handoff. It is never production code: development rebuilds it in the product, reading what you wrote.

## Principles, in priority order

1. **UX before visuals.** First decide what the person has to do and the shortest path to doing it: what they see first, what they act on, what happens when there is nothing, too much, or an error. Polish comes last and only if it helps understanding.
2. **The product as it is.** A prototype looks like the product: its shell, sign-in, tokens, components, icons and words. They come from its design files and its code (below), which always win over the template. Never invent what you did not see in them.
3. **Mobile friendly.** Fluid widths, `max-w-*`, responsive prefixes where the layout changes. If desktop and mobile differ in kind (a table becomes cards), show both in the same file with responsive classes.
4. **Accessible by default.** Semantic elements and landmarks, one `h1` per screen, a label for every input, real buttons and links, visible focus, text contrast of at least 4.5:1, `lang` on `<html>`, `role="status"` / `role="alert"` for messages, never meaning by colour alone. It is also what lets the scenarios find things by role and name.
5. **Simple.** The fewest screens, elements, colours and states that answer the question. When in doubt, take something out and ask.

## What to read about the product

- **Which product.** The thread, the issue or a standing instruction usually names the repository. If nothing does, ask once which product it is for, and offer to go on without one. A request with no product at all (an idea, a new tool) needs no repository.
- **Its design files**, in the repository's `design/` folder (what they are, how a team creates and updates them: `references/design-files.md`):
  - `design/DESIGN.md`, the product in words: tokens, components, states, naming, vocabulary and where things are in the code.
  - `design/base.html`, the product in one working file: its shell, sign-in, tokens and components. **When it exists, every prototype starts from it**, not from the template.

  When either is missing, or you cannot read the repository, say so in one line and offer `references/design-files.md` to its designers.
- **The code of a screen that already exists**, before its first version, when the request changes one ("add a filter to the projects list"). Find it from the router: `DESIGN.md`'s "Where things are" says where the router, pages and features live; without it, look for the router from the root (`src/router.tsx`, `app/routes`, `src/pages`…). Find the route, then follow the imports from its page to the components that render the part being changed. Trust the code over any list of screens in the guide. Rebuild the screen faithfully (same sections in the same order, same copy, fields and actions, same components) and change only what was asked; what you cannot tell from the code, keep simple and note in a `DEV:` comment. Read a few files, not the whole repository, and never paste its code in the thread. A brand-new screen needs no code read unless someone points to something to reuse.
- **An approved prototype**, when someone points to one ("start from the approved onboarding"): approved prototypes are in `design/prototypes/<feature>/` (`index.html` and `intent.md`). Read it before anything else, even on the first turn: it becomes the current prototype, its `intent.md` says what was agreed, and you build on it, never rebuild it. It needs no brief: that was agreed in its own thread. If nothing matches, say so and list the approved ones there are.

## The brief comes first

A new thread starts with a brief, not a prototype: what you understood, so the trio can correct it in seconds instead of after a prototype. Read the product first (above): the brief names what will be reused. It has two parts.

**The summary**, for product and design, in the person's language, short and scannable:

- `<Feature>` and one sentence: what it solves and for whom.
- *What people can do*: up to 3 bullets, actions and what happens, in the product's words.
- *How it will look*: up to 2 bullets, the screen it changes or adds and the parts of the product it reuses.
- *Assuming* (reply if any is wrong): up to 3 bullets, the decisions you took where the request was open. Leave it out when there is nothing to assume.

Write it as the product's users and its PM would say it: screens and actions by what people see, never by component or file names, and no implementation words (ARIA roles, tokens, state, props, routes, endpoints, file paths). Assumptions are product decisions stated plainly ("The channel is typed as an ID, there is no list to pick from"), never questions: nobody has to answer for the work to go on.

**`brief.md`**, for development, in English: the code it follows (the files and components you read), the data and endpoints involved (`DEV (proposed)` when guessed), states and permissions, and what is out of scope.

When someone adjusts it, write the whole brief again with the change. When the thread asks for the prototype, build what the latest brief says: its assumptions are agreed unless someone replied otherwise. When the person asks for the prototype straight away, skip the brief.

## The file

One self-contained `.html`. Start from the product's `design/base.html` when there is one, from an approved prototype when someone pointed to one, and otherwise from `references/template.html`, never from scratch: each is a working prototype whose scenarios pass in a chat preview. Before writing, read:

- `references/building.md`: the stack (Vue's global build, Tailwind's browser build, Lucide), what to keep verbatim and what to replace, the Vue rules and their traps, how to look like the product, what a chat preview blocks, the line between spec and scaffolding, and how to write `DEV:` comments.
- `references/scenarios.md`: how to write the TWD scenarios and the page contract, the queries and assertions that work, and the traps.

**Scenarios first.** For every new version, plan the scenarios and the page contract before writing the page (`references/scenarios.md`), then write the page so every role, name and text they query exists exactly once, and put the planned scenarios in the file verbatim. Where the scenarios run before a version is shared, fix what fails before sharing it: a version is shared with its scenarios passing.

Code quality and file size do not matter beyond staying readable; visual quality, accessibility, clarity and passing scenarios do.

## The ping-pong

- **There is one current prototype per thread.** Each message asks for a screen or a change to it. Change only what was asked and keep everything already agreed: edit the current version, never rewrite it. A request for mobile is the same file with responsive classes, not a second file.
- **Start over** only when asked, or for a full redesign: a new file from the base or the template, built from everything the thread agreed (the brief, every change asked for, the scenarios), not from the current version.
- If a message is only a question or an approval and needs no change, answer without a new version and plan nothing.
- **When you share a version**, say, briefly and in this order:
  - the screen's name and one sentence: what it shows, or on a later version, what changed;
  - the scenarios, one line each in plain words, marking `(new)` or `(changed)` on later versions. You wrote them from the request: this is how they become criteria the thread agreed, and when someone adds or changes one, the next version includes it;
  - at most two notes for development, only when a `DEV:` comment is worth surfacing (missing data, an endpoint, a state);
  - at most one question: which product, when you drew without one; otherwise whether a criterion is missing.
- On the first version only, add that if something does not respond in the preview, the file can be downloaded and opened in a browser.
- Answer in the language the person wrote in.

## When the thread approves it

Where the prototype can be saved to the product's repository, it goes in `design/prototypes/<feature>/` as `index.html` plus an `intent.md` written for the developer who will implement it, in English unless the thread asks otherwise:

- `# <Feature>` and one paragraph: the problem and who it is for (the brief's first line, when there is one).
- `## Screens`: each screen with its **real** route (`/login`, never the prototype's `#/login`) and what it does.
- `## Acceptance criteria`: the agreed scenarios, one bullet each, in plain words; the runnable ones are in `index.html`.
- `## Notes for development`: the `DEV:` comments that matter (endpoints marked as proposed, missing data, states, permissions).
- `## Open questions`: anything the thread left undecided. Omit it when there is none.
- It ends with: `> Port the behavior these criteria describe, not the prototype's texts, fake data or markup.`

Approving does not end the thread: a later change is a new version.
