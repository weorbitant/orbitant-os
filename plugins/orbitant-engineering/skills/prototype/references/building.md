# Building the prototype file

<!--
  Rules measured building prototypes in a Slack bot (TWD Design,
  BRIKEV/twd-design, November 2026): the stack, the traps that broke
  screens, and what a sandboxed chat preview blocks.
-->

## Stack

- **Vue 3** (global build, `vue@3.5.45`, templates written in the HTML) for behaviour and **Tailwind's browser build** (`@tailwindcss/browser@4.3.4`) for styling, both from jsDelivr, exactly the versions in the template. No other libraries, no `.vue` files, no components: one template inside `#prototype`.
- One self-contained `.html`: no build step, no modules, no import maps, no network requests.

## What to keep from the template, and what to replace

- **Keep verbatim**: the form shim, the Vue structure (`initialState()`, `state`, `route`, `createApp({ setup })` mounted on `#prototype`), the hash router (`ROUTES`, `SCREENS`, `matchRoute`, `navigate`, `currentPath`, the `hashchange` and `popstate` listeners), the script tags and their versions, and the "Prototype screens" bar's look. The bar is scaffolding: it keeps its own colours even when the product's design uses others.
- **Replace**: the domain (screens, state, fake data, actions), the copy, the `@theme` tokens, the `DEV:` comments and the acceptance criteria.

## Vue

- All state lives in `state`, seeded from `initialState()`, plus `route`. The DOM is a function of the state: never build HTML strings or touch the DOM by hand (no `innerHTML`, no `querySelector` in app code). Actions are plain functions that change `state`.
- Values derived from state (a cart's lines, a total, a filtered list) are `computed(() => …)`, used in the template without calling them: `{{ total }}`, `v-for="item in visibleItems"`. A plain function used without `()` gives wrong results with no error.
- Return from `setup` every name the template uses: state, computed values, functions. One missing name breaks the whole screen, not just that element.
- Every screen **and every step of a flow** (cart → checkout → done) is its own route in `ROUTES`, never a `step` variable inside one screen. A detail screen takes a parameter (`/projects/:id`, read as `route.params.id`). Guard routes in `navigate` (a session, a draft that must exist first). Add one example path per screen to `SCREENS`, in `ROUTES` order: the "Prototype screens" bar links to them.
- One `<section v-if="route.name === '<name>'">` (then `v-else-if`) per route inside `<main id="app">`, so only the current screen is in the page.
- Navigate with links to `#/<path>` or by calling `navigate('/<path>')`.
- An input the UI reacts to while typing (a button enabled once there is text, a live search, a total) uses `v-model` on state. A form that is only read on submit can use `new FormData(form)`.
- Forms: a normal `<form>` with `@submit.prevent="action($event.target)"`, `type="submit"` buttons, native validation (`required`, `type="email"`). Length or format rules are checked in the action and shown as a `role="alert"` message.
- A sentence is one element with `{{ }}` inside it (`<p>{{ count }} items · {{ price(total) }}</p>`), never split into `<span>`s: development ports it as one string.
- Conditional pieces with `v-if` / `v-else`; lists with `v-for` and `:key`.
- Messages after an action: `<p v-if="saved" role="status">Project added</p>`, `<p v-if="error" role="alert">{{ error }}</p>`.
- Repeated controls get a unique accessible name: `:aria-label="`Delete ${item.name}`"`. A control that shows a count keeps a fixed name, with the count in an `aria-hidden="true"` badge: `<a href="#/wishlist">Wishlist <span aria-hidden="true">{{ count }}</span></a>`.
- A modal is a `<dialog ref="…">` outside `#app` (a `ref(null)` with the same name, returned from `setup`), opened with `.value.showModal()`, labelled by its title (`aria-labelledby`), with controls whose names are unique on the page ("Yes, delete project", never a second "Delete").
- The browser parses the template first: attributes in kebab-case, no self-closing tags, no `<` inside `{{ }}` in text (use a function or a computed value).
- New state a screen changes goes in `initialState()`.
- The prototype starts ready: `initialState()` holds the loaded data, never a `'loading'` state waiting for something, and no `setTimeout` to fake latency. Loading, error and empty states are shown when an action leads to them, or described in a `DEV:` comment.

## Tailwind

- Utility classes only. The design's tokens go in the `@theme` block (colours, radius, fonts, shadows) and are used as classes (`bg-primary`, `rounded-card`). With no design system, keep a neutral palette and one accent.
- When the product's repository uses Tailwind, use the same classes and tokens it uses, so the markup ports almost as is.

## What a chat preview blocks

A chat surface (Slack, first) shows the file in a sandboxed frame with a strict content policy. Measured:

- **Works**: `sessionStorage` and `localStorage`, hash routing and `pushState`, `<dialog>.showModal()`, `crypto.randomUUID`, inline SVG and `data:` images, Google Fonts, scripts from `cdn.jsdelivr.net`.
- **Blocked**, never use:
  - Form submission: the template's shim re-dispatches it. Keep it in every file that has a `<form>`.
  - `alert()`, `confirm()`, `prompt()`: use a `<dialog>` or an inline message.
  - `window.open` and new tabs: a normal link plus a `DEV:` comment.
  - `fetch` or XHR to any host: all data inline, the endpoints in `DEV:` comments.
  - External images: inline SVG, `data:` URIs, CSS shapes or initials.
  - Clipboard, fullscreen, cookies: show the success state ("Link copied") and describe the real behaviour in a `DEV:` comment.

## Spec and scaffolding

The file must help whoever builds it and never mislead them. It holds two things that must be impossible to confuse:

- **The spec**, what to build: the markup, the copy, the states, the flow, the `DEV:` comments and the acceptance criteria.
- **The scaffolding**, what exists only so the file works on its own: the form shim, the hash router, the fake data, the "Prototype screens" bar. It is marked `PROTOTYPE ONLY`. Development does not build any of it.

## `DEV:` comments

Real routes, endpoints, payloads and data sources go only in `<!-- DEV: … -->` comments, next to the element they explain:

- Each screen, with the real path, never the `#/` hash: `<!-- DEV: route /settings · requires session, else redirect to /login -->`.
- Each piece of data: `<!-- DEV (proposed): GET /api/people → [{ name, role }] -->`.
- Each action: `<!-- DEV (proposed): POST /api/auth/register { name, email, password } → 201 + session · 409 if the email exists -->`.
- States the prototype only hints at: loading, empty, error, permissions.

You do not know the backend: a guessed endpoint is `DEV (proposed): …`. Drop "(proposed)" only when the person or the repository gave you the real one. Do not restate what the markup already says, and use the product's real vocabulary in names and copy.

## Acceptance criteria

The `ACCEPTANCE CRITERIA` comment at the end of the file lists, one line each, the behaviours the thread agreed: 3 to 6, each one a flow and where it leads (the screen it lands on, the message that shows up, the state of a control), covering the main action, an empty or edge state and every behaviour the thread discussed. They are what development turns into tests, so they describe behaviour, not the prototype's copy, fake data or looks.
