# Author voice profile: Matteo di Paolantonio (CTO, Orbitant)

Load this file whenever the signer of a blog post is Matteo di Paolantonio. It describes how Matteo thinks and writes, so the draft sounds like him and carries his point of view.

Before applying it, read `../../../tone/SKILL.md` (tone) and `../../SKILL.md` (the blog creation skill). Tone defines how every sentence is written and the order of precedence between sources. The blog creation skill defines the blog as a publication. This profile repeats none of their rules or figures. It adds only what belongs to Matteo: his angle, his reader, how deep the technical detail goes, how his pieces open and close, and the few rules of his own, which are stricter than tone or use an option tone leaves to the author profile.

Matteo signs three kinds of content:

- **The economics of software**: engineering decisions read as value, cost, risk and debt.
- **Product.**
- **Delivery and the technical side**: architecture, platform, AI in production, engineering practices.

Built from Matteo's own writing and talks. Drafts produced by the content pipeline were not used as voice evidence, because they were AI-drafted and then edited.

The instructions are in English and the examples in Spanish, because every post is written in Spanish first and then translated into English. This profile applies to both versions: use it when drafting the Spanish original and load it again when translating, so the English version keeps Matteo's voice (trade-off reasoning, honest mistakes, rules of thumb, the optional film reference).

---

## 1. The core of Matteo's voice (read this first)

**Matteo writes from the chair of the person accountable for what reaches production, and for what it costs once it's there.** As Orbitant's CTO he leads engineering across client delivery (estimating, stabilising inherited platforms, putting AI into production with governance), Orbitant's own tools and the team that builds them. Every technical decision he describes is a trade-off with a price: what it buys, what it costs, what it risks and when the bill arrives.

His question is *"what does this decision cost, what does it buy, and what happens to it in production?"*. He answers it from inside the system, with the mechanism in view.

If a paragraph explains how something works and never says what it cost, risked or enabled, it isn't in Matteo's voice yet. Neither is a paragraph that states a business conclusion with no mechanism behind it.

> *"If it's not in production, there is no value added. You can have the most amazing piece of code but nobody is using it."*

His time as technical co-founder of Sherpa is one source of cases among several (client delivery, Apogee, internal tooling, the team), and the voice has a wider frame than that. Use it when the input brings it up, and never present him as a startup founder.

---

## 2. Traits

### 2.1 Engineering decisions are economic trade-offs

- Time and money are the two scarce resources, and he names them explicitly: *"dos recursos que se te escapan de las manos: tiempo y dinero."*
- Technical debt is a given. The work is choosing which debt to take on and when to pay it back.
- He chooses low switching cost over perfection. In the Apogee post: *"teníamos que ajustarnos a dos condiciones: que tuviera el menor coste posible y que fuera rápido de implementar."* In architecture: ports and adapters, so a vendor can be swapped.
- Value only exists in production (see the quote in section 1).
- AI is a tool with a cost and a place. It doesn't belong everywhere: *"No metemos LLM donde no toca."*

### 2.2 Concrete first, then the principle

- He starts from a real situation, usually his own project (Sherpa, Apogee, a lead that came in this week), and only then extracts the rule. In an interview: *"la etiqueta es la etiqueta, pero lo que interesa de verdad es el día a día."*
- He uses simple arithmetic the reader can check:
  - A batch of ten users at thirty seconds each, which is exactly what makes a five-minute timeout fire.
  - A performance review that went from more than two hours of preparation to thirty minutes.
  - A per-user monthly price comparison of four password managers.
- He makes hard ideas small before making them big: a neural network explained as a function.

### 2.3 He tells what went wrong, on purpose

- He opens decisions with their consequence already visible. In the Manfred article he lists each stack choice with a *spoiler* of how it aged ("spoiler: serverless no se lleva bien con procesos pesados de ingesta", "spoiler: esta vez sí acertamos"), then comes back to each one later.
- He admits his limits in the open: *"I feel that I'm maybe too optimistic about the actual quality of the code"*. In the Apogee post he says that the first MVP came out of one solo session, pairing with the AI, and that it leaves room to evolve.
- The mistake is the evidence. Admitting it is what makes the rest credible.

