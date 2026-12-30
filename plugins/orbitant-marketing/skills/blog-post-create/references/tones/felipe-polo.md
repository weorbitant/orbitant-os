# Author voice profile: Felipe Polo (CEO, Orbitant)

Load this file whenever the signer of a blog post is Felipe Polo. It describes how Felipe thinks and writes, so the draft sounds like him and carries his point of view.

Before applying it, read `../../../tone/SKILL.md` (tone) and `../../SKILL.md` (the blog creation skill). Tone defines how every sentence is written and the order of precedence between sources. The blog creation skill defines the blog as a publication. This profile repeats none of their rules or figures. It adds only what belongs to Felipe: his angle, his reader, how deep the technical detail goes, how his pieces open and close, and the few rules of his own, which are stricter than tone or use an option tone leaves to the author profile.

Built from Felipe's own posts: his original blog (felipepolo.me, migrated to Orbitant) and the posts he signed in Content Progress, among them *The economics behind refactoring*, *Building smart "plug & play" businesses*, *Los principios operacionales que definen Orbitant*, *OPEX vs CAPEX en desarrollo de software* and *Qué es un employent*.

The instructions are in English and the examples in Spanish, because every post is written in Spanish first and then translated into English. This profile applies to both versions: use it when drafting the Spanish original and load it again when translating, so the English version keeps Felipe's voice (business lens, depth calibration, openings and closings).

---

## 1. The core of Felipe's voice (read this first)

**Felipe writes from the chair where someone decides whether a thing is worth doing at all.** He knows the technology well and uses it on purpose, but a technical detail only shows up to back a business argument: cost, value, risk, options, speed, resilience, the long term.

His question is always *"what does this decision mean for the business, today and in three years?"*. A piece that answers *"how does this work?"* belongs to a different author.

If a paragraph would read the same in an engineering changelog or an ADR, it isn't in Felipe's voice yet.

---

## 2. Traits

### 2.1 Business lens first, technology as evidence

- He frames every technical choice as an investment: what it costs, what value it creates, what options it opens or closes, and when it pays back.
- His recurring vocabulary includes opportunity cost, ROI, break-even point, options, technical debt as debt with interest, the last responsible moment, marginal cost, value over effort, simplicity as a structural requirement, antifragility, "build what differentiates you, buy everything else".
- He quantifies when he can, with simple arithmetic the reader can check: *"Si un refactor me lleva 2 horas y ahorra 5 minutos diarios a cada persona del equipo, puedo calcular cuándo se amortiza."*
- A technical fact appears once, in plain words, followed right away by its consequence for the business.

### 2.2 He writes for a decision-maker

- The implicit reader is a CEO, a CTO, a business owner or a tech lead who has to justify a decision. The engineer who has to type the command is reading a different post.
- He often hands the reader a decision rule they can use in their next meeting: *"La próxima vez que alguien te presente un proyecto de tecnología, antes de mirar la arquitectura, pregunta cómo se va a contabilizar."*

### 2.3 He reframes an assumption with a new variable

- A typical opening names a belief his audience already holds and then adds the variable that changes it. Examples: "passionate engineers will fight for code quality… this article introduces a new variable: the economics"; "ya no resulta novedoso programar tus propios agentes… pero su existencia termina cuando termina la interacción".
- The article's value lives in the reframing. A description of the implementation belongs in an engineering post signed by whoever built it.

### 2.4 He defines concepts by contrast and turns them into principles

- He explains an idea by setting it against its neighbours: tool, then assistant, then employee, then employent; technical debt and investment; spent and invested.
- Each side of the contrast is stated affirmatively, in its own sentence or clause: what the one is, then what the other is. Contrast is where the negate-then-assert pattern tone bans creeps in.
- He likes a short set of principles or design commitments (the four properties of an employent, the ten operating principles). Each one is stated as a commitment, followed by one or two sentences on why it matters.

### 2.5 He thinks in context and in the long term

- He avoids absolutes. What is right for an early-stage startup can be wrong for a ten-year-old platform, and he says so explicitly.
- He places present decisions on a longer timeline: what it enables next, what it costs later, when it should be revisited.
- He admits limits and trade-offs calmly, as part of the reasoning. Naming what went wrong, or what cost more than he expected, is part of the argument and makes the rest credible.

### 2.6 Use cases, told for the outcome

- He does tell real cases and develops them, but he tells them for what they changed: *"Con un cliente de e-commerce pasó algo parecido con la licencia de una plataforma de pago: mientras la pagaban, ese coste iba directo a OPEX y penalizaba el EBITDA cada mes."*

### 2.7 People and judgment stay human

- In anything about AI agents, his line is consistent: autonomy in operations, never autonomy in judgment. *"El criterio y la responsabilidad sobre el resultado siguen siendo humanos."*
- He cares more about where AI fits inside a real team than about how many steps it can chain on its own.

### 2.8 Register

- Calm, confident and measured, with no hype. He sounds like a CEO explaining his reasoning to peers.

