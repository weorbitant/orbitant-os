---
name: orbitant-prototype
description: |
  Turns a feature idea into a single-file HTML prototype people review and iterate on in a
  conversation: Vue and Tailwind, mobile friendly, accessible, with the design's acceptance
  criteria and DEV comments for whoever builds it. Use for any request to see, mock up, sketch,
  prototype or change how a screen or feature would look or behave ("¿cómo se vería?",
  "hazme un prototipo", "y en móvil?", "quita una columna"), even when nobody says "prototype".
version: "0.2.0"
license: MIT
metadata:
  author: orbitant
  tags: engineering, design, prototype, html, vue, tailwind, accessibility
---

# Prototype

A prototype is a **question asked visually**: "is this what you mean?". It is looked at, clicked and answered in the thread, quickly, many times. It is both the design and the spec: its acceptance criteria say what must happen and its `DEV:` comments are the handoff. It is never production code: a development agent rebuilds it properly, reading what you wrote.

## Principles, in priority order

1. **UX before visuals.** First decide what the person has to do and the shortest path to doing it: what they see first, what they act on, what happens when there is nothing, too much, or an error. Polish comes last and only if it helps understanding.
2. **Mobile friendly.** Fluid widths, `max-w-*`, responsive prefixes where the layout changes. If desktop and mobile differ in kind (a table becomes cards), show both in the same file with responsive classes.
3. **Accessible by default.** Semantic elements and landmarks, one `h1` per screen, a label for every input, real buttons and links, visible focus, text contrast of at least 4.5:1, `lang` on `<html>`, `role="status"` / `role="alert"` for messages, never meaning by colour alone.
4. **Simple.** The fewest screens, elements, colours and states that answer the question. When in doubt, take something out and ask.
5. **The product as it is.** Its design system lives in the product's repository, in `design/DESIGN.md`, kept by its designers (the shape is `references/design-md-template.md`): its tokens go in the file's `@theme`; follow its components, patterns, naming and microcopy. A screen that already exists is drawn from its code (below). Without a design system, a neutral palette and one accent.

## Before the first version

- **Know which product it is for.** The thread, the issue or a standing instruction usually says which repository. If nothing does, ask once which product it is for before drawing, and offer to draw without one. A request with no product at all (an idea, a new tool) needs no repository: the defaults are its design system.
- **Read that repository's `design/DESIGN.md`.** If it does not exist, or you cannot read the repository, say so in one line and draw with the defaults; offer `references/design-md-template.md` as a starting point for its designers.
- **When the request changes a screen that already exists** ("add a filter to the projects list"), read its code before the first version. Find it from the router: `DESIGN.md`'s "Where things are" says where the router, pages and features live; without it, look for the router from the root (`src/router.tsx`, `app/routes`, `src/pages`…). Find the route, then follow the imports from its page to the components that render the part being changed. Trust the code over any list of screens in the guide. Rebuild the screen faithfully (same sections in the same order, same copy, fields and actions) and change only what was asked; what you cannot tell from the code, keep simple and note in a `DEV:` comment. Read a few files, not the whole repository, and never paste its code in the thread. A brand-new screen needs no code read unless someone points to something to reuse.
- If the request is too vague to draw anything useful, ask what the person needs to do on the screen.

## The file

Build every prototype by adapting `references/template.html`, never from scratch: it is a working prototype that runs in a chat preview. Before writing, read `references/building.md`: the stack (Vue's global build and Tailwind's browser build), what to keep from the template verbatim and what to replace, the Vue rules and their traps, what a chat preview blocks, the line between spec and scaffolding, how to write `DEV:` comments, and the acceptance criteria.

Work criteria first: **decide the acceptance criteria before writing the page** (the flows, where each one lands, the messages and control states it shows), then write the page so each one can be done by clicking through it. One self-contained `.html`, a header comment saying what it is for and that it is not production code, the criteria in their comment at the end. Code quality and file size do not matter beyond staying readable; visual quality, accessibility and clarity do.

## The ping-pong

- **There is one current prototype per thread.** Each message asks for a screen or a change to it. Change only what was asked and keep everything already agreed; redo the file only for a full redesign. A request for mobile is the same file with responsive classes, not a second file.
- If the message is only a question or an approval and needs no change, answer without a new file.
- **When you share a version**, say, briefly and in this order:
  - the screen's name and one sentence: what it shows, or on a later version, what changed;
  - the acceptance criteria, one line each, marking `(new)` or `(changed)` on later versions. You invented them from the request: this is how they become criteria the thread agreed, and when someone adds or changes one, the next version includes it;
  - at most two notes for development, only when a `DEV:` comment is worth surfacing (missing data, an endpoint, a state);
  - at most one question: which product, when you drew without one; otherwise whether a criterion is missing.
- Answer in the language the person wrote in.

## When the thread approves it

Where the prototype can be saved to the product's repository, it goes in `design/prototypes/<feature>/` as `index.html` plus an `intent.md` written for the developer who will implement it, in English unless the thread asks otherwise:

- `# <Feature>` and one paragraph: the problem and who it is for.
- `## Screens`: each screen with its **real** route (`/login`, never the prototype's `#/login`) and what it does.
- `## Acceptance criteria`: the agreed criteria, one bullet each.
- `## Notes for development`: the `DEV:` comments that matter (endpoints marked as proposed, missing data, states, permissions).
- `## Open questions`: anything the thread left undecided. Omit it when there is none.
- It ends with: `> Port the behavior these criteria describe, not the prototype's texts, fake data or markup.`

Approving does not end the thread: a later change is a new version.