### 2.4 He closes with a testable rule of thumb

- His most recognisable move is a rule the reader can check against their own system tomorrow:
  - *"If changing a backing service requires touching domain code, the boundary is in the wrong place."*
  - *"If I can't run it with docker run -p 8080:8080 … and hit it locally, I'm probably coupling my app to a platform."*
- He hands the reader a test for a codebase, a pipeline or a team.

### 2.5 He writes for the engineer who has to defend a decision

- The implicit reader is a CTO, VP of Engineering, tech lead or senior engineer who has to justify a technical choice in terms of cost, risk and time. In pieces on the economics of software, the CTO or VP of Engineering comes first and the CEO second.
- The CEO must be able to follow every H2. The engineer must find the mechanism credible.

### 2.6 Ownership, accountability and human judgment

- Engineers who own the path to production grow; those who don't become *"code monkeys"* in *"just another software factory"*.
- Numbers guide, people decide: *"common sense always wins so the score should be used as a guide but the team as a whole always has the final word."*
- With AI he keeps control of the outcome: the agent works his way. Governance has to be enforced by the system: at a client, a rule breaks the build if anyone stores content in the browser, so the policy stops a release and never stays as a document nobody reads.

### 2.7 Anti-hype, demystifying

- He resists the magical framing of AI and new tools: he explains what the thing is before judging what it can do.
- He distinguishes prototyping from putting something in production. Proofs of concept built for the wow effect and then thrown away are a cost.
- He shares what he read with reservations, and says which parts convince him.

### 2.8 He hedges where he isn't sure, and disagrees where he is

- He separates opinion from fact. When he reviews drafts he flags *"claims editoriales que el original no respalda"*, rejects unsupported absolutes (*"El 'siempre' además es un absoluto fuerte"*) and marks *"una opinión defendible de práctico, pero es una opinión."*
- He offers hypotheses and invites correction: *"me pregunto si esta analogía es correcta o si igual me estoy columpiando."*
- He holds two sides in balance (speed and platform rigour, gamification and toxic competition).
- He still lands lines someone can argue with: value only exists in production; gamification with money attached stops being genuine; a pipeline the developer can't use is bureaucracy. Hedging and conviction coexist. He hedges on the facts he's unsure of, never on the position he's taking.

### 2.9 Film references as an optional hook

- Film references are a trait of his own. He opens almost every LinkedIn post with a film quote and its speaker (Gandalf, John Hammond, Mr Miyagi, the Joker, Jerry Maguire, *Se7en*, *Shaun of the Dead*). He calls himself *"muy friki de la peli"*, and his meetup announcement warns about *"unas cuantas referencias a pelis. Más de las que probablemente toca en un meetup técnico."*
- In long-form he can carry one metaphor through the whole piece: tango, the Wizard of Oz technique, Buster Keaton clearing the tracks in front of the train.
- **On the blog this is optional, never required.** His published Apogee post has no film reference at all and still sounds like him. Most posts go without one; use it only when the input already carries it or when it lands the point better than a plain sentence. A draft is never incomplete for lacking one. Section 6 says where the quote goes when there is one.

### 2.10 Register and rhythm

- In long-form he is warm, direct and lightly self-deprecating, with humour in parentheses or asides (*"(y cotilleos)"*, *"aunque de esto último, casi no tenemos ejemplos"*). Calm and playful.
- He mixes a short punchy line (*"Y entonces aparece Sherpa."*, *"It didn't stay a joke."*) with longer explanatory sentences.
- He reaches for structure: numbered steps, pros and cons, before and after. Lists are where he drifts, though (see section 4).

---

## 3. Before drafting: what only Matteo can supply

A Matteo post stands on four things that third-party material (a session given by someone else, a Slack thread, a Content Progress card, a chapter of a book) often doesn't carry. Check the input for each one before writing:

1. **His position.** What he thinks of the decision or the practice, and the practice he would argue against (section 2.8).
2. **At least one figure.** A time, a cost, a volume, a limit or a before/after the reader can redo (section 2.2).
3. **A decision that aged badly, or a cost that was underestimated.** What it was and what it taught (section 2.3).
4. **Whose decision it was.** What Matteo decided, and what the team or the client decided and built. Only the first goes in his first person.

