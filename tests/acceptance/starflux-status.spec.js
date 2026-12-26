// fikua/fikua-starflux-web#14, example 8: fikua.com says the same state of
// Starflux as its web, with no version number.
const { test, expect } = require('./support.js');
const { WEBS, LANGS, routes } = require('./webs.js');

const FIKUA = WEBS.find(w => w.host === 'fikua.com');
const STATE = { ca: 'En proves', es: 'En pruebas', en: 'In testing' };

for (const lang of LANGS) {
  test(`Example 8 of fikua-starflux-web#14: the projects page says that Starflux is "${STATE[lang]}", with no version (${lang})`, async ({ newVisitor }) => {
    const visitor = await newVisitor();
    await visitor.open(FIKUA, `/${lang}/${routes[lang].projects}/`);
    const project = visitor.page.locator('main section#starflux');
    await expect(project.locator('.status')).toHaveText(STATE[lang]);
    await expect(project).not.toContainText(/versi[oó]n?\s*v?\d|\bv\d+\.\d+|\b0\.\d+/i);
  });
}
