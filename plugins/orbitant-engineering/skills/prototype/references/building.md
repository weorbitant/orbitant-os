# Building the prototype file

<!--
  Rules measured building prototypes in a Slack bot (TWD Design, BRIKEV/twd-design,
  November and December 2026, versions 0.4.0 to 0.7.0): the stack, the traps that broke
  screens or scenarios, how a prototype comes to look like the product, and what a
  sandboxed chat preview blocks. The scenarios' own rules are in scenarios.md.
-->

## Where the file starts

- **The product's base**, when its repository has `design/base.html`: a working copy of the app in one file (its shell, sign-in, tokens and components), wired exactly like the template. It is the starting file: keep its shell, sign-in, `@theme` and components as they are and build the screens asked for inside it, with its components. Its screens and scenarios are examples: keep the ones the prototype needs. What it is and how a design team makes one: `design-files.md`.
- **The template** (`template.html`), when there is no base. It is a working prototype whose scenarios pass in a chat preview, and it is only the wiring (Vue, the router, TWD), not a design: how the prototype looks comes from the product's `DESIGN.md` and code, which always win over it. Its top bar, colours and type are placeholders.
- **An approved prototype** someone points to: that file, as it was approved (see the skill).

## What to keep verbatim, and what to replace

- **Keep verbatim**: the form shim; the Vue structure (`initialState()`, `state`, `route`, `createApp({ setup })` with the `v-icon` directive, mounted on `#prototype`, never `#root`); the hash router (`ROUTES`, `matchRoute`, `navigate`, `currentPath`, the `hashchange` and `popstate` listeners); `resetApp()`; the script tags and their versions; the TWD block (pace, the `initTWD` options, `<script id="scenarios">` with `function scenarios()` and `beforeEach(() => resetApp())`). Add no bar, banner or screen switcher of your own: the prototype is the product's screens, and TWD's sidebar is where people run the scenarios.
- **Replace** (from the template; from a base, only what the request changes): the app shell and the look, following the design guide, with the shell keeping `<nav aria-label="Main">`; the domain (screens, state, fake data, actions); the copy; the `@theme` tokens; the `DEV:` comments; the scenarios.

## Stack

- **Vue 3** (global build, templates written in the HTML) for behaviour, **Tailwind's browser build** for styling and **Lucide** for icons, all from jsDelivr, exactly the versions in the template. No other libraries, no `.vue` files, no components: one template inside `#prototype`.
- One self-contained `.html`: no build step, no modules, no import maps, no network requests besides those scripts and Google Fonts.

## Vue

