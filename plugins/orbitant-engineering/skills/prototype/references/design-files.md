# The design files a product keeps

<!--
  From TWD Design (BRIKEV/twd-design 0.6.0 and 0.7.0, December 2026): with only a
  guide, each prototype rebuilt the shell and the sign-in from a description and
  filled every gap with the neutral template (an email and password sign-in in a
  product that signs in with Slack, a top bar in an app with a sidebar). With a
  base, those parts were already right and only what was asked was designed.
-->

Prototypes are only as close to a product as what they know about it. That lives in two files in the product's repository, in `design/`, on its default branch, and they are its design team's to own:

| File | What it is | Without it |
|---|---|---|
| `design/DESIGN.md` | The product in words: tokens, components, states, naming, vocabulary, where things are in the code. Its shape is `design-md-template.md`. | Prototypes use a neutral look and the product's generic words. |
| `design/base.html` | The product in one working file: its shell, sign-in, tokens and components, wired like a prototype (the template's wiring). Every prototype starts from it. | Each prototype rebuilds the shell and the sign-in from the guide, and fills gaps with the neutral template. |

Whatever these files get right, every prototype gets right: this is where design sets the bar once, instead of correcting prototype after prototype. When a product has neither, say so in one line and offer what follows.

## Create them

Each one is written by the coding agent the team already uses, run in the product's repository with the prompt below, and reviewed like any pull request. `DESIGN.md` first: the base reads it. Keep `DESIGN.md` between 2 and 15 KB and `base.html` under 50,000 characters: they are read on every prototype.

### `design/DESIGN.md`

```text
Create design/DESIGN.md: a design guide that another AI will read to build HTML prototypes (Tailwind and
Vue) that look and behave like this product. It is sent on every request, so keep it to 2–15 KB.

Read the code, not your assumptions: the styles, the Tailwind config or CSS variables, the shared UI
components, the router and the main pages. If there is a CLAUDE.md, AGENTS.md or README, use it.

Sections:
1. Product: one paragraph on what it is, who uses it, the tone.
2. Tokens: colors with their role (primary, danger, surface, text, muted), fonts, radius and shadows as
   CSS custom properties ready for Tailwind 4's @theme, one per line with its role in a comment:
   --color-primary: #2563eb; /* main actions, links */  --radius-card: 14px;  --shadow-card: ...;
   Exact values from the code, whatever it uses (Tailwind, CSS variables, SCSS, a theme object).
   Then the type scale and spacing in one or two lines.
3. Layout: page width, header, navigation, how a screen is usually composed.
4. Components: the shared components (buttons, inputs, cards, tables, modals, toasts), what each looks
   like and when each variant is used.
5. States: how empty, loading, error and success are shown today.
6. Accessibility and naming: how controls get their accessible name (visible text, <label>, aria-label
   patterns for repeated controls such as "Delete {name}"), the exact names of the header and navigation
   links and buttons, how messages are announced (role="status", role="alert", aria-live), how form errors
   reach their field, and the headings and landmarks of a screen. What the code does today, even if it is
   inconsistent; what is missing goes to Known gaps.
7. Content: vocabulary (what things are called in the UI), tone of messages, date and number formats,
   language.
8. Screens: the main screens with their routes, in one line each.
9. Where things are: how the code is organized, not a list per screen: the router file, where pages and
   feature code live and how a page reaches its components, the folder of shared components, the
   tokens or theme file, the tests of any kind (where they live, their helpers) and the mocks or
   fixtures with sample data. Real paths from this repo.
10. Known gaps: inconsistencies or missing pieces you found.
11. Constraints: rules a prototype must follow to be implementable here.

Values, not adjectives. Don't invent anything you didn't see in the code; write "unknown" instead.
```

### `design/base.html`

```text
Create design/base.html: a one-file copy of this app that an AI will use as the starting point of every
HTML prototype. It must look like the real app and be wired exactly like the reference template of the prototype skill.

1. Start from the reference template, and keep its wiring verbatim: the script tags and their versions
   (Tailwind browser build, Vue, Lucide, TWD), the form-submission shim, the Vue structure (initialState,
   state, route, createApp with the v-icon directive, mounted on #prototype), the hash router (ROUTES,
   matchRoute, navigate, currentPath, the listeners), resetApp, and the TWD block (pace, the initTWD
   options, <script id="scenarios"> with function scenarios() and beforeEach(() => resetApp())).
   https://raw.githubusercontent.com/weorbitant/orbitant-os/main/plugins/orbitant-engineering/skills/prototype/references/template.html

2. Replace everything else with this app, reading the code, not your assumptions (design/DESIGN.md, the
   styles and tokens, the layout shell, the shared UI components, the router, the sign-in page):
   - @theme: every token the code uses, with its exact value from the code: colors, radius, fonts,
     shadows, and the type scale (each size as --text-<name> with its --text-<name>--line-height and
     --text-<name>--font-weight). Leave out palette values no token uses. Use the app's own class names so
     markup ports as is. Brand effects the app defines in CSS (gradients, glass) go in the <style> block
     with the same class names. Load the app's fonts from Google Fonts if they are there.
   - The app shell, outside <main id="app">: the real sidebar, top bar or bottom nav, with the real nav
     items, their Lucide icons by name (<span v-icon="'settings'">) and the active state. The navigation is
     <nav aria-label="Main">.
   - The sign-in, as the app has it (a Slack or Google button, SSO, email and password…), and the route
     guards: which routes need a session, which need a role. Real sign-in can't run in a file: the button
     signs in a fake user. If the app has roles, add a small control marked PROTOTYPE ONLY to sign in as
     each one ("Sign in as: Admin · Member"), never fields the app doesn't have.
   - Two or three existing screens, rebuilt faithfully with the app's components (cards, inputs, switches,
     buttons, tables, avatars, badges) and its empty, error and success states, with fake data. Pick the
     screens that together show the most components. States that come from a backend (an error, an empty
     list) can be reached with a switch marked PROTOTYPE ONLY, such as ?state=error, noted in a DEV comment.
     Plain markup, no Vue components: repeat the markup where the app repeats a component.
   - The mobile layout if the app has one (a bottom nav instead of the sidebar).
   - DEV: comments with each screen's real route and the components and files it maps to.
   - 3 to 5 scenarios in the template's style: sign in, move through the navigation, the role guard if
     there is one, one action on a screen. They must pass.

3. Check it: open it in a browser, open the TWD sidebar (on the right) and run the scenarios, and compare
   it side by side with the running app. Every class must have a style: a class with no token in @theme
   renders unstyled.

One self-contained file, no build step, no network requests besides the template's scripts and Google
Fonts, under 50,000 characters. If it doesn't fit, drop whole screens before components or states: each
component and state shown once is worth more than one more screen. Don't invent anything you didn't see in
the code.
```

Check the base by opening it in a browser next to the running app, and running its scenarios from the TWD sidebar.

## Keep them up to date

They describe the product as it is, so they change when the product does, not on every new screen (a prototype reads the code of the screen it changes).

| When this changes in the product | Update |
|---|---|
| Colors, type scale, radius, fonts | Both: the tokens in `DESIGN.md` and the `@theme` of `base.html` |
| The shell: navigation, sidebar, header, bottom nav | `base.html`, and Layout in `DESIGN.md` |
| Sign-in, or who can see what (roles) | `base.html` |
| A shared component is added or changes (buttons, inputs, cards, tables, dialogs, toasts) | `DESIGN.md`, and `base.html` if one of its screens uses it |
| How empty, loading, error or success states look | Both |
| Vocabulary, tone, how controls are named | `DESIGN.md` |
| Where things are in the code (a new router, a folder restructure) | Where things are in `DESIGN.md` |

To update both, run this in the product's repository:

```text
design/DESIGN.md and design/base.html describe this app for an AI that builds HTML prototypes of it.
Compare them with the code as it is now and update what no longer matches: tokens, the shell and its
navigation, the sign-in and roles, the shared components and their states, vocabulary, and where things
are. Change only what is out of date, keep everything else as it is, and keep base.html's wiring (the
script tags, the Vue structure, the router, resetApp and the TWD block) untouched. Then open base.html,
check its scenarios still pass from the TWD sidebar, and list what you changed and why.
```

A good habit: when a pull request changes the shell, the tokens or a shared component, it updates the two files too.
