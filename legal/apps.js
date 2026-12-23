// The legal texts of the Fikua applications, published at
// fikua.com/<lang>/legal/<app>/<doc>/ (fikua-docs docs/legal/README.md).
// The body of each one is legal/<app>/<doc>.<lang>.html.
//
// A change in what an application stores, or for how long, changes its text
// here, and the code that applies it in the application's repository:
//   ohvea        fikua-ohvea services/issuer/internal/issuance/retention.go,
//                Keycloak realm ohvea (fikua-platform-iac tofu/keycloak)
//   qr-dinamics  qr-dinamics internal/privacy (24 months of scans, 30 days for
//                an unconfirmed account), session 30 days, backups 30 days.
//                Google Safe Browsing is not listed: it is off until the
//                panel opens (projects/qr-dinamics, APP_ENV=dev).
//
// The third-party licences stay in each application.
const TITLES = {
  notice: { ca: 'Avís legal', es: 'Aviso legal', en: 'Legal notice' },
  privacy: { ca: 'Política de privacitat', es: 'Política de privacidad', en: 'Privacy policy' },
  terms: { ca: 'Termes i condicions', es: 'Términos y condiciones', en: 'Terms and conditions' },
  cookies: { ca: 'Política de galetes', es: 'Política de cookies', en: 'Cookie policy' },
};

// Until the advisor reviews them, the published texts say that Catalan prevails.
const TRANSLATED = {
  es: 'Este texto se facilita traducido por comodidad. En caso de discrepancia, prevalece la versión en catalán.',
  en: 'This text is provided in translation for convenience. In case of discrepancy, the Catalan version prevails.',
};

const LABELS = {
  ca: { texts: 'Textos legals', version: 'Versió', updated: 'Última actualització', licenses: 'Llicències de tercers', back: 'Torna a' },
  es: { texts: 'Textos legales', version: 'Versión', updated: 'Última actualización', licenses: 'Licencias de terceros', back: 'Volver a' },
  en: { texts: 'Legal texts', version: 'Version', updated: 'Last update', licenses: 'Third-party licences', back: 'Back to' },
};

const APPS = {
  'qr-dinamics': {
    name: 'QR dinàmics',
    home: 'https://qr.fikua.com/',
    docs: ['notice', 'privacy', 'terms', 'cookies'],
    // The version that each account accepts (qr-dinamics accounts.LegalVersion).
    version: '2026-11-12',
    licenses: () => 'https://qr.fikua.com/legal/llicencies',
  },
  ohvea: {
    name: 'Fikua Ohvea',
    home: 'https://ohvea.fikua.com/',
    docs: ['privacy', 'terms', 'cookies'],
    updated: '2026-12-20',
    licenses: lang => `https://ohvea.fikua.com/${lang}/legal/licenses/`,
  },
};

module.exports = { APPS, TITLES, TRANSLATED, LABELS };
