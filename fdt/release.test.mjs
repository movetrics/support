// Tests of the tool for the FDT updates: npm test. Keys and packages are invented in every run and forgotten afterwards; no FDT would take them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, generateKeyPairSync, randomBytes, sign } from 'node:crypto';
import { createServer } from 'node:http';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Stop, openList, packList, readPackage, sha256, tool } from './release.mjs';

const CODE = { fdt: 0x37303446, pads: 0x31333047, bridge: 0x33535345 };
const packed = (v) => v.split('.').reduce((a, b) => a * 256 + Number(b), 0);
const pair = () => { const { publicKey, privateKey } = generateKeyPairSync('ed25519'); return { privateKey, hex: Buffer.from(publicKey.export({ format: 'jwk' }).x, 'base64url').toString('hex') }; };
const release = pair();
const foreign = pair();
const PASS = randomBytes(12).toString('hex');

const BENCH = '9131023d8aebc3c7b39caa2d7458084a759018954b8bc20c6752d8494e550a90';
const DEV = '147878011718bd2fe64f88dfe709a2450374a98b3c11a6942986fd918107966f';

/** A package like the real ones around an image of noise. [knows]: the public keys that lie in the software. */
export function make(part, version, { key = release, number = 2, least = version, size = 3000, knows = part === 'pads' ? [] : part === 'fdt' ? [release.hex] : [release.hex, BENCH] } = {}) {
  const image = randomBytes(size);
  knows.forEach((k, i) => Buffer.from(k, 'hex').copy(image, 1001 + i * 32));
  const m = Buffer.alloc(72);
  [0x4d46544d, CODE[part], packed(version), packed(least), size].forEach((v, i) => m.writeUInt32LE(v, i * 4));
  createHash('sha512').update(image).digest().copy(m, 20, 0, 32);
  m.write(version, 52, 'latin1');
  m.writeUInt32LE(number, 68);
  const head = Buffer.alloc(16);
  head.write('MTPK'); [1, 72, 64].forEach((v, i) => head.writeUInt32LE(v, 4 + i * 4));
  return Buffer.concat([head, m, sign(null, m, key.privateKey), image]);
}

const FROM = { fdt: [['1.2.8.26', '1.2.8.98']], pads: [['2.9.1.0', '2.9.2.0'], ['2.9.3.0', '2.9.6.0'], ['2.9.8.0', '2.9.8.98']], bridge: [['1.4.1.0', '1.4.9.8']] };
const VERSIONS = { fdt: '1.2.8.99', pads: '2.9.8.99', bridge: '1.4.9.9' };

