// fikua/fikua-website#26, example 1 on the pages of fikua.com that do not invite
// to write: the legal pages and the privacy policy (measurement.spec.js has the
// others). And the error page, which is not measured.
const fs = require('fs');
const path = require('path');
const { test, expect, sleep, visitTo, clickOn } = require('./support.js');
const { WEBS, LANGS, routes } = require('./webs.js');

const FIKUA = WEBS.find(w => w.host === 'fikua.com');
const PARTS = 3; // each language in parts, which run in parallel and cover every page

for (const lang of LANGS) {
  for (let part = 0; part < PARTS; part++) {
    test(`Example 1: on every other page of fikua.com in ${lang} (legal, privacy), each link to hola@fikua.com opens the mail and adds one click (part ${part + 1} of ${PARTS})`, async ({ newVisitor }) => {
      const pages = fs.readdirSync(path.join(FIKUA.dist, lang), { recursive: true })
        .filter(f => f.endsWith('index.html')).map(f => `/${lang}/${f.replace(/index\.html$/, '')}`)
        .filter(page => !FIKUA.contactPages.includes(page)).sort();
      expect(pages).toEqual(expect.arrayContaining([routes[lang].privacy, routes[lang].legal, 'legal/ohvea/privacy', 'legal/qr-dinamics/terms'].map(p => `/${lang}/${p}/`)));

      const visitor = await newVisitor();
      const [visits, mails, clicks] = [[], [], []]; // what is expected so far
      for (const page of pages.filter((_, i) => i % PARTS === part)) {
        await visitor.open(FIKUA, page);
        visits.push(visitTo(FIKUA, page));
        await visitor.expectVisits(visits);
        const links = visitor.page.locator('a[href*="hola@fikua.com"]').filter({ visible: true });
        const addresses = await links.evaluateAll(all => all.map(a => a.href));
        expect(addresses.length, `links to write in ${page}`).toBeGreaterThan(0);
        for (const [i, address] of addresses.entries()) {
          await links.nth(i).click();
          mails.push(address);
          clicks.push(clickOn(FIKUA, page));
          await expect.poll(() => visitor.mails, { message: `${page}: the mail opens` }).toEqual(mails);
          await expect.poll(() => visitor.clicks, { message: `${page}: click counted on link ${i + 1} of ${addresses.length} (${address})` }).toEqual(clicks);
        }
        expect(visitor.visits, 'the clicks are not other visits').toEqual(visits);
      }
    });
  }
}

test('Never: the error page of fikua.com measured; its link only opens the mail', async ({ newVisitor }) => {
  const visitor = await newVisitor();
  const response = await visitor.open(FIKUA, '/ca/no-existeix/');
  expect(response.status()).toBe(404);
  await visitor.page.locator('a[href^="mailto:hola@fikua.com"]').click();
  await visitor.expectMailOpens();
  await sleep(700);
  expect(visitor.attempts, 'requests to the measurement service').toEqual([]);
});
