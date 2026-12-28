// Tests for the support connector. They run on the built site: `npm run build && npm test`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { onRequest, contact } from '../functions/mcp.js';
import { CONTACT, SITE, INTENDED_USE } from './facts.mjs';

const files = { '/ai/articles.json': readFileSync('dist/ai/articles.json'), '/ai/search.json': readFileSync('dist/ai/search.json') };
const env = { ASSETS: { fetch: async (url) => new Response(files[new URL(url).pathname]) } };
const articles = JSON.parse(files['/ai/articles.json']).articles;

let caller = 0;
const send = (body, headers = {}, init = {}) =>
  onRequest({
    env,
    request: new Request(`${SITE}/mcp`, {
      method: 'POST',
      headers: { 'CF-Connecting-IP': `test-${caller++}`, 'Content-Type': 'application/json', ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
      ...init,
    }),
  });
const rpc = async (method, params, headers) => {
  const res = await send({ jsonrpc: '2.0', id: 1, method, params }, headers);
  return { status: res.status, ...(await res.json()) };
};
const call = async (name, args) => (await rpc('tools/call', { name, arguments: args })).result;
const V = '2026-07-28';
const modern = (method, params = {}, headers = {}) =>
  rpc(
    method,
    { ...params, _meta: { 'io.modelcontextprotocol/protocolVersion': V, 'io.modelcontextprotocol/clientCapabilities': {} } },
    { 'Mcp-Protocol-Version': V, 'Mcp-Method': method, ...(params.name ? { 'Mcp-Name': params.name } : {}), ...headers },
  );

test('customers find the right article', async () => {
  const { questions } = JSON.parse(readFileSync('connector/questions.json', 'utf8'));
  const ids = new Set(articles.map((a) => a.id));
  let first = 0;
  const missed = [];
  for (const { q, want } of questions) {
    for (const w of want) assert.ok(ids.has(w), `questions.json names a missing article: ${w}`);
    const { results } = (await call('search', { query: q })).structuredContent;
    const at = results.findIndex((r) => want.includes(r.id.replace(/^(de|es)\//, '')));
    if (at === 0) first++;
    if (at < 0 || at > 2) missed.push(`${q} (place ${at + 1 || 'none'})`);
  }
  console.log(`search: right article first for ${first} of ${questions.length}, in the first three for ${questions.length - missed.length}`);
  if (missed.length) console.log(`  not in the first three: ${missed.join('; ')}`);
  assert.ok(first / questions.length >= 0.9, 'fewer than 90 % of the questions find the right article first');
  assert.ok(missed.length / questions.length <= 0.03, 'more than 3 % of the questions miss the first three');
});

test('answers come in the language of the question', async () => {
  const lang = async (args) => (await call('search', args)).structuredContent.results[0].language;
  assert.equal(await lang({ query: 'Wie lange hält der Akku?' }), 'de');
  assert.equal(await lang({ query: 'Akku' }), 'de');
  assert.equal(await lang({ query: 'battery' }), 'en');
  assert.equal(await lang({ query: 'Bluetooth' }), 'en');
  assert.equal(await lang({ query: 'battery', language: 'de' }), 'de');
  assert.equal(await lang({ query: 'battery', language: 'de-DE' }), 'de');
  assert.equal(await lang({ query: '¿Cuánto dura la batería?' }), 'es');
  assert.equal(await lang({ query: 'plataforma no detectada' }), 'es');
  assert.equal(await lang({ query: 'battery', language: 'es-ES' }), 'es');
  assert.equal(await lang({ query: 'quanto dura la batteria', language: 'it' }), 'en');
});

test('search results already carry the first steps and the contact details', async () => {
  const top = async (query) => (await call('search', { query })).structuredContent.results[0].text;
  for (const q of ['How do I reach a person?', 'phone number', 'Wie erreiche ich einen Menschen?']) {
    const text = await top(q);
    assert.ok(text.includes(CONTACT.email) && text.includes(CONTACT.phone), q);
  }
  assert.match(await top('My iPad does not find the FDT'), /1\. /);
});

test('search links open on the matching heading', async () => {
  for (const query of ['pair a second tablet', 'which version do I have', 'Transport der Platten']) {
    for (const r of (await call('search', { query })).structuredContent.results) {
      const [page, anchor] = r.url.slice(SITE.length).split('#');
      const html = readFileSync(`dist${page}index.html`, 'utf8');
      if (anchor) assert.ok(html.includes(`id="${anchor}"`), r.url);
    }
  }
});

test('every article has its keywords, a real page, and can be fetched', async () => {
  const keywords = JSON.parse(readFileSync('connector/keywords.json', 'utf8'));
  for (const a of articles) {
    if (a.lang === 'en' && a.id !== 'index') assert.ok(keywords[a.id], `add words customers use for ${a.id} to connector/keywords.json`);
    assert.ok(existsSync(`dist${new URL(a.url).pathname}index.html`), a.url);
    const doc = (await call('fetch', { id: a.url })).structuredContent;
    assert.equal(doc.id, a.id);
    assert.equal(doc.text.includes(a.text), true);
  }
});

test('fetch takes the forms people and assistants use', async () => {
  const id = async (x) => (await call('fetch', { id: x })).structuredContent?.id;
  assert.equal(await id('hardware/bluetooth'), 'hardware/bluetooth');
  assert.equal(await id(`${SITE}/hardware/bluetooth/#several-phones-or-tablets`), 'hardware/bluetooth');
  assert.equal(await id('support.movetrics.com/de/hardware/bluetooth/?x=1'), 'de/hardware/bluetooth');
  assert.equal(await id('/hardware/bluetooth.md'), 'hardware/bluetooth');
  assert.equal(await id('contact'), 'contact/index');
  assert.equal(await id(`${SITE}/de/contact/`), 'de/contact/index');
  assert.equal(await id(SITE), 'index');
  assert.equal(await id(`${SITE}/de/`), 'de/index');
  assert.equal(await id(`${SITE}/es/hardware/bluetooth/`), 'es/hardware/bluetooth');
  assert.equal(await id(`${SITE}/es/`), 'es/index');
  assert.equal(await id('prepare-a-useful-support-request'), 'contact/prepare-a-support-request'); // old WordPress address
  const near = await call('fetch', { id: 'hardware/bluetoth' });
  assert.ok(near.isError && near.content[0].text.includes('hardware/bluetooth'));
  for (const foreign of ['https://movetrics.com/terms/', 'https://example.com/hardware/bluetooth/', '//example.com/hardware/bluetooth']) {
    const r = await call('fetch', { id: foreign });
    assert.ok(r.isError && r.content[0].text.includes('only reads articles'), foreign);
  }
});

test('bad input gets a helpful answer, never a crash', async () => {
  for (const [name, args] of [['search', undefined], ['search', { query: '' }], ['search', { query: { a: 1 } }], ['fetch', {}], ['fetch', { id: 5 }], ['fetch', { id: 'http://[' }]]) {
    assert.equal((await call(name, args)).isError, true, `${name} ${JSON.stringify(args)}`);
  }
  const none = (await call('search', { query: 'qqqqxyz' })).structuredContent;
  assert.deepEqual(none.results, []);
  assert.ok(none.note);
  for (const q of ['constructor', '__proto__ toString', '<script>', '🦶', 'the']) assert.ok((await call('search', { query: q })).structuredContent, q);
  assert.ok((await call('fetch', { id: '__proto__' })).isError);
  assert.equal((await rpc('tools/call', { name: 'nope' })).error.code, -32602);
  for (const [body, status] of [['5', 400], ['null', 400], ['{}', 400], ['[]', 400], ['{', 400], ['x'.repeat(70000), 413]]) assert.equal((await send(body)).status, status, body.slice(0, 5));
  const started = performance.now();
  await call('search', { query: Array.from({ length: 5000 }, (_, i) => `word${i}`).join(' ') });
  assert.ok(performance.now() - started < 200, 'a very long query must not cost more than a short one');
});

test('handshake protocol versions', async () => {
  for (const v of ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']) {
    assert.equal((await rpc('initialize', { protocolVersion: v })).result.protocolVersion, v);
  }
  const init = (await rpc('initialize', { protocolVersion: V })).result;
  assert.equal(init.protocolVersion, '2025-11-25');
  assert.ok(init.instructions.length <= 2000, `instructions are ${init.instructions.length} characters; some clients cut them at 2,000`);
  assert.equal((await send({ jsonrpc: '2.0', method: 'notifications/initialized' })).status, 202);
  assert.equal((await rpc('tools/list', {}, { 'Mcp-Protocol-Version': '1900-01-01' })).status, 400);
  assert.equal((await rpc('tools/list')).result.resultType, undefined);
  assert.deepEqual((await rpc('ping')).result, {});
});

test('stateless protocol version 2026-07-28', async () => {
  const found = await modern('server/discover');
  assert.ok(found.result.supportedVersions.includes(V));
  assert.ok(found.result.instructions);
  const list = (await modern('tools/list')).result;
  assert.equal(list.resultType, 'complete');
  assert.equal(list.cacheScope, 'public');
  assert.ok(list.ttlMs > 0);
  const hit = await modern('tools/call', { name: 'search', arguments: { query: 'battery' } }, { 'Mcp-Name': '=?base64?c2VhcmNo?=' });
  assert.equal(hit.result.structuredContent.results[0].id, 'hardware/battery-and-charging');
  assert.equal((await modern('tools/list', {}, { 'Mcp-Method': 'other' })).error.code, -32020);
  assert.equal((await modern('tools/call', { name: 'search' }, { 'Mcp-Name': 'fetch' })).error.code, -32020);
  const gone = await modern('ping');
  assert.deepEqual([gone.status, gone.error.code], [404, -32601]);
  const bare = await rpc('tools/list', {}, { 'Mcp-Protocol-Version': V, 'Mcp-Method': 'tools/list' });
  assert.deepEqual([bare.status, bare.error.code], [400, -32602]);
  const future = await rpc('tools/list', { _meta: { 'io.modelcontextprotocol/protocolVersion': '2099-01-01' } });
  assert.deepEqual([future.status, future.error.code], [400, -32022]);
});

test('tools are described the way Claude and ChatGPT expect', async () => {
  const { tools } = (await rpc('tools/list')).result;
  assert.deepEqual(tools.map((t) => t.name), ['troubleshoot', 'search', 'fetch', 'list_articles', 'get_support_contact']);
  for (const t of tools) {
    assert.ok(t.title && t.outputSchema && t.annotations.readOnlyHint === true && t.annotations.destructiveHint === false);
  }
  for (const [name, args] of [['troubleshoot', { problem: 'one plate reads too low' }], ['search', { query: 'bluetooth does not connect' }], ['search', { query: 'tare' }], ['fetch', { id: 'start/faq' }], ['list_articles', {}], ['get_support_contact', {}]]) {
    const r = await call(name, args);
    assert.deepEqual(JSON.parse(r.content[0].text), r.structuredContent);
    assert.ok(r.content[0].text.length < 40000, `${name} answers with ${r.content[0].text.length} characters`);
    const schema = tools.find((t) => t.name === name).outputSchema;
    for (const key of schema.required) assert.ok(key in r.structuredContent, `${name}: ${key}`);
    for (const key of Object.keys(r.structuredContent)) assert.ok(key in schema.properties, `${name}: ${key} is not in its schema`);
  }
});

test('a fault comes with the engineer\'s method, the system page and the closest articles', async () => {
  const get = async (args) => (await call('troubleshoot', args)).structuredContent;
  const en = await get({ problem: 'one plate shows 6 kg with nobody on it' });
  assert.equal(en.articles[0].id, 'troubleshooting/empty-plates-show-force');
  assert.equal(en.how_it_works, articles.find((a) => a.id === 'troubleshooting/how-the-system-works').text);
  assert.ok(!en.articles.some((a) => a.id.endsWith('how-the-system-works')), 'the page is not listed twice');
  const de = await get({ problem: 'Eine Platte zeigt 6 kg an, obwohl niemand darauf steht' });
  assert.equal(de.articles[0].id, 'de/troubleshooting/empty-plates-show-force');
  const es = await get({ problem: 'Una plataforma marca 6 kg sin nadie encima' });
  assert.equal(es.articles[0].id, 'es/troubleshooting/empty-plates-show-force');
  assert.equal(es.how_it_works_url, `${SITE}/es/troubleshooting/how-the-system-works/`);
  assert.equal(de.how_it_works_url, `${SITE}/de/troubleshooting/how-the-system-works/`);
  for (const args of [undefined, {}, { problem: 5 }, { problem: 'qqqqxyz' }]) {
    const r = await get(args);
    assert.deepEqual(r.articles, []);
    assert.ok(r.method && r.how_it_works, 'the method is worth having without a match');
  }
  // What must never be suggested stays in the text the assistant gets.
  for (const never of ['Opening a plate', '**Calibrate** in Studio', 'firmware', 'Uninstalling the app', 'plate cables while the FDT is on', 'registry', 'Any judgement about the person']) assert.ok(en.method.includes(never), never);
  // Someone who searched for a fault is pointed on; someone with a how-to question is not.
  assert.match((await call('search', { query: 'plates show 5 kg with nobody on them' })).structuredContent.note, /troubleshoot/);
  assert.equal((await call('search', { query: 'battery life' })).structuredContent.note, undefined);
});

test('contact facts match the contact article', () => {
  const page = articles.find((a) => a.id === 'contact/index').text;
  for (const fact of [CONTACT.email, CONTACT.phone, CONTACT.whatsapp, `${CONTACT.opens}:00 to ${CONTACT.closes}:00`, 'one working day', 'contact@movetrics.com']) assert.ok(page.includes(fact), fact);
  for (const l of contact(new Date()).languages) assert.ok(page.includes(l), l);
  assert.ok(articles.find((a) => a.id === 'start/safety').text.includes('not medical devices'));
  assert.ok(articles.find((a) => a.id === 'start/ask-ai').text.includes(INTENDED_USE));
  // German time, summer and winter.
  assert.deepEqual([contact(new Date('2026-12-21T06:59:00Z')).open_now, contact(new Date('2026-12-21T07:00:00Z')).open_now], [false, true]);
  assert.deepEqual([contact(new Date('2026-07-01T15:59:00Z')).open_now, contact(new Date('2026-07-01T16:00:00Z')).open_now], [true, false]);
});

test('a person who opens the address in a browser gets the how-to page', async () => {
  const open = (headers) => onRequest({ env, request: new Request(`${SITE}/mcp`, { headers }) });
  const en = await open({ Accept: 'text/html,*/*' });
  assert.deepEqual([en.status, en.headers.get('Location')], [302, '/start/ask-ai/']);
  assert.equal((await open({ Accept: 'text/html', 'Accept-Language': 'de-DE,de;q=0.9' })).headers.get('Location'), '/de/start/ask-ai/');
  assert.equal((await open({ Accept: 'text/html', 'Accept-Language': 'es-ES,es;q=0.9' })).headers.get('Location'), '/es/start/ask-ai/');
  assert.equal((await open({ Accept: 'text/event-stream' })).status, 405);
});
