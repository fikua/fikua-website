// fikua/fikua-website#26: no web is measured before its privacy policy says so.
const { test, expect, sleep } = require('./support.js');
const { WEBS, LANGS, routes } = require('./webs.js');
const { CLAIMS } = require('./policy.js');

const FIKUA = WEBS.find(w => w.host === 'fikua.com');
// "There is no analytics", in the three languages.
const NO_ANALYTICS = {
  ca: /\b(no|sense)\s(?:[\p{L}']+\s){0,3}(?:d')?analítica/iu,
  es: /\b(no|sin)\s(?:[\p{L}]+\s){0,3}analítica/iu,
  en: /\b(no|without|any)\s(?:\w+\s)?analytics/i,
};
const names = (text, host) => new RegExp(`(?<![\\w.-])${host.replaceAll('.', '\\.')}(?![\\w-])`).test(text);

const toSentences = text => text.split(/(?<=[.!?;])\s+|\n/).filter(Boolean);

// The text under each heading of the policy, and all its sentences.
async function readPolicy(page) {
  const sections = await page.evaluate(() => {
    const out = [''];
    for (const el of document.querySelectorAll('main h1, main h2, main h3, main p, main li, main td, main th')) {
      if (el.tagName === 'H2') out.push('');
      out[out.length - 1] += `${el.textContent}\n`;
    }
    return out;
  });
  return { sections, sentences: toSentences(sections.join('\n')), measurement: sections.filter(s => s.includes('Umami')).join('\n') };
}

for (const lang of LANGS) {
  for (const web of WEBS) {
    test(`Never: ${web.host} measured before its privacy policy says so (${lang})`, async ({ newVisitor }) => {
      const { page } = await newVisitor();
      await page.goto(`https://${web.host}/${lang}/`);
      const policy = `https://fikua.com/${lang}/${routes[lang].privacy}/`;
      await page.locator('footer a').and(page.locator(`[href="${policy}"], [href="${new URL(policy).pathname}"]`)).click();
      await expect(page).toHaveURL(policy);

      const { measurement, sentences } = await readPolicy(page);
      expect(measurement, 'the policy says that the visits are measured with Umami').not.toBe('');
      expect(names(measurement, web.host), `the part about Umami names ${web.host}:\n${measurement}`).toBe(true);
      // pki.fikua.com and starflux.fikua.com can still have no analytics, if the sentence names them.
      expect(sentences.filter(s => NO_ANALYTICS[lang].test(s) && (names(s, web.host) || !/pki\.|starflux\./.test(s))), 'sentences that deny it').toEqual([]);
    });
  }

  test(`Never: ohvea.fikua.com measured before its privacy policies say so (${lang})`, async ({ newVisitor }) => {
    const visitor = await newVisitor();
    for (const path of [`/${lang}/legal/ohvea/privacy/`, `/${lang}/${routes[lang].privacy}/`]) {
      await visitor.open(FIKUA, path);
      const { measurement, sentences } = await readPolicy(visitor.page);
      expect.soft(names(measurement, 'ohvea.fikua.com'), `${path}: the part about Umami names ohvea.fikua.com:\n${measurement}`).toBe(true);
      // The wallet, the demo and other webs can still have no analytics, if the sentence names them.
      expect.soft(sentences.filter(s => NO_ANALYTICS[lang].test(s) && (names(s, 'ohvea.fikua.com') || !/cartera|wallet|demo|pki\.|starflux\./i.test(s))), `${path}: sentences that deny it`).toEqual([]);
    }
  });

  test(`Never: data to third parties: the privacy policy no longer names Cloudflare Web Analytics (${lang})`, async ({ newVisitor }) => {
    const visitor = await newVisitor();
    await visitor.open(FIKUA, `/${lang}/${routes[lang].privacy}/`);
    await expect(visitor.page.locator('main')).toContainText('fikua.com');
    await expect(visitor.page.locator('main')).not.toContainText('Cloudflare Web Analytics');
  });
}

// The policy says what the service does with the data, and does not contradict it.
for (const lang of LANGS) {
  for (const [claim, check] of Object.entries(CLAIMS)) {
    test(`Never: the privacy policy says something else than what the service does: ${claim} (${lang})`, async ({ newVisitor }) => {
      const visitor = await newVisitor();
      await visitor.open(FIKUA, `/${lang}/${routes[lang].privacy}/`);
      const { measurement, sentences } = await readPolicy(visitor.page);
      const { says, contradicts } = check(toSentences(measurement), sentences, lang);
      expect.soft(contradicts, 'sentences that say the opposite').toEqual([]);
      expect(says, `the part about Umami says it:\n${measurement}`).toBe(true);
    });
  }
}

test('Never: the old address fikua.com/correu/ measured; it only opens the mail', async ({ newVisitor }) => {
  const visitor = await newVisitor();
  const response = await visitor.open(FIKUA, '/correu/', { waitUntil: 'commit' });
  expect(response.status()).toBe(200);
  await visitor.expectMailOpens();
  await sleep(700);
  expect(visitor.attempts, 'requests to the measurement service').toEqual([]);
});

for (const service of [undefined, 'refused', 'error 503', 'no answer']) {
  test(`Example 4: an old link to fikua.com/correu/ still opens the mail (service: ${service || 'up'})`, async ({ newVisitor }) => {
    const visitor = await newVisitor({ service });
    await visitor.open(FIKUA, '/correu/', { waitUntil: 'commit' });
    await visitor.expectMailOpens();
  });
}
