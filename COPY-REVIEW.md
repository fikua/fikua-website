# fikua.com — Frontpage Copy Review
_Prepared: 2026-06-01 — ahead of publication feature traffic spike_

---

## Verdict

The copy is clean, honest, and coherent — none of it is embarrassing to publish.
The main friction for cold first-time visitors is that the value lands late:
the H1 says *what kind of thing fikua is* ("Digital product studio"), not *what
it does for a problem they recognise*; the lead buries the lab work that is the
single strongest proof point; and two sections reuse the same "curiosity and real
problems" closer, diluting it. The OIDF recognition line is the highest-credibility
sentence on the page and its verb ("were validated in") softens it unnecessarily.
The fixes below are targeted and surgical — the bones of the copy are solid.

---

## Proposed changes

> Column order: **key path | current (EN) | proposed (EN) | proposed (ES) | rationale**
>
> Strings containing HTML are shown with tags preserved.
> `[NEEDS: …]` marks a gap that only Oriol can resolve.

| Key path | Current (EN) | Proposed (EN) | Proposed (ES) | Rationale |
|---|---|---|---|---|
| `meta.title` | `Fikua — Digital product studio` | `fikua — Digital product studio` [NEEDS: confirm wordmark casing in title tag] | `fikua — Estudio de producto digital` [NEEDS: confirm wordmark casing in title tag] | Brand rule: wordmark is lowercase "fikua". Title-tag capitalisation is Oriol's explicit call — flag only, do not assume. |
| `meta.description` | `From Swahili fichua — to reveal. We build software that turns complexity into product, and run an open lab proving it against OpenID Foundation standards.` | `From Swahili fichua — to reveal. We build software that turns complexity into product, and run an open lab that proves it with real OpenID Foundation interoperability results.` | `Del suajili fichua, revelar. Construimos software que convierte lo complejo en producto, y mantenemos un laboratorio abierto que lo demuestra con resultados reales de interoperabilidad de la OpenID Foundation.` | "proving it against standards" is vague; "with real interoperability results" is specific and search-relevant. Stays under ~155 chars. |
| `hero.eyebrow` | `From Swahili fichua — to reveal, to bring to light.` | `From Swahili fichua — to reveal, to bring to light.` _(no change)_ | `Del suajili fichua — revelar, sacar a la luz.` _(no change)_ | Accurate, on-brand, earns its place. Leave it. |
| `hero.title` | `Digital product studio` | `We turn complexity into product.` [NEEDS: Oriol to confirm H1 swap — this is a value statement, not a category label] | `Convertimos complejidad en producto.` [NEEDS: same confirmation] | "Digital product studio" is a category label; a cold visitor does not know if that category is relevant to them. A verb-led value statement is scannable and immediately answers "why should I care?". If Oriol prefers to keep it as category label, it stands — this is a suggestion, not a hard fix. |
| `hero.lead` | `We build software that turns the complex into something visible, usable, and understandable. We work on a few areas at a time. Curiosity and real problems decide the rest.` | `We build software that turns the complex into something visible, usable, and understandable. Right now: digital identity — real implementations, real interoperability results, shared openly.` | `Construimos software que convierte lo complejo en algo que se puede ver, usar y entender. Ahora mismo: identidad digital — implementaciones reales, resultados de interoperabilidad reales, compartidos abiertamente.` | Surfaces the lab in the hero rather than below the fold — the first-time visitor coming from the article needs to find the relevant signal fast. Removes the "curiosity and real problems" line here to avoid triple-use across hero, what-section closer, and contact. |
| `hero.cta_primary` | `Areas of work` | `Areas of work` _(no change)_ | `Áreas de trabajo` _(no change)_ | Clear and accurate. The anchor link behaviour confirms the label. |
| `hero.cta_secondary` | `Get in touch` | `Get in touch` _(no change)_ | `Hablemos` _(no change)_ | Short and warm. ES version is notably better than a literal translation — keep it. |
| `what.p1` | `In Swahili, <em>ficha</em> means to hide. <em>Fichua</em> is its opposite: to uncover what is hidden. That is the operation that defines Fikua.` | `In Swahili, <em>ficha</em> means to hide. <em>Fichua</em> is its opposite: to uncover what is hidden. That is the operation that defines fikua.` | `En suajili, <em>ficha</em> significa esconder. <em>Fichua</em> es su opuesto: destapar lo escondido. Esa es la operación que define a fikua.` | Wordmark rule: lowercase "fikua" in body copy. Single character fix. |
| `what.p2` | `There is technology that lives in dense specifications, opaque documents, and processes nobody fully understands. Our job is to turn that complexity into product: code that runs, interfaces that make sense, tools that get used.` | `There is technology that lives in dense specifications, opaque documents, and processes nobody fully understands. Our job is to turn that complexity into product — code that runs, interfaces that make sense, tools that get used.` | `Hay tecnología que vive en especificaciones densas, documentos opacos y procesos que nadie entiende del todo. Nuestro trabajo es convertir esa complejidad en producto — código que se ejecuta, interfaces que se entienden, herramientas que se usan.` | Colon before the list works but an em dash reads more like fikua's rhythm — direct, not listicle. No change to meaning. ES equivalent holds. |
| `areas.lab.recognition` | `Fikua's Issuer implementations were validated in the OpenID Foundation's OID4VCI Interop #2 and #3, cited in the Foundation's 2025 interoperability article.` | `fikua's Issuer implementations passed the OpenID Foundation's OID4VCI Interop #2 and #3, and were cited in the Foundation's 2025 interoperability article. [NEEDS: link to the OIDF article]` | `Las implementaciones de Issuer de fikua superaron el OID4VCI Interop #2 y #3 de la OpenID Foundation, y fueron citadas en el artículo de interoperabilidad de la Fundación de 2025. [NEEDS: enlace al artículo de la OIDF]` | "passed" is stronger and more precise than "were validated in" — conformance suites have pass/fail verdicts, and "passed" signals that clearly. Adds "and were cited" as a second credential beat rather than one compressed clause. Wordmark fix. Linking the article turns the claim from assertion to evidence. |
| `areas.lab.link` | `Visit the laboratory` | `Visit the laboratory` [NEEDS: confirm this is the right CTA wording — alternative: "See the interoperability results"] | `Visita el laboratorio` [NEEDS: same confirmation] | Current wording is fine. "See the interoperability results" is more specific and serves the publication-article audience better — Oriol to choose. |
| `areas.lab.badge` | `Non-commercial by design — for now` | `Non-commercial by design. For now.` | `No comercial por diseño. Por ahora.` | Full stop instead of em dash makes the non-commercial stance read as a deliberate, confident choice rather than an apology. Two short sentences land harder. |
| `areas.soon.body` | `New products in development. The next areas of work will be announced here. If you want to know when we publish, write to us at <a href="mailto:hola@fikua.com">hola@fikua.com</a>.` | `New products in development. The next areas of work will be announced here. Write to <a href="mailto:hola@fikua.com">hola@fikua.com</a> if you want to hear about them first.` | `Nuevos productos en desarrollo. Las próximas áreas de trabajo se anunciarán aquí. Escribe a <a href="mailto:hola@fikua.com">hola@fikua.com</a> si quieres enterarte primero.` | "If you want to know when we publish, write to us" is slightly passive. Flipping clause order makes the email CTA the active close. ES "enterarte primero" adds a small reward frame without hype. |
| `contact.body` | `For questions about Fikua, future products, or collaborations, write to us. We choose what we work on carefully — curiosity and real problems decide the rest.` | `Questions about fikua, future products, or collaborations — write to us. We choose what we work on carefully.` | `Preguntas sobre fikua, futuros productos o colaboraciones — escríbenos. Elegimos con cuidado en qué trabajamos.` | Removes "curiosity and real problems decide the rest" — it already appears in hero (current) and would also appear in what.p2 closer if retained. Cutting here removes triple repetition. The wordmark fix and a tighter opening clause. The section does not need a kicker; the email link is the kicker. |

---

## Open decisions for Oriol

- **[NEEDS: H1 swap]** `hero.title` — confirm whether to replace "Digital product studio" with "We turn complexity into product." (or "Convertimos complejidad en producto." in ES). If kept as-is, no action needed.
- **[NEEDS: meta.title wordmark casing]** `meta.title` — is lowercase "fikua" correct in the browser title tag, or do you prefer "Fikua" there? Both are defensible; the brand rule covers body copy, and you said you make the call on title-tag presentation.
- **[NEEDS: OIDF article URL]** `areas.lab.recognition` — link to the Foundation's 2025 interoperability article to make the claim evidential, not just asserted. If the URL is public, paste it into the EN+ES recognition strings as an `<a>` tag.
- **[NEEDS: lab.link wording]** `areas.lab.link` — choose between "Visit the laboratory" (current, generic) and "See the interoperability results" (specific, serves readers arriving from the article). Either works; the latter has stronger pull for the publication-spike audience.
- **[NEEDS: GitHub / LinkedIn URLs]** No social links appear in the current template. If you plan to add them for the publication traffic, surface them in the footer — confirm URLs and whether they go in the footer or hero section.
