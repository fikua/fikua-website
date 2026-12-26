// fikua/fikua-website#27: who arrives at trust.fikua.com knows what they can
// see, what they cannot ask for and the state of the service. Example 5 is
// about the README files of other repositories: it is not tested here.
//
// Only two Spanish texts are approved word by word (STATE.es and the question
// of example 6). The rest is checked by its meaning, sentence by sentence.
const { test, expect, MAIL_LINK } = require('./support.js');
const { WEBS, LANGS, routes } = require('./webs.js');

const TRUST = WEBS.find(w => w.host === 'trust.fikua.com');
const FIKUA = WEBS.find(w => w.host === 'fikua.com');
// Where each web talks about Fikua Trust.
const PLACES = [
  { web: TRUST, page: lang => `/${lang}/`, area: 'main' },
  { web: FIKUA, page: lang => `/${lang}/${routes[lang].projects}/`, area: 'main section#fikua-trust' },
];
const [ON_TRUST, ON_FIKUA] = PLACES;
const REPOS = ['https://github.com/fikua/fikua-ca-service', 'https://github.com/fikua/fikua-sign-service'];

const STATE = {
  ca: /Sandbox · (?=[^.]*en (marxa|funcionament))(?=[^.]*entorns de prov(es|a))(?=[^.]*Fikua Ohvea)(?=[^.]*altres sistemes)[^.]*/,
  es: /Sandbox · en marcha para los entornos de pruebas de Fikua Ohvea y de otros sistemas/,
  en: /Sandbox · (?=[^.]*(running|live|in operation))(?=[^.]*test(ing)? environments)(?=[^.]*Fikua Ohvea)(?=[^.]*other systems)[^.]*/,
};

