// Fikua Trust, beyond the approved examples of #27: what its review found that
// no test detected.
const { test, expect } = require('./support.js');
const { WEBS, LANGS, routes } = require('./webs.js');

const [FIKUA, TRUST] = ['fikua.com', 'trust.fikua.com'].map(host => WEBS.find(w => w.host === host));
const LOCAL = { ca: /vídeos s'han gravat en un entorn local/, es: /vídeos se han grabado en un entorno local/, en: /videos were recorded in a local environment/ };
const OPEN_SOURCE = /codi (és )?obert|código (es )?abierto|open[ -]source/i;

for (const lang of LANGS) {
  test(`fikua.com says that the videos of Fikua Trust were recorded in a local environment (${lang})`, async ({ newVisitor }) => {
    const visitor = await newVisitor();
    await visitor.open(FIKUA, `/${lang}/${routes[lang].projects}/`);
    await expect(visitor.page.locator('main section#fikua-trust')).toContainText(LOCAL[lang]);
  });

  test(`Nothing says that Fikua Trust is open source: its licence is proprietary (${lang})`, async ({ newVisitor }) => {
    const visitor = await newVisitor();
    await visitor.open(TRUST, `/${lang}/`);
    await expect(visitor.page.locator('main')).not.toContainText(OPEN_SOURCE);
    await visitor.open(FIKUA, `/${lang}/${routes[lang].projects}/`);
    await expect(visitor.page.locator('main section#fikua-trust')).not.toContainText(OPEN_SOURCE);
  });
}