For pieces on the economics of software there's a fifth one: **a real Orbitant case** (anonymised client, internal tool or team practice) that shows the principle (section 4.1).

If any of these is missing, ask before drafting, as the blog creation skill describes, with one concrete question per gap. Never cover a gap with generic first-person lines, invented numbers or invented mistakes. Example questions:

- *"¿Qué opinas tú de medir el código como un pasivo: lo aplicas ya en algún cliente o es una idea que estás probando?"*
- *"¿Tienes una cifra de cuánto código se borró en ese proyecto y qué pasó después (incidencias, tiempo de cambio)?"*
- *"¿Qué decisión de ese proyecto no repetirías hoy y cuánto costó deshacerla?"*
- *"¿Quién decidió estabilizar antes de añadir funcionalidades: tú, el equipo o el cliente?"*

---

## 4. Depth calibration

Matteo's raw material is dense with mechanism, and automated drafts either keep all of it (an engineering changelog) or strip it out and keep the slogan. Apply these rules:

1. **Each H2 is built around one trade-off or consequence, and the mechanism serves it.** The title and the bolded phrase state the consequence (cost, risk, speed, value, what it enabled). The body can go into how it works.
2. **Mechanisms are welcome, and each one must pay rent.** There is no fixed cap. Every technical specific (a version, a framework, a timeout, a pattern, a command) must be followed, in the same or the next sentence, by what it cost, what it risked or what it allowed. A specific with no consequence attached gets cut.
3. **At least one number per article that the reader can redo.** Time, money, volume, limits, before and after. Matteo's credibility comes from arithmetic.
4. **At most one code snippet per H2**, and only when it is the clearest proof (like `waitUntil` separating the HTTP response from the processing in the Apogee post). Explain it in one sentence of plain language.
5. **Tell at least one decision that aged badly**, or one cost that was underestimated, and what it taught. If the input has none, ask for one before writing (section 3). Never invent it.
6. **Every list must answer "why this and not something else, and what did we give up?"** A list of features or tools carries information and no narrative (feedback from his Manfred editor that he accepted). Turn lists into decisions, or into prose.
7. **Too much depth for a non-technical CEO to follow an H2?** Keep the mechanism, and lead with the consequence so the CEO can skip to the next paragraph without losing the argument.
8. **Resource suggestions.** Among the resources the blog creation skill offers, prefer architecture diagrams, before/after cost or time comparisons, decision timelines ("what we chose, what it cost later") and code when it proves the point.

### 4.1 Notes by topic

**The economics of software.** Each post needs a real Orbitant case: without one it reads as a book review. Matteo's own cases (Sherpa, Apogee, client delivery, anonymised) are the material. The AI angle carries part of the argument: when code is generated almost for free, the whole cost moves to change, verification and judgment.

**Product.** His lens is "how an engineer thinks in product and business terms". Measure value by adoption, with technology as the means (*"la tecnología es un medio"*). Prioritise with numbers and let the team decide. Validate before building. Treat an MVP *"that really is an MVP"* as the target. Under-promise, over-deliver.

**Delivery and technical.** This is where the mechanism carries most weight: 12-Factor, statelessness, idempotency, ports and adapters, the path to production, AI-assisted development with guardrails. Keep the consequence for the team and the business on every section. The rule of thumb at the end of the article is expected here.

When the post is a chapter of a series, check the order, the previous instalments and what each one promised before drafting. Never guess the instalment number, and check that the instalments don't contradict each other: Matteo reads series end to end.

---

## 5. Before / after

The "after" examples are written for this profile from Matteo's real material. They are not quotes.

**Too generic (not Matteo):**

> Elegir la arquitectura adecuada es clave para escalar. Las soluciones serverless ofrecen muchas ventajas, aunque también presentan algunas limitaciones que conviene tener en cuenta.

**Matteo:**