const WORDS = {
  ca: {
    not: /(^|[^\p{L}])(no|cap|ningú|ni|sense)(?!\p{L})/iu,
    can: { videos: /v[ií]deos?/i, certificates: /certificats/i, crl: /\bCRL\b|llist\S+ de revocaci/i, policy: /pol[ií]tica/i, code: /\bcodi\b/i },
    give: /\b(d[oó]na|donem|dono|donar|emet|emetem|emeto|ofereix|oferim|lliura|facilita)/i,
    certificates: /certificats?/i,
    others: /tercers|ningú|altres|de fora/i,
    forNow: /de moment|ara per ara|per ara|ara mateix|encara|avui/i,
    why: /perqu[eè]|ja que|per això|motiu|raó|per què/i,
    read: /\b(llegir|llegeix|veure|mirar|consultar|a la vista)/i,
    otherUse: /(altr\S+|qualsevol) (ús|cosa)|fer(-lo|-ne|-la)? servir|(^|[^\p{L}])ús(?!\p{L})/iu,
    permission: /perm[ií]s|autoritzaci/i,
    written: /per escrit/i,
    ask: /pregunt|dubte/i,
    comment: /pregunt|dubte|coment|opin|penses|sembla/i,
    old: /Vols veure'l en marxa/i,
    request: /accés|certificat|credencial|compte d'usuari/i,
    provider: /prestador de serveis de confiança/i, imitates: /\bimita/i,
    legal: /(validesa|valor|efectes?) (legals?|jurídi\S+)|qualificats?/i,
    fictitious: /fictíci/i,
    offer: /\bpreus?\b|€|tarif|pressupost|contracta|\bcompra|subscripci|oferta comercial/i,
    issues: /\bemet/i, signs: /\bsigna\b|signatura remota/i,
  },
  es: {
    not: /(^|[^\p{L}])(no|ningún|ninguna|nadie|ni|sin)(?!\p{L})/iu,
    can: { videos: /v[ií]deos?/i, certificates: /certificados/i, crl: /\bCRL\b|listas? de revocaci/i, policy: /pol[ií]tica/i, code: /c[oó]digo/i },
    give: /\b(da|damos|doy|dar|emite|emitimos|emito|ofrece|ofrecemos|entrega|facilita)/i,
    certificates: /certificados?/i,
    others: /terceros|nadie|otr[oa]s|de fuera/i,
    forNow: /de momento|por ahora|por el momento|ahora mismo|todav[ií]a|aún|hoy/i,
    why: /porque|ya que|puesto que|por eso|motivo|raz[oó]n|por qu[eé]/i,
    read: /\b(leer|lee|ver|mirar|consultar|a la vista)/i,
    otherUse: /(otro|cualquier) (uso|cosa)|usarlo|utilizarlo|\buso\b/i,
    permission: /permiso|autorizaci/i,
    written: /por escrito/i,
    ask: /pregunt|duda/i,
    comment: /pregunt|duda|coment|opin|piensas|parece/i,
    old: /¿Quieres verlo en marcha\?/i,
    request: /acceso|certificado|credencial|cuenta de usuario/i,
    provider: /prestador de servicios de confianza/i, imitates: /\bimita/i,
    legal: /(validez|valor|efectos?) (legal(es)?|jurídic\S+)|cualificad[oa]s?/i,
    fictitious: /fictici/i,
    offer: /\bprecios?\b|€|tarifa|presupuesto|contrata|\bcompra|suscripci|oferta comercial/i,
    issues: /\bemit/i, signs: /\bfirma\b/i,
  },
  en: {
    not: /\b(not|no|nobody|never|cannot|without|nor)\b|n['’]t\b/i,
    can: { videos: /videos?/i, certificates: /certificates/i, crl: /\bCRLs?\b|revocation lists?/i, policy: /policy/i, code: /\bcode/i },
    give: /\b(give|issue|provide|offer|hand)/i,
    certificates: /certificates?/i,
    others: /third part|anyone|anybody|nobody|others|outside/i,
    forNow: /for now|for the moment|at the moment|right now|currently|at present|yet|today/i,
    why: /because|since|\bas it\b|that is why|reason|\bwhy\b|\bso\b/i,
    read: /\b(read|see|look|view)/i,
    otherUse: /(other|any) (use|thing)|anything else|\buse\b/i,
    permission: /permission|authori[sz]ation/i,
    written: /written|in writing/i,
    ask: /question/i,
    comment: /\bask|question|comment|opinion|think|feedback/i,
    old: /Do you want to see it running/i,
    request: /access|certificate|credential|user account/i,
    provider: /trust service provider/i, imitates: /\bimitat/i,
    legal: /legal(ly)? (validity|value|effect|valid|binding)|(?<!\p{L})qualified/iu,
    fictitious: /fictitious|fictional|invented/i,
    offer: /\bpric(e|es|ing)\b|€|\bfees?\b|\bquote\b|\bbuy\b|purchase|subscription|commercial offer/i,
    issues: /\bissu/i, signs: /\bsign(s|ing)\b/i,
  },
};

// The visible text, one sentence per item.
const sentencesOf = text => text.split(/\n+|(?<=[.!?:])\s+/).map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean);
const all = (text, patterns) => patterns.every(p => p.test(text));
// The sentence, with the ones just before and after it.
const around = (sentences, i, n = 2) => sentences.slice(Math.max(0, i - n), i + n + 1).join(' ');

async function open(newVisitor, place, lang) {
  const visitor = await newVisitor();
  const response = await visitor.open(place.web, place.page(lang));
  expect(response.status()).toBe(200);
  const area = visitor.page.locator(place.area);
  await expect(area).toBeVisible();
  return { visitor, page: visitor.page, area, sentences: sentencesOf(await area.innerText()) };
}