/** An empty repository folder of its own, a server that plays the live site, and somebody who answers the questions. */
async function place(t) {
  const root = mkdtempSync(join(tmpdir(), 'fdt-'));
  mkdirSync(join(root, 'repo', 'fdt'), { recursive: true });
  const site = join(root, 'repo', 'public', 'fdt', '1');
  const online = join(root, 'online');
  let broken = 0;
  const server = createServer((q, a) => { const f = join(online, q.url); if (broken) a.writeHead(broken).end(); else if (existsSync(f)) a.end(readFileSync(f)); else a.writeHead(404).end(); });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  t.after(() => { server.closeAllConnections(); server.close(); rmSync(root, { recursive: true, force: true }); });
  const answers = [];
  const said = [];
  const keyFile = join(root, 'keys', 'list.pem');
  const it = tool({ root: join(root, 'repo'), keyFile, releaseKey: release.hex, live: `http://127.0.0.1:${server.address().port}`, say: (s) => said.push(s), ask: async () => answers.shift() ?? assert.fail('asked too often') });
  /** Prepares release [id]; [change] bends release.json or the packages. */
  const add = (id, { parts = ['fdt', 'pads', 'bridge'], versions = VERSIONS, change = () => {}, packages = {}, names = {} } = {}) => {
    const folder = mkdtempSync(join(root, 'in-'));
    const about = { id, app: 1, minutes: 3, text: { en: 'Bluetooth becomes steadier.', de: 'Bluetooth wird stabiler.' }, from: Object.fromEntries(parts.map((p) => [p, structuredClone(FROM[p])])) };
    change(about);
    for (const p of parts) writeFileSync(join(folder, `${names[p] ?? p}.mtfw`), packages[p] ?? make(p, versions[p]));
    writeFileSync(join(folder, 'release.json'), JSON.stringify(about));
    return it.add(folder);
  };
  const o = { root, site, keyFile, it, answers, said, add,
    list: (channel) => openList(readFileSync(join(site, `${channel}.txt`)), readFileSync(join(root, 'repo', 'fdt', 'list-key.pub.pem'), 'utf8'), channel),
    files: () => (existsSync(join(site, 'files')) ? readdirSync(join(site, 'files')).sort() : []),
    sign: async () => { answers.push(PASS); await it.sign(); },
    publish: () => { rmSync(online, { recursive: true, force: true }); cpSync(site, online, { recursive: true }); },
    breakLive: (code) => { broken = code; } };
  answers.push(PASS, PASS);
  await it.key();
  return o;
}
const refuses = (what, why) => (what instanceof Function && what.constructor.name !== 'AsyncFunction' ? assert.throws(what, (e) => e instanceof Stop && why.test(e.message)) : assert.rejects(what, (e) => e instanceof Stop && why.test(e.message)));
const older = { fdt: '1.2.8.98', pads: '2.9.8.98', bridge: '1.4.9.8' };
const lower = (about) => { about.from.fdt = [['1.2.8.26', '1.2.8.97']]; about.from.pads = [['2.9.8.0', '2.9.8.97']]; about.from.bridge = [['1.4.1.0', '1.4.9.7']]; };

test('the way of a release: own FDTs, customers, withdrawn', async (t) => {
  const p = await place(t);
  await p.it.check('live');
  p.add('2027-01');
  assert.deepEqual(p.files(), [], 'nothing lies in the public folder before it is signed');
  await p.sign(); await p.it.check('live');
  assert.equal(p.list('own').number, 1); assert.equal(p.files().length, 3); assert.ok(!existsSync(join(p.site, 'customers.txt')));
  assert.equal(p.it.describe(), 'Nothing is prepared.');

  p.it.promote('2027-01'); await p.sign();
  await refuses(async () => p.it.check('live'), /was never live for our own FDTs/);
  // Now the way it is meant: the own list was live first.
  cpSync(p.site, join(p.root, 'both'), { recursive: true }); rmSync(join(p.site, 'customers.txt')); p.publish();
  cpSync(join(p.root, 'both'), p.site, { recursive: true }); await p.it.check('live');
  assert.deepEqual(p.list('customers').releases, p.list('own').releases); assert.equal(p.list('own').number, 1, 'the own list was not touched');
  p.publish();

  p.it.withdraw('2027-01'); await p.sign(); await p.it.check('live');
  for (const c of ['own', 'customers']) { assert.equal(p.list(c).number, 2); assert.deepEqual(p.list(c).releases, []); }
  assert.deepEqual(p.files(), []);
});

test('a newer release takes the place of the older one, and customers keep theirs until it is promoted', async (t) => {
  const p = await place(t);
  p.add('a', { versions: older, change: lower }); await p.sign(); p.it.promote('a'); await p.sign();
  p.add('b'); await p.sign(); await p.it.check('offline');
  assert.deepEqual(p.list('own').releases.map((r) => r.id), ['b', 'a']); assert.deepEqual(p.list('customers').releases.map((r) => r.id), ['a']); assert.equal(p.files().length, 6);
  p.it.promote('b'); await p.sign(); await p.it.check('offline');
  assert.deepEqual(p.list('own').releases.map((r) => r.id), ['b']); assert.deepEqual(p.list('customers').releases.map((r) => r.id), ['b']); assert.equal(p.files().length, 3);
});

