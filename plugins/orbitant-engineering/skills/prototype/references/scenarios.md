# TWD scenarios

<!--
  Measured in TWD Design's evals (BRIKEV/twd-design, 0.4.0 to 0.7.0): planning the
  scenarios and a page contract before the page took the first check from about 30%
  to 8 of 18 green, and 17 of 18 first-check failures were the page not showing
  exactly what a scenario queried. Every rule below comes from a failure seen there.
-->

The scenarios are the prototype's acceptance criteria, written as [TWD](https://twd.dev) tests that run in the page (TWD's sidebar, on the right) and in a headless browser before a version is shared. They are what development ports to its own tests, so they check behaviour, query the way Testing Library queries a real app, and never depend on the prototype's copy or fake data.

## Plan first: the scenarios and the page contract

Before writing a new version, write the full content of `<script id="scenarios">` and, with it, the page contract:

- every role and name, and every text, the scenarios query, each with the **one** element that will hold it, written as it will be in the page and where it lives (the shell or `#app`):
  `link "Wishlist" → shell: <a href="#/wishlist">Wishlist <span aria-hidden="true">{{ count }}</span></a>`,
  `text "Total €22.50" → #app: <p>Total {{ price(total) }}</p>`. Each name appears once on its screen;
- the initial data the scenarios rely on (items, their states, prices), so every value they check follows from it;
- one line per action: what it changes in `state` (`toggleSaved(id)`: adds or removes only that id).

Then write the page following the contract, and put the planned scenarios in the file verbatim; change one only if the page cannot sensibly do what it says. A question or an approval plans nothing.

## Shape

Keep the template's TWD block: the scripts at the end of `<body>`, pace `'600'`, the options `{ open: false, position: 'right', serviceWorker: false, search: true, pace: true }`. The scenarios live in `<script id="scenarios">`: helpers plus `function scenarios() { describe(...) }` with `beforeEach(() => resetApp())`, in the template's style. A small helper like `logIn(user)` is fine for repeated steps.

- **3 to 5 flow-based scenarios** that read like acceptance criteria. Each walks a flow (find, act with `userEvent`) and checks where it leads. Cover the main action, an edge or empty state, and each behaviour agreed in the thread.
- **Behaviour, not copy.** Check:
  - where the flow lands: the next screen's heading, an item that appears in or leaves a list (by its role and name);
  - that a message shows up: `findByRole('status' | 'alert')` with `'be.visible'`, not its wording (`'have.text'` on a message only when the thread agreed that exact wording);
  - the state of a control: `'be.disabled'` / `'be.enabled'`, `'have.attr', 'aria-checked', 'true'`.
- **At most one exact value per scenario**, and only when it is what the feature is about (the total after a coupon, the count after a search). Never a value that only follows from fake data (another product's price, a name, a date), and never a long sentence.
- Scenarios test behaviour, not looks: a visual change adds none and removes none.

## Queries

- Only through Testing Library on `screenDom` (the `#app` screen) or `screenDomGlobal` (the shell, dialogs, anything outside `#app`): `findByRole(role, { name })` first, then `findByLabelText`, then `findByText`. Never `querySelector`, class names, ids or `document`, and never `findByTestId`, `queryByAttribute` or `logRoles`: development's tests query by role and name, so scenarios do too.
- The shell's navigation is outside `#app`: find it with `screenDomGlobal` and query inside it with `within`:
  `within(await screenDomGlobal.findByRole('navigation', { name: 'Main' })).findByRole('link', { name: 'Wishlist' })`. A dialog the same way: `within(await screenDomGlobal.findByRole('dialog', { name: 'Delete project?' }))`.
- Always `await …findBy*` / `findAllBy*`: they wait up to 3 s. `queryBy*` only to assert absence: `expect(screenDom.queryByRole('heading', { name: 'X' })).to.equal(null)`. `getBy*` only inside `twd.waitFor`.
- **The `twd.waitFor` callback is not async**: never `await` inside it (a syntax error that stops every scenario), so query there with `getBy*`:
  `await twd.waitFor(() => twd.should(screenDom.getByRole('button', { name: 'Save' }), 'have.attr', 'aria-pressed', 'true'))`.
- After an action, put the expected state in the query, so `findBy*` waits for it: `findByText('3 projects')`, `findByRole('switch', { name: 'Email for Comments', checked: true })`. `twd.should` checks once and does not retry; when there is nothing new to find, wrap it in `twd.waitFor`.
- Prefer roles over text. `findByText` only for a short text that is what the feature is about (a count, a total), never a composed string (`'1 item · Total €14.50'`). It matches the whole text of **one** element: every name or text a scenario queries must be exactly what one element shows once rendered.
- `findBy*` throws when several elements match. When a name can appear twice (a "Wishlist" link in the shell and on the screen, "Remove" in the cart and in a dialog), find the region by role and name, then `within(region).findBy…`. A bare number or price repeats on a screen: put its label in the same element (`<p>Total {{ price(total) }}</p>`) and query that text.
- Query controls by their fixed name, never with a count inside it (`link "Wishlist"`, not `"Wishlist (1)"`).
- A list item (`<li>`) has no accessible name: find it by what it contains (its link, its heading, its checkbox's label).
- `aria-label` names controls; it is not text. A counter a scenario checks needs visible text, found with `findByText`.

## Assertions

DOM assertions only with `twd.should(el, assertion, …)`, each taking a `not.` prefix (`'not.be.visible'`):

| Assertion | Passes when |
|---|---|
| `'be.visible'` | the element is rendered and not hidden |
| `'have.text', t` / `'contain.text', t` | its text is exactly / contains `t` |
| `'have.value', v` | an `<input>`, `<select>` or `<textarea>` has value `v` |
| `'be.checked'` | a native checkbox or radio is checked; **not** for `role="switch"` or other ARIA widgets: use `'have.attr', 'aria-checked', 'true'` |
| `'be.disabled'` / `'be.enabled'` | the native `disabled` property |
| `'have.attr', name, value` | an attribute: `aria-checked`, `aria-pressed`, `aria-expanded`, `aria-current` |
| `'have.class', c` | avoid: scenarios test behaviour, not looks |

`expect` is plain Chai with no DOM plugin (`expect(el).to.have.value` does not exist): use it only for plain values. Never Jest matchers.

## Traps seen

- Vue updates the DOM after the event, not inside it. Never assert on an element you already hold right after a click: query again with the new state, or use `twd.waitFor`.
- "Gone" is `expect(screenDom.queryBy…(…)).to.equal(null)` after `await twd.waitFor(…)` or a `findBy*` of the new state: with `v-if` the element leaves the DOM.
- A toggle button needs `role="switch"` and `:aria-checked="String(value)"`, asserted with `'have.attr', 'aria-checked', 'true' | 'false'`.
- Jump to a screen with `await twd.visit('#/<route>')` when the way there is not what you test. Never `twd.visit('/path')`.
- Scenarios run at a desktop size. Only when the agreed behaviour differs on mobile (a burger menu, not a narrower layout), declare viewports in the `initTWD` options (`viewports: { mobile: { maxWidth: 767 }, desktop: { minWidth: 768 } }`) and tag that scenario: `it('opens the menu', { viewport: 'mobile' }, async () => …)`.

## When they fail

Where the scenarios run before a version is shared, a failure comes back with what the screen showed. Fix the scenario when it asserts the wrong thing; fix the page when it does not do what was agreed. Never weaken a scenario the thread agreed to make it pass.
