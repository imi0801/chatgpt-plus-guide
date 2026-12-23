import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const code = await readFile(new URL('../src/main.js', import.meta.url), 'utf8');
const from = '/chatgpt-plus-guide/chatgpt-pro/';
const entries = [], ga = [], umami = [], timers = new Set(), observed = new Set();
const handlers = {};
let intersect, hit;
function link(entry, position, intent, to, product) {
  const a = new URL('https://okai66.com' + to + '?session=DO_NOT_SEND#DO_NOT_SEND');
  a.dataset = { entry, position, intent, to, campaign: 'chatgpt-pro' };
  if (product) Object.assign(a.dataset, { cta: entry, product });
  a.matches = () => Boolean(product);
  a.contains = node => node === a;
  a.getBoundingClientRect = () => ({ left: 0, right: 100, top: 20, bottom: 60, width: 100, height: 40 });
  entries.push(a);
  return a;
}
const price = link('article_mid', 'article_mid', 'price', '/plus-price', 'pro');
const recharge = link('hero_recharge', 'home_hero', 'open', '/', 'recharge');
const ref = link('footer_reference', 'footer', 'reference', '/guide');
const context = {
  document: {
    body: { dataset: { repo: '03', from, page: 'chatgpt-pro', article: 'chatgpt-pro' } },
    visibilityState: 'visible', elementFromPoint: () => hit,
    referrer: 'https://example.org/DO_NOT_SEND?session=DO_NOT_SEND',
    querySelectorAll: sel => sel === 'a[data-entry]' ? entries : [],
    querySelector: () => null,
    addEventListener: (event, handler) => {
      assert.ok(!handlers[event], 'a single handler per event');
      handlers[event] = handler;
    }
  },
  window: {
    gtag: (...args) => ga.push(args),
    umami: { track: (name, data) => umami.push({ name, data }) },
    addEventListener() {}
  },
  IntersectionObserver: class {
    constructor(callback) { intersect = callback; }
    observe(a) { observed.add(a); }
    unobserve(a) { observed.delete(a); }
  },
  location: new URL('https://imi0801.github.io' + from + '?msclkid=DO_NOT_SEND&email=DO_NOT_SEND'),
  URL, URLSearchParams, innerWidth: 375, innerHeight: 800, addEventListener() {},
  setTimeout: fn => { timers.add(fn); return fn; }, clearTimeout: fn => timers.delete(fn),
  getComputedStyle: () => ({ visibility: 'visible', opacity: '1' })
};
vm.runInNewContext(code, context);
const click = (a, type = 'click', button = 0) => handlers[type]({ type, button, target: { closest: () => a } });
const enter = (a, ratio) => intersect([{ target: a, isIntersecting: ratio > 0, intersectionRatio: ratio }]);
const flush = () => [...timers].forEach(fn => fn());
assert.deepEqual([...observed], [price, recharge]);
hit = price;
enter(price, 0.49);
assert.equal(timers.size, 0);
enter(price, 0.8);
enter(price, 0);
flush();
assert.equal(umami.length, 0, 'fleeting intersection does not qualify');
context.document.visibilityState = 'hidden';
enter(price, 1);
flush();
assert.equal(umami.length, 0);
context.document.visibilityState = 'visible';
handlers.visibilitychange();
flush();
enter(price, 1);
flush();
assert.equal(umami.length, 1);
assert.equal(umami[0].name, 'okai66_impression');
assert.ok(!observed.has(price));
click(price);
click(price, 'click', 1);
click(price, 'auxclick', 1);
click(price, 'auxclick', 2);
click(null);
assert.deepEqual(umami.slice(1).map(x => x.data.ctr), ['first', 'repeat']);
assert.deepEqual(umami.slice(1).map(x => x.data.activation), ['primary', 'middle']);
assert.equal(ga.length, 2);
assert.equal(ga[0][1], 'outbound_click');
assert.equal(ga[0][2].article_id, 'chatgpt-pro');
assert.equal(ga[0][2].product, 'pro');
assert.equal(ga[0][2].link_url, 'https://okai66.com/plus-price');
hit = recharge;
click(recharge);
assert.equal(umami.at(-2).name, 'okai66_impression', 'visible fast click');
assert.equal(umami.at(-1).data.cta, 'hero_recharge');
assert.equal(ga[2][2].link_url, 'https://okai66.com/');
assert.equal(ga[2][2].cta_position, 'hero_recharge');
click(ref);
assert.equal(umami.at(-1).data.ctr, 'na');
assert.equal(umami.at(-1).data.intent, 'reference');
ref.href = 'https://okai66.com.example.org/guide';
click(ref);
ref.href = 'https://okai66.com/order/DO_NOT_SEND';
click(ref);
assert.equal(ga.length, 3, 'no citations in GA4 product series');
assert.equal(umami.length, 6, 'unexpected paths and hosts ignored');
const clean = context.window.cleanGuideEvent('event', { url: 'DO_NOT_SEND', referrer: 'DO_NOT_SEND' });
assert.equal(clean.url, 'https://imi0801.github.io' + from + '?msclkid=present');
assert.equal(clean.referrer, 'https://example.org/');
assert.ok(!JSON.stringify({ ga, umami, clean }).includes('DO_NOT_SEND'));
context.window.umami = undefined;
assert.doesNotThrow(() => click(price));
assert.equal(ga.length, 4, 'GA4 does not depend on Umami');
context.window.gtag = undefined;
context.window.umami = { track() { throw Error('blocked'); } };
assert.doesNotThrow(() => click(price));
console.log('PASS: event coverage, eligibility, deduplication, GA4 compatibility, blocked analytics, redaction.');