test('an older release stays for apps that are too old for the new one', async (t) => {
  const p = await place(t);
  p.add('a', { versions: older, change: lower }); await p.sign();
  p.add('b', { change: (r) => { r.app = 20; } }); await p.sign();
  assert.deepEqual(p.list('own').releases.map((r) => r.id), ['b', 'a']);
});

test('what was withdrawn is remembered: no id and no version twice, no way back', async (t) => {
  const p = await place(t);
  const good = p.add('good', { versions: older, change: lower, packages: { fdt: make('fdt', older.fdt), pads: make('pads', older.pads), bridge: make('bridge', older.bridge) } });
  const kept = Object.fromEntries(good.parts.map((is) => [is.part, readFileSync(join(p.root, 'repo', 'fdt', '.work', is.file))])); await p.sign();
  p.add('bad'); await p.sign(); p.it.withdraw('bad'); await p.sign(); await p.it.check('offline');
  assert.deepEqual(p.list('own').releases, [], 'the older one went when the newer one came');
  // An FDT that has the withdrawn one: its phone would never offer it the same id, and would take the same version for the one it has.
  const next = { fdt: '1.2.9.0', pads: '2.9.9.0', bridge: '1.5.0.0' };
  refuses(() => p.add('bad', { versions: next }), /or there was one\. Every release needs an id/);
  refuses(() => p.add('repaired'), /another package with the version 1\.2\.8\.99/);
  refuses(() => p.add('repaired', { versions: { ...next, bridge: '1.4.9.8' }, change: (r) => { r.from.bridge = [['1.4.1.0', '1.4.9.7']]; } }), /another package with the version 1\.4\.9\.8/);
  refuses(() => p.add('repaired', { versions: { ...next, fdt: '1.2.8.97' }, change: (r) => { r.from.fdt = [['1.2.8.26', '1.2.8.96']]; } }), /1\.2\.8\.97 is older than 1\.2\.8\.99, which was given out before/);
  p.add('repaired', { versions: next }); p.it.forget();
  p.add('good-again', { versions: older, change: lower, packages: kept }); await p.sign(); await p.it.check('offline');
  assert.deepEqual(JSON.parse(readFileSync(join(p.root, 'repo', 'fdt', 'history.json'))).map((r) => r.id), ['good', 'bad', 'good-again']);
  const file = join(p.root, 'repo', 'fdt', 'history.json'); writeFileSync(file, '[]\n'); await refuses(async () => p.it.check('offline'), /history\.json: release good-again is missing/);
});

test('withdrawing for customers only, and not for our own FDTs alone', async (t) => {
  const p = await place(t);
  p.add('a'); await p.sign(); p.it.promote('a'); await p.sign();
  refuses(() => p.it.withdraw('a', 'own'), /customers still have/);
  p.it.withdraw('a', 'customers'); await p.sign(); await p.it.check('offline');
  assert.equal(p.list('own').releases.length, 1); assert.equal(p.list('customers').releases.length, 0); assert.equal(p.files().length, 3);
  refuses(() => p.it.withdraw('a', 'customers'), /not in the list for customers/); refuses(() => p.it.withdraw('x'), /not in any list/); refuses(() => p.it.withdraw('a', 'all'), /say "customers" or "own"/);
});