for (const lang of LANGS) {
  const w = WORDS[lang];

  test(`Example 1: a visitor reads together what they can do: watch the videos, look at the certificates and CRLs, read the policy and see the code (${lang})`, async ({ newVisitor }) => {
    const { page, area } = await open(newVisitor, ON_TRUST, lang);
    const missing = (await area.locator('section').allInnerTexts())
      .map(text => Object.keys(w.can).filter(k => !w.can[k].test(text)))
      .sort((a, b) => a.length - b.length)[0];
    expect(missing, 'what the most complete section does not mention').toEqual([]);
    await expect(page.locator('main video').first()).toBeVisible();
    for (const url of ['https://pki.fikua.com', 'https://pki.fikua.com/cps/', ...REPOS]) {
      await expect(area.locator(`a:is([href="${url}"], [href="${url}/"])`).first(), `link to ${url}`).toBeVisible();
    }
  });

  test(`Example 2: a developer who looks for a test certificate reads that, for now, Fikua gives none to third parties, and why (${lang})`, async ({ newVisitor }) => {
    const { sentences } = await open(newVisitor, ON_TRUST, lang);
    const said = sentences.map((s, i) => [s, around(sentences, i)]).filter(([s]) => all(s, [w.not, w.give, w.certificates, w.others]));
    expect(said.length, 'sentences saying that Fikua gives no certificates to third parties').toBeGreaterThan(0);
    expect(said.map(([, near]) => near).filter(near => w.forNow.test(near)), 'it says that this is for now').not.toEqual([]);
    expect(said.map(([, near]) => near).filter(near => w.why.test(near)), 'it says why').not.toEqual([]);
  });

  test(`Example 3: the developer reads that the code can be read on GitHub and that any other use needs written permission (${lang})`, async ({ newVisitor }) => {
    const { sentences } = await open(newVisitor, ON_TRUST, lang);
    const said = sentences.map((s, i) => [s, around(sentences, i)]).filter(([s]) => all(s, [w.permission, w.written]));
    expect(said.length, 'sentences asking for written permission').toBeGreaterThan(0);
    expect(said.map(([, near]) => near).filter(near => all(near, [w.otherUse, w.can.code, w.read, /GitHub/])), 'next to it: any other use, and the code can be read on GitHub').not.toEqual([]);
  });

  test(`Example 4: trust.fikua.com says the state: Sandbox, running for the test environments of Fikua Ohvea and other systems (${lang})`, async ({ newVisitor }) => {
    const { area } = await open(newVisitor, ON_TRUST, lang);
    await expect(area.getByText(STATE[lang]).filter({ visible: true }).first()).toBeVisible();
  });

  test(`Example 4: fikua.com says the same state as trust.fikua.com (${lang})`, async ({ newVisitor }) => {
    const said = [];
    for (const place of [ON_FIKUA, ON_TRUST]) {
      const { area } = await open(newVisitor, place, lang);
      const state = area.getByText(STATE[lang]).filter({ visible: true }).first();
      await expect(state, `the state in ${place.web.host}`).toBeVisible();
      said.push((await state.textContent()).replace(/\s+/g, ' ').match(STATE[lang])[0].trim());
    }
    expect(said[0]).toBe(said[1]);
  });

  test(`Example 6: the text next to the mail invites to ask or to comment on the project, not to ask for access or certificates (${lang})`, async ({ newVisitor }) => {
    const { area } = await open(newVisitor, ON_TRUST, lang);
    const end = area.locator('section').filter({ has: area.page().locator(MAIL_LINK) }).last();
    await expect(end.locator(MAIL_LINK).first()).toBeVisible();
    const title = end.getByRole('heading');
    if (lang === 'es') await expect(title).toHaveText('¿Tienes una pregunta?');
    else {
      await expect(title).toHaveText(w.ask);
      await expect(title).toHaveText(/\?$/);
    }
    await expect(area).not.toContainText(w.old);
    const heading = (await title.innerText()).trim();
    const text = sentencesOf(await end.innerText()).filter(s => s !== heading);
    expect(text.filter(s => w.comment.test(s)), 'sentences inviting to ask or to comment').not.toEqual([]);
    expect(text.filter(s => w.request.test(s) && !w.not.test(s)), 'sentences inviting to ask for access or certificates').toEqual([]);
  });

  for (const place of PLACES) {
    const where = `${place.web.host}, ${lang}`;

    test(`Example 7: no text says the version number of a service; the version is on GitHub (${where})`, async ({ newVisitor }) => {
      const { page, area } = await open(newVisitor, place, lang);
      const texts = [await area.innerText(), await page.title(), await page.locator('meta[name="description"]').getAttribute('content')].join('\n');
      expect(texts).toContain('Fikua');
      // Not the numbers of standards, algorithms or OIDs.
      const SERVICE_VERSIONS = [
        /Fikua (CA|Sign|Trust)[\s,:·(]*(versi(ón|ó|on)\s*)?v?\d+(\.\d+)+/i,
        /versi(ón|ó|on)\s*v?\d+(\.\d+)*\s+(de|del|dels|of)\s+(la |el |los |les |els |the )?(Fikua|serv|consol)/i,
        /(?<![\d.])v?0\.\d+\.\d+(?!\.?\d)/i,
      ];
      expect(SERVICE_VERSIONS.map(p => texts.match(p)?.[0]).filter(Boolean), 'version numbers of the services').toEqual([]);
      for (const url of REPOS) await expect(area.locator(`a[href="${url}"]`).first()).toBeVisible();
    });

    test(`Example 8: the videos do not load and the page still explains what each service does (${where})`, async ({ newVisitor }) => {
      const visitor = await newVisitor();
      const aborted = [];
      await visitor.page.route('**/assets/video/**', route => {
        aborted.push(new URL(route.request().url()).pathname);
        return route.abort('failed');
      });
      await visitor.open(place.web, place.page(lang));
      const area = visitor.page.locator(place.area);
      const videos = area.locator('video');
      const count = await videos.count();
      expect(count, 'videos in the page').toBeGreaterThan(0);
      await videos.evaluateAll(list => list.forEach(v => { v.play().catch(() => {}); }));
      await expect.poll(() => aborted.filter(p => p.endsWith('.mp4')).length, { message: 'videos that failed' }).toBeGreaterThanOrEqual(count);
      const sentences = sentencesOf(await area.innerText());
      for (const [name, does] of [['Fikua CA', [w.issues, w.certificates]], ['Fikua Sign', [w.signs]]]) {
        const explained = sentences.some((s, i) => s.includes(name) && all(sentences.slice(i, i + 4).join(' '), does));
        expect(explained, `${name} is explained`).toBe(true);
      }
      expect(visitor.errors, 'errors in the page').toEqual([]);
    });

    test(`Never: the Sandbox notices disappear (${where})`, async ({ newVisitor }) => {
      const { area } = await open(newVisitor, place, lang);
      await expect(area.locator('.status').first()).toBeVisible();
      await expect(area.locator('.status').first()).toHaveText(/^\s*Sandbox/);
      const note = area.locator('.note').filter({ hasText: 'Sandbox' }).first();
      await expect(note).toBeVisible();
      await expect(note).toContainText(w.fictitious);
    });

    test(`Never: a text suggests that Fikua is a trust service provider (${where})`, async ({ newVisitor }) => {
      const { sentences } = await open(newVisitor, place, lang);
      const said = sentences.filter(s => w.provider.test(s));
      expect(said.filter(s => /Fikua/.test(s) && w.not.test(s)), 'the notice that Fikua is not one').not.toEqual([]);
      expect(said.filter(s => !w.not.test(s) && !w.imitates.test(s)), 'sentences that suggest it').toEqual([]);
    });

    test(`Never: a text suggests that the certificates have legal validity (${where})`, async ({ newVisitor }) => {
      const { sentences } = await open(newVisitor, place, lang);
      const said = sentences.filter(s => w.legal.test(s));
      expect(said.filter(s => w.certificates.test(s) && w.not.test(s)), 'the notice that they have none').not.toEqual([]);
      expect(said.filter(s => !w.not.test(s)), 'sentences that suggest it').toEqual([]);
    });

    test(`Never: a text suggests a commercial offer (${where})`, async ({ newVisitor }) => {
      const { sentences } = await open(newVisitor, place, lang);
      expect(sentences.length).toBeGreaterThan(5);
      expect(sentences.filter(s => w.offer.test(s) && !w.not.test(s)), 'sentences that suggest it').toEqual([]);
    });
  }
}
