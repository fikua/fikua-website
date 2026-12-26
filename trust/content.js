// Texts of trust.fikua.com. The ones shared with the projects page of fikua.com
// (summary, problem, note, state, videos) are in ../content/<lang>.json.
const PKI = 'https://pki.fikua.com';
const CPS = 'https://pki.fikua.com/cps/';
const SIGN = 'https://github.com/fikua/fikua-sign-service';
const CA = 'https://github.com/fikua/fikua-ca-service';

module.exports = {
  ca: {
    title: 'Fikua Trust: certificats i signatura remota de proves',
    skip: 'Vés al contingut principal',
    nav: { open: 'Què hi pots fer', what: 'Què és', how: 'Com funciona', videos: 'Mira els vídeos' },
    by: 'Fikua Trust · un projecte de',
    hero: 'Certificats i signatures de proves que funcionen de debò',
    what: {
      title: 'Dos serveis, una consola',
      lead: 'Fikua Trust imita un prestador de serveis de confiança. Així un sistema es pot provar de cap a cap.',
      services: [
        {
          name: 'Fikua CA',
          text: "L'autoritat de certificació. Diu de qui és una clau.",
          points: [
            "Emet certificats de persona física, de segell electrònic i d'accés.",
            'Revoca un certificat i en publica la llista a l\'acte.',
            "La clau d'un certificat de persona es crea al navegador. El servidor no la veu.",
          ],
        },
        {
          name: 'Fikua Sign',
          text: 'El servei de signatura remota. Signa per a un sistema, sense donar-li la clau.',
          points: [
            "Segueix l'API CSC, l'estàndard de signatura remota.",
            'Fa signatures JAdES, CAdES i XAdES.',
            'Guarda les claus en un HSM per programari. Les claus no en surten mai.',
          ],
        },
      ],
    },
    how: {
      title: "D'on ve la confiança",
      lead: 'Cada certificat el signa el nivell de sobre. Qui confia en una arrel pot comprovar tota la cadena.',
      chain: [
        ["L'arrel", 'Es guarda fora de línia, en un llapis USB. Només es fa servir per signar les autoritats emissores i la seva llista de revocació.'],
        ["L'autoritat emissora", "Treballa en línia. N'hi ha una per a persones, una per a segells i una d'accés per a cada entorn."],
        ['El certificat', 'És el que fa servir una persona o un sistema de prova. Una persona autoritzada aprova cada emissió.'],
      ],
      after: 'Cada autoritat emissora publica cada dia la llista dels certificats revocats (CRL). També la publica just després de cada revocació.',
    },
    videos: "Són gravacions d'un entorn local, amb dades inventades i autoritats d'un sol ús. No tenen so i porten subtítols.",
    open: {
      title: 'Què hi pots fer',
      lead: 'Tot això és públic. No cal compte ni permís per mirar-ho:',
      links: [
        ['Mirar els vídeos', '#videos', "Com s'emet i com es revoca un certificat, i com s'emet un segell."],
        ['Consultar els certificats i les CRL', PKI, 'Les autoritats, les seves empremtes i les llistes de revocació (en anglès).'],
        ['Llegir la política de certificació', CPS, "Com s'emeten i com es revoquen els certificats (en anglès)."],
        ['Veure el codi de Fikua CA', CA, 'A GitHub.'],
        ['Veure el codi de Fikua Sign', SIGN, 'A GitHub.'],
      ],
      limits: [
        ['Fikua no dona certificats a tercers, de moment', "El motiu és que Fikua Trust és un laboratori. Una persona aprova cada emissió, i no hi ha suport per a gent de fora. La consola és només per a qui opera el servei."],
        ['El codi es pot llegir', 'És a la vista a GitHub. Per a qualsevol altre ús, com copiar-lo o instal·lar-lo, cal permís per escrit.'],
      ],
    },
    end: { title: 'Tens una pregunta?', lead: "Escriu-me si vols preguntar res o comentar el projecte. Et respon l'Oriol." },
  },
  es: {
    title: 'Fikua Trust: certificados y firma remota de pruebas',
    skip: 'Saltar al contenido principal',
    nav: { open: 'Qué puedes hacer', what: 'Qué es', how: 'Cómo funciona', videos: 'Mira los vídeos' },
    by: 'Fikua Trust · un proyecto de',
    hero: 'Certificados y firmas de pruebas que funcionan de verdad',
    what: {
      title: 'Dos servicios, una consola',
      lead: 'Fikua Trust imita a un prestador de servicios de confianza. Así un sistema se puede probar de principio a fin.',
      services: [
        {
          name: 'Fikua CA',
          text: 'La autoridad de certificación. Dice de quién es una clave.',
          points: [
            'Emite certificados de persona física, de sello electrónico y de acceso.',
            'Revoca un certificado y publica la lista al momento.',
            'La clave de un certificado de persona se crea en el navegador. El servidor no la ve.',
          ],
        },
        {
          name: 'Fikua Sign',
          text: 'El servicio de firma remota. Firma para un sistema, sin darle la clave.',
          points: [
            'Sigue la API CSC, el estándar de firma remota.',
            'Hace firmas JAdES, CAdES y XAdES.',
            'Guarda las claves en un HSM por software. Las claves nunca salen de allí.',
          ],
        },
      ],
    },
    how: {
      title: 'De dónde viene la confianza',
      lead: 'Cada certificado lo firma el nivel de arriba. Quien confía en una raíz puede comprobar toda la cadena.',
      chain: [
        ['La raíz', 'Se guarda fuera de línea, en una memoria USB. Solo se usa para firmar las autoridades emisoras y su lista de revocación.'],
        ['La autoridad emisora', 'Trabaja en línea. Hay una para personas, una para sellos y una de acceso para cada entorno.'],
        ['El certificado', 'Es lo que usa una persona o un sistema de prueba. Una persona autorizada aprueba cada emisión.'],
      ],
      after: 'Cada autoridad emisora publica cada día la lista de los certificados revocados (CRL). También la publica justo después de cada revocación.',
    },
    videos: 'Son grabaciones de un entorno local, con datos inventados y autoridades de un solo uso. No tienen sonido y llevan subtítulos.',
    open: {
      title: 'Qué puedes hacer',
      lead: 'Todo esto es público. No hace falta cuenta ni permiso para mirarlo:',
      links: [
        ['Ver los vídeos', '#videos', 'Cómo se emite y cómo se revoca un certificado, y cómo se emite un sello.'],
        ['Consultar los certificados y las CRL', PKI, 'Las autoridades, sus huellas y las listas de revocación (en inglés).'],
        ['Leer la política de certificación', CPS, 'Cómo se emiten y cómo se revocan los certificados (en inglés).'],
        ['Ver el código de Fikua CA', CA, 'En GitHub.'],
        ['Ver el código de Fikua Sign', SIGN, 'En GitHub.'],
      ],
      limits: [
        ['Fikua no da certificados a terceros, de momento', 'El motivo es que Fikua Trust es un laboratorio. Una persona aprueba cada emisión, y no hay soporte para gente de fuera. La consola es solo para quien opera el servicio.'],
        ['El código se puede leer', 'Está a la vista en GitHub. Para cualquier otro uso, como copiarlo o instalarlo, hace falta permiso por escrito.'],
      ],
    },
    end: { title: '¿Tienes una pregunta?', lead: 'Escríbeme si quieres preguntar algo o comentar el proyecto. Te responde Oriol.' },
  },
  en: {
    title: 'Fikua Trust: test certificates and remote signing',
    skip: 'Skip to main content',
    nav: { open: 'What you can do', what: 'What it is', how: 'How it works', videos: 'Watch the videos' },
    by: 'Fikua Trust · a project by',
    hero: 'Test certificates and signatures that really work',
    what: {
      title: 'Two services, one console',
      lead: 'Fikua Trust imitates a trust service provider, so that a system can be tested from end to end.',
      services: [
        {
          name: 'Fikua CA',
          text: 'The certification authority. It says whose key a key is.',
          points: [
            'It issues natural person, electronic seal and access certificates.',
            'It revokes a certificate and publishes the list at once.',
            "The key of a person's certificate is made in the browser. The server never sees it.",
          ],
        },
        {
          name: 'Fikua Sign',
          text: 'The remote signing service. It signs for a system and never hands over the key.',
          points: [
            'It follows the CSC API, the remote signing standard.',
            'It makes JAdES, CAdES and XAdES signatures.',
            'It keeps the keys in a software HSM. The keys never leave it.',
          ],
        },
      ],
    },
    how: {
      title: 'Where the trust comes from',
      lead: 'The level above signs each certificate. Whoever trusts a root can check the whole chain.',
      chain: [
        ['The root', 'It is kept offline, on a USB drive. It is used only to sign the issuing authorities and their revocation list.'],
        ['The issuing authority', 'It works online. There is one for persons, one for seals, and one for access in each environment.'],
        ['The certificate', 'It is what a test person or a test system uses. An authorised person approves every issuance.'],
      ],
      after: 'Every day, each issuing authority publishes the list of its revoked certificates (CRL). It also publishes it right after each revocation.',
    },
    videos: 'They were recorded in a local environment, with invented data and single-use authorities. They have captions and no sound.',
    open: {
      title: 'What you can do',
      lead: 'All of this is public. You need no account and no permission to look at it:',
      links: [
        ['Watch the videos', '#videos', 'How a certificate is issued and revoked, and how a seal is issued.'],
        ['Look up the certificates and the CRLs', PKI, 'The authorities, their fingerprints and the revocation lists.'],
        ['Read the certification policy', CPS, 'How certificates are issued and revoked.'],
        ['See the code of Fikua CA', CA, 'On GitHub.'],
        ['See the code of Fikua Sign', SIGN, 'On GitHub.'],
      ],
      limits: [
        ['Fikua gives no certificates to third parties, for now', 'The reason is that Fikua Trust is a laboratory. A person approves every issuance, and there is no support for people from outside. The console is only for the people who operate the service.'],
        ['You can read the code', 'It is in plain view on GitHub. Any other use, such as copying or installing it, needs written permission.'],
      ],
    },
    end: { title: 'Do you have a question?', lead: 'Write to me to ask something or to talk about the project. Oriol will answer.' },
  },
};