test('add refuses packages that are not releases', async (t) => {
  const p = await place(t);
  const bad = (bytes, why) => refuses(() => p.add('x', { parts: ['fdt'], packages: { fdt: bytes } }), why);
  bad(make('fdt', '1.2.8.99', { key: foreign }), /does not fit the release key/);
  bad(make('fdt', '1.2.8.99', { number: 1 }), /key number 1/);
  bad(make('fdt', '1.2.8.99', { least: '1.2.8.0' }), /oldest allowed version is 1\.2\.8\.0/);
  const bent = make('fdt', '1.2.8.99'); bent[500] ^= 1; bad(bent, /damaged/);
  const other = make('fdt', '1.2.8.99'); other[27 - 2] ^= 1; bad(other, /signature|oldest/);
  bad(make('fdt', '1.2.8.99').subarray(0, 100), /not a Movetrics package/); bad(randomBytes(500), /not a Movetrics package/);
  bad(make('fdt', '1.2.8.99', { size: 8 * 1024 * 1024 }), /larger than 8 MB/);
  // A bench build takes software signed on the bench, for good; one that does not know our key can never take another release.
  bad(make('fdt', '1.2.8.99', { knows: [release.hex, BENCH] }), /bench build/); bad(make('fdt', '1.2.8.99', { knows: [release.hex, DEV] }), /bench build/);
  bad(make('fdt', '1.2.8.99', { knows: [] }), /could never take another release/); bad(make('bridge', '1.4.9.9', { knows: [BENCH] }), /could never take another release/);
  for (const name of ['Movetrics_Discovery_App_1.2.8.99_digital', 'Movetrics_Discovery_App_1.2.8.99_synthetic2000']) refuses(() => p.add('x', { parts: ['fdt'], names: { fdt: name } }), /this is the "(digital|synthetic)" build/);
  assert.equal(p.it.describe(), 'Nothing is prepared.');
  // The real key is built in: without the tests' own nothing invented passes.
  assert.throws(() => readPackage(make('fdt', '1.2.8.99')), /does not fit the release key/);
});

test('add refuses wrong versions to come from', async (t) => {
  const p = await place(t);
  const from = (part, ranges, why) => refuses(() => p.add('x', { change: (r) => { r.from[part] = ranges; } }), why);
  for (const v of ['2.9.2.1', '2.9.7.1', '2.9.7.3', '2.9.7.6', '2.8.1.0', '2.8.4.2', '2.8.7.0']) from('pads', [[v, v]], /another build/);
  from('pads', [['2.9.1.0', '2.9.8.0']], /another build/); from('pads', [['2.0.0.0', '2.9.0.0']], /another build/);
  from('bridge', [['1.4.0.9', '1.4.9.8']], /begins too early/); from('fdt', [['1.2.6.6', '1.2.8.98']], /begins too early/);
  from('fdt', [['1.2.8.26', '1.2.9.0']], /beyond the new version/); from('fdt', [['1.2.8.50', '1.2.8.40']], /backwards/);
  from('fdt', undefined, /"from" is missing/); from('fdt', [], /"from" is missing/);
  for (const r of [['1.2.8', '1.2.8.98'], ['1.2.8.026', '1.2.8.98'], ['1.2.8.26'], [1, 2], ['1.2.8.26', '1.2.8.256']]) from('fdt', [r], /must be pairs/);
  p.add('fine', { change: (r) => { r.from.pads = [['2.9.7.0', '2.9.7.0'], ['2.9.7.7', '2.9.8.98']]; } });
});

test('add refuses a release.json with a mistake', async (t) => {
  const p = await place(t);
  const bad = (change, why, more) => refuses(() => p.add('x', { change, ...more }), why);
  bad((r) => { r.id = 'two words'; }, /id of a release/); bad((r) => { r.app = '1'; }, /"app"/); bad((r) => { r.minutes = 0; }, /"minutes"/);
  bad((r) => { delete r.text.de; }, /"de"/); bad((r) => { r.text.en = 'a\nb'; }, /line break/); bad((r) => { r.text.en = 'a'.repeat(201); }, /200/);
  bad((r) => { r.from.pads = FROM.pads; }, /no such package/, { parts: ['fdt'] }); bad(() => {}, /one package for each part/, { parts: [] });
  refuses(() => p.it.add(join(p.root, 'nowhere')), /give the folder/);
  mkdirSync(join(p.root, 'repo', 'in')); refuses(() => p.it.add(join(p.root, 'repo', 'in')), /the repository is public/); refuses(() => p.it.add(join(p.root, 'repo')), /the repository is public/);
  p.add('a'); refuses(() => p.add('a'), /already a release a/);
  refuses(() => p.add('b', { versions: older, change: lower }), /An FDT never goes back/); refuses(() => p.add('b'), /already another package/);
  refuses(() => p.it.promote('a'), /not in the signed list for our own FDTs/);
});