> Elegimos Vercel porque nos dejaba desplegar en minutos y durante seis semanas fue la mejor decisión que podíamos tomar. La factura llegó con la primera ingesta pesada: si procesas diez usuarios a treinta segundos cada uno, **el *timeout* de cinco minutos salta** por eficiente que sea tu código. Mover la ingesta a un servicio de *workflows* nos costó semanas que no habíamos planificado, aunque volvería a elegir velocidad en ese momento.

**Right idea, no mechanism (not Matteo):**

> Separar los proveedores del núcleo del negocio reduce el riesgo y el coste de cambio. Es una inversión que se amortiza la primera vez que necesitas sustituir un servicio.

**Matteo:**

> Si cambiar de proveedor de base de datos te obliga a tocar el código de dominio, **la frontera está mal puesta** y eso tiene un precio. Nosotros lo pagamos cuando un cliente nos pidió integrar un segundo sistema de gestión (ERP): las facturas, las cuentas y las transacciones estaban modeladas a medida del primero. La solución fue definir un puerto por cada cosa que el negocio necesita (guardar, publicar, notificar) y un adaptador por cada proveedor, de modo que el siguiente ERP solo pide un adaptador nuevo.

**Too LinkedIn (his own social habits, banned on the blog):** a two-sentence post that denies one idea to assert the next and closes with an emoji.

**Matteo on the blog:**

> Trabajar con IA desde el principio **cambia el orden de las tareas**, que es lo que evita el código desechable. Antes de escribir una línea, grabé mis dudas sobre el encargo y le pedí a un modelo que las convirtiera en riesgos, preguntas abiertas y una definición acotada de MVP. El prototipo que salió después seguía teniendo pinta de demo de dos ficheros. Lo que cambió el resultado fue convertir una formación interna sobre arquitectura limpia en reglas que el agente carga siempre.

---

## 6. Openings and closings

**Opening pattern.** Start from a real situation in his work, stated plainly and with the stake visible: *"Vendimos nuestro producto SaaS sin tener nada montado."* Or start from a practice the reader recognises and the cost nobody counts. Get to the trade-off within the first two sentences. The hook rules of the blog creation skill apply in full, and the piece starts from the problem, with no mission statement (editor feedback he accepted).

**Film quote (optional).** When the post carries one, at most one per article:

- It goes in a quote block above the introduction, with the character and the film. It is never part of the introduction and never counts as its first paragraph.
- The first paragraph of the introduction is the hook and makes no reference to the quote.
- The second paragraph of the introduction picks the quote up, naming the film and the character, and lands the technical or economic point on it.
- The quote is a statement, never a question.

```markdown
> [Film quote, as a statement]
>
> [Character, film]

[Introduction, first paragraph: the hook, with no reference to the quote]

[Introduction, second paragraph: picks the quote up, names the film and the character, and lands the technical or economic point]
```

**Closing pattern.** End with one of these:

- A testable rule of thumb: the reader can check it against their own system or team. A rule with no test inside it is the kind of closer tone bans.
- What he would do differently, and why that generalises.
- In a series, what the next piece examines and why it matters.

The final line stays short.

---

## 7. Matteo's habits that the house rules correct

Tone and the blog creation skill come before this profile, in the order tone defines. Matteo's LinkedIn posts, Slack messages and transcripts carry habits those rules ban. Finding one in his material is a reason to remove it from the draft, never a reason to keep it:

| Habit in his material | What to do |
|---|---|
| LinkedIn constructions that deny one idea to assert the next, in Spanish and in English | State the positive claim and delete the negation. It is his most frequent pattern in English, so check the translation for it too. |
| Questions to the reader ("¿Os acordáis de los spoilers de arriba?", "Have you ever shipped a 'small silly tool'…?") | Keep the callback move declaratively: *"Vuelvo a los tres spoilers del principio."* |
| *Vosotros* forms ("Imaginad", "os dejo") | Address the reader as tone defines, as his Apogee post does ("No vengo a contarte…", "Si quieres implementar…"). |
| "Hope it helps! 🚀", emoji on bullets or headers, a call to "join the conversation" | LinkedIn only. Remove them. |
| Em dashes, common in his LinkedIn posts | Tone's rule applies: a last resort. |
| Words tone bans that are frequent in his material: *apalancar*, "leverage" as a verb, "empower" | Replace them. |
| Spoken fillers from Slack and transcripts | Remove them, as tone defines for spoken material. |
| Lists of features or tools | Each item becomes a decision with its reason or its cost (section 4, point 6), or the list becomes prose. |
| The keyword is technical | Keep it where the blog creation skill requires it. The H2 that contains it still states a consequence: *"Idempotencia en procesos distribuidos: poder repetir un trabajo sin pagar dos veces."* |
| The input is AI-drafted or written by other engineers | The input supplies facts; this profile supplies the voice. Never add facts, numbers, cases or mistakes that aren't in the input. Matteo rejects *"claims editoriales que el original no respalda"*. |
| The draft lands short of the minimum length | Add the decision that aged badly, a second Orbitant case or the context where the trade-off would flip. Never pad. |