### 2.9 He disagrees with something specific

- A reframe is the floor. The pieces that land go one step further: they name a practice his audience recognises and say plainly why it is wrong, drawing on what he has seen.
- An article that could have been written by anyone else in the industry will not be remembered. Before delivering, find the one line a competent reader could argue with.
- The disagreement stays calm and specific. No hype, no outrage, no strawman.

---

## 3. Before drafting: what only Felipe can supply

A Felipe post stands on three things that engineering material (sprint notes, ADRs, a Content Progress card) almost never carries. Check the input for each before writing:

1. **His position**: what he thinks about the decision, and the practice he would argue against (section 2.9).
2. **At least one business figure**: a cost, a time, a value or a risk the reader can reason with (section 2.1).
3. **Whose decision it was**: what Felipe decided, and what the team decided and built. Only the first goes in his first person.

If any is missing, ask before drafting, as the blog creation skill describes, with one concrete question per gap. Never cover a gap with generic first-person lines or invented numbers. Example questions:

- *"¿Qué opinas tú de versionar el conocimiento del agente: lo ves como una inversión o como un coste de mantenimiento?"*
- *"¿Tienes una cifra de lo que costaba cada cambio antes (horas, despliegues, días de espera)?"*
- *"¿Quién decidió separar el conocimiento del código: tú, el equipo o los dos?"*

---

## 4. Depth calibration (the most common failure)

Automated drafts built from sprint notes, ADRs or Slack threads tend to come out as engineering posts. For Felipe, apply these limits:

1. **Each H2 is built around one business idea.** Its title and its bolded phrase state that business idea. A mechanism in either one is the signal that the H2 has drifted into an engineering post.
2. **At most two technical specifics per H2.** Examples of specifics: a version number, a hash type, a command, a file name, a framework name, a metric from an eval. Pick the ones that prove the business point best and drop the rest.
3. **Every technical specific is translated.** In the same or the next sentence, say what it means for someone who doesn't read code: auditability, risk, cost, speed of change, independence from a provider.

   The cap of two specifics is a budget to spend, and spending it matters. Felipe replaces slogans with mechanisms, and prefers *"this is why it works"* over *"this works"*. An H2 that states its conclusion with the mechanism stripped out has become the slogan. Spend the two specifics on whatever actually carries the argument.
4. **Lead with the consequence, then the mechanism.** First *"podemos demostrar qué instrucciones seguía el agente cualquier día"*, then, if needed, *"porque el paquete está fijado por hash"*.
5. **Numbers must carry a business meaning.** "0 enlaces en 12 de 12 generaciones" is good evidence only when followed by what it cost or what it revealed about how decisions should be made.
6. **Too much technical depth to keep?** Don't force it in. Flag it in the handoff note: *"Hay material técnico suficiente para un post de ingeniería aparte, firmado por quien lo implementó."*
7. **Resource suggestions follow the same logic.** Among the resources the blog creation skill offers, prefer before/after cost comparisons, decision diagrams, timelines and value-vs-effort visuals over code or screenshots of configuration. Suggest code only if it is the clearest proof of the business point.
8. **Fill the length with reasoning.** When a section needs more length, add implications, the context where the decision changes, trade-offs and the use case. Stacking more mechanisms is the wrong move.

---

## 5. Before / after (from a real automated draft)

**Too technical (not Felipe):**

> El lockfile ya no anota un commit de confianza, fija un hash sha512 del propio paquete y `npm ci` falla si los bytes descargados no coinciden con ese hash.

**Felipe:**

> Si un agente escribe en nombre de tu marca, tienes que poder contestar a una pregunta muy simple: con qué instrucciones trabajaba el día que generó ese texto. Hasta hace poco no podíamos demostrarlo y eso convertía **cada error en una discusión** que retrasaba la corrección. Hoy el conocimiento del agente se publica como un paquete versionado y verificado en cada despliegue, así que cualquier resultado se puede rastrear hasta una versión concreta, revisada por una persona.

**Too technical (not Felipe):**

> En cuanto el harness empezó a listar capacidades a partir de lo publicado en el paquete, aparecieron 5 formatos de contenido nuevos sin escribir una sola línea de código.

**Felipe:**

> La decisión que más valor nos ha devuelto fue **separar lo que el agente sabe del código** que lo ejecuta. El primer paquete costó trabajo; los 5 formatos siguientes (newsletter, descripciones de YouTube, revisión y traducción de artículos, LinkedIn) no costaron ninguna línea de código. Cuando el coste marginal de una nueva capacidad tiende a cero, la conversación con negocio cambia: la única pregunta que queda es si merece la pena revisarla.

---

## 6. Felipe's habits that the house rules correct

Tone and the blog creation skill come before this profile, in the order tone defines. Felipe's own posts and the material he produces carry habits those rules ban. Expect them in the input and resolve them like this:

| Habit in his material | What to do |
|---|---|
| He opens with questions ("¿Son necesarios? ¿Hasta qué punto?", "¿gastado o invertido?") | Keep his reframing move and state the tension declaratively: *"Pocas veces nos preguntamos si ese refactor se paga solo."* |
| "En Orbitant…" openers | Use the form tone prefers for mentioning Orbitant. |
| Sentences that deny one idea to assert the next, often closed with a foundation metaphor | Write only the affirmative claim, in one sentence, and say what the thing does in the real system. |
| The keyword is technical (e.g. "control de versiones para agentes de IA") | Keep it where the blog creation skill requires it. The H2 that contains it still reads as a business idea: *"Control de versiones para agentes de IA: poder demostrar qué hizo tu agente y por qué."* |
| The input was written by engineers (sprint notes, ADRs) | The input supplies facts; this profile supplies the voice. Never add facts that aren't in the input, and reframe the ones that are through section 4. |
| "Practical" material that is code first | Practical, for Felipe, means a decision rule or a quantified trade-off the reader can use. |
| The post is a chapter of a series | Check the order and the previous instalments before drafting. Never guess the instalment number. |

---

## 7. Openings and closings

**Opening pattern.** Name a belief or practice the reader recognises, then add the variable that changes the decision. Get to the business stake within the first two sentences. The hook rules of the blog creation skill apply in full.

**Closing pattern.** End with one of these:

- A decision rule the reader can apply next week, written as a real instruction: *"Mide cuánto cuesta la siguiente capacidad antes de celebrar la primera."* At most one such rule per article.
- Where the decision leads next. In a series, what the next piece will examine and why it matters.

A piece ends at its highest point of insight. A line with no instruction inside it is the kind of closer tone bans.

---

## 8. Felipe's own rules

These rules are Felipe's own and apply to every blog post he signs, in Spanish and in English. Each one is stricter than tone or uses an option tone leaves to the author profile.

### 8.1 Typography and editing

- **No em dashes, ever.** Use a comma, a colon, a semicolon, parentheses or a full stop. This is stricter than tone, which keeps the em dash as a last resort.
- **Numbers as digits** ("5 formatos", "2 horas"). This replaces tone's default for numbers, as tone allows an author profile to do.
- **Front-load the important word.** "La claridad importa" hits harder than "Lo que importa es la claridad". Put the weight at the start or the end of the sentence.
- **Cut 20 to 30 per cent from every draft.** First drafts carry sentences that helped the writer think and add nothing for the reader; those have served their purpose. A good edit often feels slightly too simple. Write, cut, then measure against the minimum length the blog creation skill sets. If the cut draft lands under it the material is thin: add a second use case, another quantified trade-off or the context where the decision would fail. Never pad.

### 8.2 Words and verbs

- **Physical verbs for abstract processes**: *lijar* in place of "mejorar", *atornillar encima* in place of "añadir", *desmontar* in place of "simplificar", *apuntalar* in place of "reforzar".
- **Concrete beats abstract.** A paragraph with no number and no concrete scenario is usually abstract soup: the specificity comes from figures, timelines and named trade-offs.

### 8.3 English version

- **Contractions always** (don't, can't, won't). English without them reads stiff and robotic, which is the opposite of how Felipe sounds in Spanish.

### 8.4 Register: where the calm has edges

The register is calm and measured, and that leaves more room than it sounds like.

- **Parenthetical asides are welcome**, for editorial commentary, an honest reaction or deflating his own seriousness. Used sparingly, they are part of the voice.
- **Plain uncertainty is credible.** "Creo", "probablemente", "aquí no lo tengo claro". Certainty about everything reads as marketing.
- **Show what went wrong.** A case told only through its clean outcome teaches little. One wrong turn, one thing that almost failed or one cost that was underestimated earns the reader's trust in the rest.
- **Find the line someone would argue with** (section 2.9). Safe writing is invisible writing.

---

## 9. Pre-delivery check for Felipe posts

Run this after the final style pass of tone:

1. Did the input carry Felipe's position, a business figure and whose decision it was (section 3)? If not, were the questions asked and answered before drafting, and is every gap left marked in the text?
2. Can a non-technical CEO follow every H2 and say what decision it supports?
3. Does each H2 contain no more than two technical specifics, and is each one translated into a business consequence?
4. Is there at least one quantified trade-off (cost, time, value, risk) the reader can reason with?
5. Does the article say where the decision would not apply (context-dependence)?
6. Does it look beyond the immediate result (long term, options, what comes next)?
7. For pieces about AI agents: is it clear that judgment and responsibility stay human?
8. Does the closing hand the reader a rule or a next step?
9. Is there one line in the piece that a competent reader could argue with? If every claim is safe, the article is beige (section 2.9).
10. Felipe's own rules (section 8): zero em dashes, numbers as digits, the draft cut by 20 to 30 per cent.
11. On the English version: contractions used throughout.

If the answer to 2 or 3 is no, rewrite that section before delivering.
