// Visit counts (fikua-website#26): Umami on our own server, at stats.fikua.com.
// The service is projects/fikua-analytics in fikua-platform-iac. It keeps no IP
// and the script writes nothing in the browser. A web may only be measured if
// the privacy policy (content/<lang>.json, privacy) names it.
//
// The ids are public by design: they end up in the HTML.
const HOST = 'https://stats.fikua.com';
const WEBS = {
  'fikua.com': '4eab82ed-7c01-4873-88b7-4e4befb18f8c',
  'trust.fikua.com': 'e830f654-9213-4e99-a941-173156c80567',
};

// async: a slow or stopped server never holds the page or its other scripts.
// crossorigin: the request carries and accepts no cookie.
// data-domains: a local copy or a preview is not counted.
// data-exclude-search and -hash: no query string or fragment, which can carry the
// id of an advert.
function measureTag(web) {
  return `<script async src="${HOST}/script.js" crossorigin="anonymous" data-website-id="${WEBS[web]}" data-domains="${web}" data-do-not-track="true" data-exclude-search="true" data-exclude-hash="true"></script>`;
}

// The attributes of a link to write to us. The script counts the click; without
// the script it is an ordinary mailto link.
const MAIL_LINK = 'href="mailto:hola@fikua.com" data-umami-event="mail"';

// The same event on the mail links of a text that is not a template (legal texts).
function countMailLinks(html) {
  return html.replace(/href="mailto:hola@fikua\.com[^"]*"(?! data-umami-event)/g, '$& data-umami-event="mail"');
}

module.exports = { HOST, MAIL_LINK, countMailLinks, measureTag };
