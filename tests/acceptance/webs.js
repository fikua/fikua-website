// The webs this repository publishes, and what the visitor sees in them.
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const LANGS = ['ca', 'es', 'en'];
const routes = Object.fromEntries(LANGS.map(l => [l, require(path.join(ROOT, 'content', `${l}.json`)).routes]));

const WEBS = [
  {
    host: 'fikua.com',
    id: '4eab82ed-7c01-4873-88b7-4e4befb18f8c',
    dist: path.join(ROOT, 'dist'),
    phoneMenu: true,
    mailInPhoneMenu: true,
    // The pages that invite to write.
    contactPages: LANGS.flatMap(l => [`/${l}/`, `/${l}/${routes[l].projects}/`, `/${l}/${routes[l].build}/`]),
    neighbour: 'trust.fikua.com',
  },
  {
    host: 'trust.fikua.com',
    id: 'e830f654-9213-4e99-a941-173156c80567',
    dist: path.join(ROOT, 'trust', 'dist'),
    phoneMenu: true,
    contactPages: LANGS.map(l => `/${l}/`),
    neighbour: 'fikua.com',
  },
];

module.exports = {
  BUILDS: [path.join(ROOT, 'build.js'), path.join(ROOT, 'trust', 'build.js')],
  LANGS,
  routes,
  WEBS,
  NEIGHBOURS: WEBS,
};