test('the key: 12 characters, twice the same, never over an old one, never without its passphrase', async (t) => {
  const p = await place(t);
  assert.match(readFileSync(p.keyFile, 'utf8'), /BEGIN ENCRYPTED PRIVATE KEY/); assert.equal(statSync(p.keyFile).mode & 0o777, 0o600);
  assert.ok(!p.said.join().includes('PRIVATE'));
  const before = readFileSync(p.keyFile);
  p.answers.push(PASS); await p.it.key(); assert.deepEqual(readFileSync(p.keyFile), before);
  p.answers.push('wrong passphrase'); await refuses(async () => p.it.key(), /passphrase is wrong/);
  p.add('a'); p.answers.push('wrong passphrase'); await refuses(async () => p.it.sign(), /passphrase is wrong/); assert.deepEqual(p.files(), []);
  const repo = join(p.root, 'second'); mkdirSync(join(repo, 'fdt'), { recursive: true });
  const again = (answers, keyFile = join(p.root, 'second.pem')) => tool({ root: repo, keyFile, say: () => {}, ask: async () => answers.shift() }).key();
  await refuses(async () => again(['elevenchars']), /shorter than 12/); await refuses(async () => again([PASS, `${PASS}x`]), /not the same/);
  await refuses(async () => again([PASS, PASS], join(repo, 'fdt', 'key.pem')), /never lies in the repository/);
  assert.ok(!existsSync(join(p.root, 'second.pem')));
  // Another computer: the public half is there, the private one is not.
  cpSync(join(p.root, 'repo', 'fdt', 'list-key.pub.pem'), join(repo, 'fdt', 'list-key.pub.pem'));
  await refuses(async () => again([PASS, PASS]), /not on this computer/);
  // A foreign key does not sign.
  rmSync(join(repo, 'fdt', 'list-key.pub.pem')); await again([PASS, PASS]);
  cpSync(join(p.root, 'second.pem'), p.keyFile); p.answers.push(PASS); await refuses(async () => p.it.sign(), /not the one of the lists/); assert.deepEqual(p.files(), []);
});

test('check finds what is wrong in the folder', async (t) => {
  const p = await place(t);
  p.add('a'); await p.sign(); p.it.promote('a'); await p.sign(); await p.it.check('offline');
  const [first] = p.files(); const own = join(p.site, 'own.txt'); const customers = join(p.site, 'customers.txt'); const file = join(p.site, 'files', first);
  const wrong = async (path, bytes, why) => { const was = existsSync(path) ? readFileSync(path) : null; if (bytes) writeFileSync(path, bytes); else rmSync(path); await refuses(async () => p.it.check('offline'), why); if (was) writeFileSync(path, was); else rmSync(path); await p.it.check('offline'); };
  const { privateKey } = generateKeyPairSync('ec', { namedCurve: 'P-256' });
  await wrong(own, Buffer.from(readFileSync(own, 'latin1').replace('2.9.6.0', '2.9.7.6'), 'latin1'), /own\.txt: the signature/);
  await wrong(own, Buffer.from(readFileSync(own, 'latin1').replaceAll('\n', '\r\n'), 'latin1'), /own\.txt: the signature/);
  await wrong(own, packList(p.list('own'), privateKey), /own\.txt: the signature/);
  await wrong(own, readFileSync(customers), /not the list for our own FDTs/);
  await wrong(own, null, /not the same in the list for our own FDTs/);
  await wrong(file, null, /the package is missing/);
  await wrong(file, Buffer.concat([readFileSync(file), Buffer.from([0])]), /damaged/);
  await wrong(file, make('bridge', '1.4.9.9'), /not the one in the list/);
  await wrong(join(p.site, 'files', 'left-over.mtfw'), Buffer.from('x'), /no list names it/);
  await wrong(join(p.site, 'notes.txt'), Buffer.from('x'), /does not belong/);
  await wrong(join(p.root, 'repo', 'fdt', 'list-key.pub.pem'), null, /no key for the lists/);
});