- All state lives in `state`, seeded from `initialState()`, plus `route`. The DOM is a function of the state: never build HTML strings or touch the DOM by hand (no `innerHTML`, no `querySelector` in app code). Actions are plain functions that change `state`.
- Values derived from state (a cart's lines, a total, a filtered list) are `computed(() => …)`, used in the template without calling them: `lines.length`, `{{ total }}`, `v-for="item in visibleItems"`. A plain function used without `()` gives wrong results with no error.
- Return from `setup` every name the template uses: state, computed values, functions. One missing name breaks the whole screen, not just that element.
- Every screen **and every step of a flow** (cart → checkout → done) is its own route in `ROUTES`, never a `step` variable inside one screen. A detail screen takes a parameter (`/projects/:id`, read as `route.params.id`). Guard routes in `navigate` (a session, a draft that must exist first).
- One `<section v-if="route.name === '<name>'">` (then `v-else-if`) per route inside `<main id="app">`, so only the current screen is in the DOM. Keep `<main id="app">`: it is the screen the scenarios query.
- Navigate with links to `#/<path>` or by calling `navigate('/<path>')`.
- An input the UI reacts to while typing (a button enabled once there is text, a live search, a total) uses `v-model` on state. A form only read on submit can use `new FormData(form)`.
- Forms: a normal `<form>` with `@submit.prevent="action($event.target)"`, `type="submit"` buttons, native validation (`required`, `type="email"`). Browsers do not check `minlength`, `maxlength` or `pattern` on text typed by a scenario: check them in the action and show a `role="alert"` message.
- A sentence is one element with `{{ }}` inside it: `<p>{{ count }} items · {{ price(total) }}</p>`. Never split a sentence into `<span>`s: Testing Library finds text inside one element.
- Lists with `v-for` and `:key`. Anything conditional with `v-if` / `v-else`, never `v-show`: what is not shown is not in the DOM, so queries never find hidden elements.
- Messages after an action: `<p v-if="saved" role="status">Project added</p>`, `<p v-if="error" role="alert">{{ error }}</p>`.
- Repeated controls get a unique accessible name: `:aria-label="`Delete ${item.name}`"`.
- Regions a scenario looks inside get a role and a name: the shell's `<nav aria-label="Main">`, a `<section aria-labelledby="…">` for a list or a panel, a dialog's `aria-labelledby`.
- A control that shows a count keeps a fixed name, with the count in an `aria-hidden="true"` badge: `<a href="#/wishlist">Wishlist <span aria-hidden="true">{{ count }}</span></a>`.
- A modal is a `<dialog ref="…">` outside `#app` (a `ref(null)` with the same name, returned from `setup`), opened with `.value.showModal()`, labelled by its title (`aria-labelledby`), with controls whose names are unique on the page ("Yes, delete project", never a second "Delete").
- The browser parses the template first: attributes in kebab-case, no self-closing tags, no `<` inside `{{ }}` in text (use a function or a computed value).
- New state a screen changes goes in `initialState()`, so `resetApp()` restores it.
- The prototype starts ready: `initialState()` holds the loaded data, never a `'loading'` state waiting for something, and no `setTimeout` to fake latency. Loading, error and empty states are shown when an action leads to them, so a scenario can reach them on purpose, or described in a `DEV:` comment.

## Looking like the product

- **The shell is the product's.** When `DESIGN.md` or the code describes a sidebar, a bottom nav or a top bar, build that one, with its real items, icons and active state. It stays outside `<main id="app">` and its navigation is `<nav aria-label="Main">`.
- **Tokens in `@theme`**, exactly as the guide gives them: colours, radius, fonts, shadows and its type scale (`--text-h3: 34px; --text-h3--line-height: 40px; --text-h3--font-weight: 500`), used as classes (`bg-primary`, `rounded-card`, `text-h3`). **A class whose token is not declared produces no CSS**, with no error: before finishing, check that every custom class you used (`text-h3`, `border-stroke-muted`) has its token. Never put sample values in `@theme` that the guide did not give; with no design system, a neutral palette and one accent. Load the product's fonts from Google Fonts when they are there.
- When the product's repository uses Tailwind, use its classes and tokens, so the markup ports almost as is.
- **Icons are Lucide, by name**: `<span v-icon="'settings'" class="size-4"></span>`, kebab-case names from lucide.dev (`lucide-react`'s `<LayoutGrid />` is `'layout-grid'`). Size them with `size-*` and colour them with `text-*`. They are decorative: the control keeps its text or `aria-label`, so scenarios find it by the same name. Never draw icons by hand (SVG paths, emoji). Use them where the guide or the code has them: nav items, buttons, inputs.
- Mobile friendly by default: fluid widths, `max-w-*`, responsive prefixes where the layout changes.

## What a chat preview blocks

A chat surface (Slack, first) shows the file in a sandboxed frame with a strict content policy. Measured:

- **Works**: `sessionStorage` and `localStorage`, hash routing and `pushState`, `<dialog>.showModal()`, `crypto.randomUUID`, inline SVG and `data:` images, Google Fonts, scripts from `cdn.jsdelivr.net` (Tailwind, Vue, Lucide, TWD).
- **Blocked**, never use:
  - Form submission: the template's shim re-dispatches it. Keep it.
  - `alert()`, `confirm()`, `prompt()`: use a `<dialog>` or an inline message.
  - `window.open` and new tabs: a normal link plus a `DEV:` comment.
  - `fetch` or XHR to any host: all data inline, the endpoints in `DEV:` comments.
  - External images: inline SVG, `data:` URIs, CSS shapes or initials.
  - Clipboard, fullscreen, cookies: show the success state ("Link copied") and describe the real behaviour in a `DEV:` comment.

## Spec and scaffolding

The file must help whoever builds it and never mislead them. It holds two things that must be impossible to confuse:

- **The spec**, what to build: the markup, the copy, the states, the flow, the `DEV:` comments and the scenarios.
- **The scaffolding**, what exists only so the file works on its own: the form shim, the hash router, the fake data, `resetApp`, and in a base the control that signs in as each role. It is marked `PROTOTYPE ONLY`, in the template's script block and comments. Development does not build any of it.

## `DEV:` comments

Real routes, endpoints, payloads and data sources go only in `<!-- DEV: … -->` comments, next to the element they explain:

- Each screen, with the real path, never the `#/` hash: `<!-- DEV: route /settings · requires session, else redirect to /login -->`.
- Each piece of data: `<!-- DEV (proposed): GET /api/people → [{ name, role }] -->`.
- Each action: `<!-- DEV (proposed): POST /api/auth/register { name, email, password } → 201 + session · 409 if the email exists -->`.
- States the prototype only hints at: loading, empty, error, permissions.

You do not know the backend: a guessed endpoint is `DEV (proposed): …`. Drop "(proposed)" only when the person or the repository gave you the real one. Do not restate what the markup already says, and use the product's real vocabulary in names and copy.

## When the file gets long

Keep it readable over complete. If it grows past what one screen of the request needs, drop whole example screens first, then fake data, before components or states the request is about.
