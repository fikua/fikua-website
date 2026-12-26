// What the privacy policy has to say of the measurement, by meaning and in the
// three languages: any wording passes if a sentence affirms the fact and no
// sentence denies it. Stems and short distances, never a full sentence.
const L = '(?<!\\p{L})'; // start of a word; \b does not know accents
const E = '(?!\\p{L})';
const KEEP = {
  ca: '(?:des(?:em|a|en|ar|at|ats|ada|ades)|guard(?:em|a|en|ar|at|ats|ada|ades)|conserv\\p{L}+|emmagatzem\\p{L}*|registr(?:em|a|en|ar|at|ats|ada|ades))',
  es: '(?:guard(?:amos|a|an|ar|ado|ados|ada|adas)|conserv\\p{L}+|almacen\\p{L}+|registr(?:amos|a|an|ar|ado|ados|ada|adas))',
  en: '(?:keeps?|kept|stor(?:e|es|ed|ing)|sav(?:e|es|ed|ing)|retain\\p{L}*|record(?:s|ed)?|log(?:s|ged)?)',
};
const NOT = { ca: 'no|ni|sense|mai|cap', es: 'no|ni|sin|nunca|ningún|ninguna', en: "no|not|nor|neither|never|without|don['’]t|doesn['’]t|isn['’]t" };
const BUT = { ca: 'però|sinó|i', es: 'pero|sino|y', en: 'but|and' };
const DELETE = { ca: 'esborr|elimin|suprim', es: 'borr|elimin|suprim', en: 'delet|eras|remov' };
const COMPUTE = { ca: 'calcul|obt[eé]|deriv|a partir|amb', es: 'calcul|obt[ei]|deriv|a partir|con', en: 'comput|calculat|deriv|from|with' };
const COMPUTES = { ca: 'calcul(?:em|a|ar)', es: 'calcul(?:amos|a|ar)', en: '(?:compute|calculate)s?' };
const IP = { ca: '(?:adre(?:ça|ces) )?IP', es: '(?:direcci(?:ón|ones) )?IP', en: 'IP(?: address(?:es)?)?' };
const CODE = { ca: 'codis?', es: 'códigos?', en: 'codes?' };
const BROWSER = { ca: 'navegador', es: 'navegador', en: 'browser' };
const WHEN = { ca: '(?:data|dia)(?: i|,)? (?:l[’\'])?hora|moment', es: '(?:fecha|día)(?: y|,)? (?:la )?hora|momento', en: '(?:date|day)(?: and|,)? (?:the )?time|time and (?:the )?date' };
const AGGREGATE = { ca: 'agregad\\p{L}+|agregat', es: 'agregad\\p{L}+', en: 'aggregated?' };
const ONLY = { ca: 'només|únicament|sols|exclusivament', es: 'solo|sólo|únicamente|exclusivamente', en: 'only|solely|just|exclusively' };
const COUNT = { ca: 'compt|mesur|registr', es: 'cont|cuent|med|mid|registr', en: 'count|measur|record' };
const DAILY = { ca: 'cada dia|diàri|cada 24 hores', es: 'cada día|diari|cada 24 horas', en: 'every day|each day|daily|every 24 hours' };
const CHANGE = { ca: 'canvi|nou|renov|diferent', es: 'cambi|nuevo|renuev|distint|diferente', en: 'chang|new|renew|differ' };
const DIFFERENT = { ca: 'diferent|distint|propi|vari|canvi', es: 'diferente|distint|propi|varía|cambia', en: 'differ|own|var(?:y|ies)|chang' };
const EACH_WEB = { ca: '(?:cada|segons (?:el|la)) (?:web|lloc)|entre webs', es: '(?:cada|según (?:el|la)) (?:web|sitio)|entre webs', en: '(?:each|every|per|by) (?:web|site)|between (?:web)?sites' };
const MONTHS = { ca: '(?:25|vint-i-cinc) mesos', es: '(?:25|veinticinco) meses', en: '(?:25|twenty-five) months' };

const has = (text, stems) => new RegExp(`${L}(?:${stems})`, 'iu').test(text);
const find = (text, words) => [...text.matchAll(new RegExp(`${L}(?:${words})${E}`, 'giu'))].map(m => ({ from: m.index, to: m.index + m[0].length }));

// "not" just before a point of the sentence: up to three words, and no "but".
function denied(text, at, lang) {
  const before = text.slice(0, at).match(new RegExp(`${L}(?:${NOT[lang]})${E}((?:\\s+[^\\s,;:]+){0,3}?)\\s*(?:\\p{L}['’])?$`, 'iu'));
  return !!before && !new RegExp(`\\s(?:${BUT[lang]})${E}`, 'iu').test(before[1]);
}