test('check compares with what is live', async (t) => {
  const p = await place(t);
  p.add('a'); await p.sign(); const one = readFileSync(join(p.site, 'own.txt'));
  p.publish(); await p.it.check('live');
  p.answers.push(PASS); const files = join(p.root, 'files'); cpSync(join(p.site, 'files'), files, { recursive: true });
  p.it.withdraw('a'); await p.it.sign(); await p.it.check('live'); p.publish();
  writeFileSync(join(p.site, 'own.txt'), one); cpSync(files, join(p.site, 'files'), { recursive: true });
  await refuses(async () => p.it.check(), /number 1 is older than the live list \(2\)/); await p.it.check('offline');
  p.add('b', { versions: { fdt: '1.2.9.0', pads: '2.9.9.0', bridge: '1.5.0.0' } }); await p.sign();
  await refuses(async () => p.it.check('live'), /another list with the number 2 is live/);
  rmSync(join(p.site, 'own.txt')); rmSync(join(p.site, 'files'), { recursive: true }); await refuses(async () => p.it.check(), /is live but missing here/);
  p.breakLive(500); await refuses(async () => p.it.check('live'), /does not answer/); p.said.length = 0; await p.it.check(); assert.match(p.said[0], /NOT compared/);
});

test('a prepared package that was changed or is gone is not signed', async (t) => {
  const p = await place(t);
  const is = p.add('a').parts[0]; const kept = join(p.root, 'repo', 'fdt', '.work', is.file);
  writeFileSync(kept, 'x'); await refuses(async () => p.it.sign(), /was changed/); rmSync(kept); await refuses(async () => p.it.sign(), /missing/);
  p.it.forget(); await refuses(async () => p.it.sign(), /nothing is prepared/);
});

test('Release.command: the menu, and what it says before the passphrase', async (t) => {
  const p = await place(t);
  await refuses(async () => p.it.begin(), /nothing is prepared, and no release/);
  p.add('a'); p.answers.push(PASS); p.said.length = 0; await p.it.begin(); p.publish();
  assert.match(p.said[0], /For our own FDTs:\n {2}NEW\n {2}a: FDT 1\.2\.8\.99, plates 2\.9\.8\.99, Bluetooth part 1\.4\.9\.9\n.*FDT may replace 1\.2\.8\.26 to 1\.2\.8\.98/); assert.match(p.said[1], /3 new packages go along.*for good/);
  const message = () => readFileSync(join(p.root, 'repo', 'fdt', '.work', 'message.txt'), 'utf8');
  assert.match(message(), /^FDT updates: list 1 for our own FDTs\n\nMerging this puts it live[^]*"Revert" does not take it back/);
  for (const answer of ['', '3', 'x', '0']) { p.answers.push(answer); await refuses(async () => p.it.begin(), /nothing was changed|not in the list/); }
  p.answers.push('1', PASS); await p.it.begin(); p.publish(); assert.match(message(), /^FDT updates: list 1 for customers/);
  p.answers.push('1', PASS); await p.it.begin(); assert.match(message(), /No update is offered any more\.\n {2}TAKEN OUT a/); assert.equal(p.list('customers').releases.length, 0); assert.equal(p.list('own').releases.length, 0);
});

test('the name of a package holds its checksum', () => { const bytes = make('pads', '2.9.8.99'); assert.equal(readPackage(bytes, release.hex).file, `files/pads-2.9.8.99-${sha256(bytes).slice(0, 12)}.mtfw`); });