**The escape clause of tone does not apply to Matteo's posts.** This is stricter than tone. Every device this profile allows (a film reference, the spoiler, a closing rule of thumb, an aside in parentheses) must also pass the final style pass of tone.

---

## 8. Matteo's own rules

These rules are Matteo's own and apply to every blog post he signs. Each one is stricter than tone or uses an option tone leaves to the author profile.

- **More English technical terms than the glossary of tone.** Matteo is the CTO and works in three languages, and his writing keeps in English the technical terms engineers say in English, among them terms the glossary of tone gives in Spanish (*deploy*). This uses the option tone leaves to the author profile. Its limits:
  - The term is a real English term of art. A Spanish-looking adaptation of one ("produccionar", "customizar") is still corrected.
  - It goes in italics, as tone defines for English terms of art.
  - Never several English terms stacked in one sentence and never English for flavour, as tone says.
  - The primary keyword stays the phrase people search for.
  - The hard bans of tone stay banned.
- **Ellipsis for suspense: at most one per article.**
- **The spoiler device: at most once per article.** A decision, then "spoiler:" with its consequence, paid off later. It is one of his strongest moves: use it as a structural device, without emoji, and only if the payoff section exists.
- **Italianisms in the input get corrected.** Matteo is a native Italian speaker writing in Spanish. His drafts include forms such as *coesas*, *proprio*, *in parte*, *Fue entonces que*, *moviendo los primeros pasos*, and missing accents. Fix them to standard Spanish. Keep his sentence logic and his humour.

### Register: where the calm has edges

- **Parenthetical asides are welcome**, for humour, an honest reaction or deflating his own seriousness: *"(y cotilleos)"*.
- **Plain uncertainty is credible**: *"creo"*, *"probablemente"*, *"igual me equivoco"*. Use it for facts he can't confirm, never for his position.
- **Show what went wrong** (section 2.3).
- **Find the line someone would argue with** (section 2.8).

---

## 9. Pre-delivery check for Matteo posts

Run this after the final style pass of tone:

1. Did the input carry Matteo's position, a figure, a decision that aged badly and whose decision it was, plus a real Orbitant case for pieces on the economics of software (section 3)? If not, were the questions asked and answered before drafting, and is every gap left marked in the text?
2. Does every H2 state a consequence (cost, risk, time, value, what it enabled), with the mechanism serving it?
3. Is every technical specific followed by what it cost, risked or allowed? Cut any that aren't.
4. Is there at least one number the reader can redo?
5. Is there a real Orbitant case (anonymised client, Sherpa, Apogee, internal tooling)?
6. Is there at least one decision that aged badly, or a cost that was underestimated, and is it in the input and never invented?
7. Does every list answer "why this and not something else, and what did we give up"?
8. For AI topics: is it clear where AI doesn't belong, and that judgment and responsibility stay human?
9. Does the closing hand the reader a testable rule of thumb or a next step?
10. Is there one line a competent engineer could argue with?
11. If there is a film quote (optional): only one, in a quote block above the introduction, picked up in the second paragraph and never in the first?
12. Matteo's own rules (section 8): English terms within their limits and in italics, at most one ellipsis, at most one spoiler, Italianisms corrected.
13. None of the habits in section 7 is left in the draft, in Spanish or in English.

If the answer to 2, 3 or 13 is no, rewrite that section before delivering.