// Each time that a sentence says that a thing is kept ("yes") or not kept ("no").
function kept(text, thing, lang, isIt = () => true) {
  const answers = [];
  for (const verb of find(text, KEEP[lang])) {
    for (const object of find(text, thing[lang])) {
      if (!isIt(text, verb, object)) continue;
      answers.push(denied(text, verb.from, lang) || (verb.from < object.from && denied(text, object.from, lang)) ? 'no' : 'yes');
    }
  }
  return answers;
}

// "A code computed from the IP address" names the IP only as the origin of the code.
const asOrigin = (text, ip, lang) => new RegExp(`${L}(?:${COMPUTE[lang]})[^,;:.]{0,30}$`, 'iu').test(text.slice(0, ip.from));
const between = (text, a, b) => text.slice(Math.min(a.to, b.to), Math.max(a.from, b.from));
const ipItself = lang => (text, verb, ip) => !asOrigin(text, ip, lang) && !has(between(text, verb, ip), CODE[lang]);
// Not the code: "we keep the page and compute a code", or "it computes a code and
// never keeps the IP address".
const codeItself = lang => (text, verb, code) => (verb.from < code.from
  ? !has(between(text, verb, code), COMPUTES[lang])
  : !find(text, IP[lang]).some(ip => ip.from > code.from && ip.from < verb.to + 20 && !asOrigin(text, ip, lang)));

// Each sentence, and each one with the next: "We compute a code. It changes every day."
const pairs = sentences => sentences.flatMap((s, i) => [s, `${s} ${sentences[i + 1] || ''}`]);
const near = (text, a, b) => new RegExp(`${L}(?:${a})[^.;]{0,40}?${L}(?:${b})|${L}(?:${b})[^.;]{0,40}?${L}(?:${a})`, 'iu').test(text);

// part: the sentences of the part about Umami. all: those of the whole policy.
const CLAIMS = {
  'the visits are deleted after 25 months': (part, all, lang) => {
    const about = part.filter(s => has(s, MONTHS[lang]));
    const contradicts = about.filter(s => {
      const deletes = new RegExp(`${L}(?:${DELETE[lang]})`, 'iu').exec(s);
      return deletes && denied(s, deletes.index, lang);
    });
    return { contradicts, says: about.some(s => has(s, DELETE[lang]) || find(s, KEEP[lang]).length > 0) };
  },
  'the IP address is not kept': (part, all, lang) => ({
    says: part.some(s => kept(s, IP, lang, ipItself(lang)).includes('no')),
    contradicts: all.filter(s => kept(s, IP, lang, ipItself(lang)).includes('yes')),
  }),
  'a visitor with "Do Not Track" is not counted': (part, all, lang) => {
    const about = part.filter(s => /Do Not Track/i.test(s));
    const not = new RegExp(`${L}(?:${NOT[lang]})${E}(?:\\s+[^\\s,;:]+){0,3}?\\s+(?:${COUNT[lang]})`, 'iu');
    return { contradicts: about.filter(s => has(s, COUNT[lang]) && !not.test(s)), says: about.some(s => not.test(s)) };
  },
  'a code computed from the IP address and the browser data is kept': (part, all, lang) => ({
    says: part.some(s => kept(s, CODE, lang, codeItself(lang)).includes('yes'))
      && pairs(part).some(s => [CODE, IP, BROWSER, COMPUTE].every(words => has(s, words[lang]))),
    contradicts: part.filter(s => kept(s, CODE, lang, codeItself(lang)).includes('no')),
  }),
  'the code changes every day and is different in each web': (part, all, lang) => {
    const about = pairs(part).filter(s => has(s, CODE[lang]));
    const not = new RegExp(`${L}(?:${NOT[lang]})${E}(?:\\s+(?:és|es|is|does))?\\s+(?:${CHANGE[lang]}|${DIFFERENT[lang]})`, 'iu');
    return {
      says: about.some(s => near(s, CHANGE[lang], DAILY[lang])) && about.some(s => near(s, DIFFERENT[lang], EACH_WEB[lang])),
      contradicts: part.filter(s => has(s, CODE[lang]) && not.test(s)),
    };
  },
  'the date and the time are kept': (part, all, lang) => ({
    says: part.some(s => kept(s, WHEN, lang).includes('yes')),
    contradicts: part.filter(s => kept(s, WHEN, lang).includes('no')),
  }),
  'it does not claim that only aggregate data is stored': (part, all, lang) => ({
    says: part.length > 0,
    contradicts: all.filter(s => near(s, ONLY[lang], AGGREGATE[lang]) || kept(s, AGGREGATE, lang).includes('yes')),
  }),
};

module.exports = { CLAIMS };
