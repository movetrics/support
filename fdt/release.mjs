// Updates for the FDT: makes, signs and checks the lists and packages in public/fdt/1/ that the Movetrics app reads.
// Node 22, nothing to install. What it is for and how a release is made: fdt/README.md.
//
//   node fdt/release.mjs key                             make the key of the lists, once
//   node fdt/release.mjs add <folder>                    prepare a new release for our own FDTs
//   node fdt/release.mjs promote <id>                    prepare: the same release for customers
//   node fdt/release.mjs withdraw <id> [customers|own]   prepare: take it out (of both lists without the last word)
//   node fdt/release.mjs show | forget                   what is prepared | drop it
//   node fdt/release.mjs sign                            ask for the passphrase and write the lists
//   node fdt/release.mjs check [--live | --offline]      --live: no answer from the live site is an error; --offline: don't ask it
//   node fdt/release.mjs begin                           what Release.command runs: all of it with questions
import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync, sign as signBytes, verify } from 'node:crypto';
import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Public half of the key that signs the packages (Ed25519, number 2). Every FDT carries it and checks each package with it. */
const RELEASE_KEY = '77e072154a881477f16eb26c7e67a0f49f951f02152d4a6446d32109918a4efd';
const RELEASE_KEY_NUMBER = 2;
/** Public halves of the bench's and the developer's key. An FDT whose software knows them takes software signed on the bench, and an update can't take that back. */
const BENCH_KEYS = ['9131023d8aebc3c7b39caa2d7458084a759018954b8bc20c6752d8494e550a90', '147878011718bd2fe64f88dfe709a2450374a98b3c11a6942986fd918107966f'];
const HEAD = 'MOVETRICS-FDT-LIST 1';
const CHANNELS = { own: 'our own FDTs', customers: 'customers' };
const PARTS = { fdt: { code: 0x37303446, name: 'FDT' }, pads: { code: 0x31333047, name: 'plates' }, bridge: { code: 0x33535345, name: 'Bluetooth part' } };
// The app's own limits: it refuses a longer list and a larger package.
const MAX_LIST = 64 * 1024;
const MAX_PACKAGE = 8 * 1024 * 1024;
const MAX_NUMBER = 2 ** 31 - 1;

/** Older software does not know the release key and refuses the package. */
const OLDEST_FROM = { fdt: '1.2.6.7', bridge: '1.4.1.0' };
/** Plate boards of another build. The FDT cannot tell them apart and would write the ordinary software onto them. */
const OTHER_PLATES = [['2.8.1.0', '2.8.7.255'], ['2.9.2.1', '2.9.2.1'], ['2.9.7.1', '2.9.7.6']];

/** Something is not right; the message says it in plain words. */
export class Stop extends Error {}
const stop = (why) => { throw new Stop(why); };

export const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** "1.2.8.53" as a number, or null. Only the one way of writing it: no leading zeros. */
function packed(version) {
  if (typeof version !== 'string' || !/^(0|[1-9]\d{0,2})(\.(0|[1-9]\d{0,2})){3}$/.test(version)) return null;
  const parts = version.split('.').map(Number);
  return parts.some((p) => p > 255) ? null : parts.reduce((all, p) => all * 256 + p, 0);
}
const dotted = (n) => [24, 16, 8, 0].map((shift) => (n >>> shift) & 255).join('.');

// ---- The list: first line = signature, the rest = JSON ----------------------------------------------------------------------------

/** The first words are signed too: no other text signed with this key can pass for a list. */
const signedPart = (json) => Buffer.concat([Buffer.from(`${HEAD}\n`), json]);

export function packList(list, privateKey) {
  const json = Buffer.from(`${JSON.stringify(list, null, 1)}\n`);
  return Buffer.concat([Buffer.from(`${HEAD} ${signBytes('sha256', signedPart(json), privateKey).toString('base64')}\n`), json]);
}

/** Opens a list as strictly as the app does. */
export function openList(bytes, publicPem, channel) {
  if (bytes.length > MAX_LIST) stop('the list is longer than 64 KB');
  const end = bytes.indexOf(10);
  const first = bytes.subarray(0, Math.max(end, 0)).toString('latin1');
  if (!first.startsWith(`${HEAD} `)) stop('this is not a list');
  const text = first.slice(HEAD.length + 1);
  const signature = Buffer.from(text, 'base64');
  const json = bytes.subarray(end + 1);
  // Node reads sloppy base64, the app does not.
  if (signature.toString('base64') !== text || !verify('sha256', signedPart(json), createPublicKey(publicPem), signature)) stop('the signature of the list is wrong');
  let list;
  try { list = JSON.parse(json); } catch { stop('the list is not readable'); }
  checkList(list, channel);
  return list;
}

const whole = (value, least, most) => Number.isInteger(value) && value >= least && value <= most;

function checkList(list, channel) {
  if (list?.channel !== channel) stop(`this is not the list for ${CHANNELS[channel]}`);
  if (!whole(list.number, 1, MAX_NUMBER)) stop('the number of the list is wrong');
  if (!Array.isArray(list.releases)) stop('the list has no releases');
  list.releases.forEach(checkRelease);
  if (new Set(list.releases.map((r) => r.id)).size !== list.releases.length) stop('two releases have the same id');
}

function checkRelease(release) {
  const { id, app, minutes, text, parts } = release ?? {};
  if (typeof id !== 'string' || !/^[A-Za-z0-9._-]{1,40}$/.test(id)) stop('the id of a release needs 1 to 40 letters, digits, dots, lines or underscores');
  const no = (why) => stop(`release ${id}: ${why}`);
  if (!whole(app, 0, MAX_NUMBER)) no('"app" must be the version number of the oldest app that can do it');
  if (!whole(minutes, 1, 60)) no('"minutes" must be 1 to 60');
  for (const language of ['en', 'de']) {
    const sentence = text?.[language];
    if (typeof sentence !== 'string' || !sentence.trim() || sentence.length > 200 || /[\u0000-\u001f\u007f-\u009f]/.test(sentence)) no(`the sentence in "${language}" is missing, longer than 200 characters or has a line break`);
  }
  if (!Array.isArray(parts) || !parts.length || new Set(parts.map((p) => p?.part)).size !== parts.length) no('it needs one package for each part, and none twice');
  for (const { part, version, file, bytes, sha256: sum, from } of parts) {
    if (!Object.hasOwn(PARTS, part)) no(`"${part}" is not a part`);
    const name = PARTS[part].name;
    const own = packed(version) ?? no(`the version of the ${name} is wrong`);
    if (!/^[0-9a-f]{64}$/.test(sum) || !whole(bytes, 1, MAX_PACKAGE) || file !== `files/${part}-${version}-${sum.slice(0, 12)}.mtfw`) no(`name, size or checksum of the ${name} package is wrong`);
    checkFrom(part, own, from, no);
  }
}

function checkFrom(part, own, from, no) {
  const name = PARTS[part].name;
  if (!Array.isArray(from) || !from.length) no(`"from" is missing for the ${name}: which versions may be replaced?`);
  for (const range of from) {
    const [oldest, newest] = Array.isArray(range) && range.length === 2 ? range.map(packed) : [null, null];
    if (oldest === null || newest === null) no(`"from" of the ${name} must be pairs like ["1.2.8.26", "1.2.8.52"]`);
    const words = `"from" of the ${name}, ${range.join(' to ')}`;
    if (oldest > newest || newest > own) no(`${words}, runs backwards or beyond the new version`);
    if (OLDEST_FROM[part] && oldest < packed(OLDEST_FROM[part])) no(`${words}, begins too early: software before ${OLDEST_FROM[part]} does not know the release key`);
    const other = part === 'pads' && OTHER_PLATES.find(([a, b]) => oldest <= packed(b) && newest >= packed(a));
    if (other) no(`${words}, contains ${other[0] === other[1] ? other[0] : other.join(' to ')}: these are plate boards of another build`);
  }
}

// ---- The packages -----------------------------------------------------------------------------------------------------------------

/** Reads a signed package and refuses everything that an FDT or the app would refuse. */
export function readPackage(bytes, releaseKey = RELEASE_KEY) {
  if (bytes.length > MAX_PACKAGE) stop('it is larger than 8 MB');
  if (bytes.length <= 152 || bytes.toString('latin1', 0, 4) !== 'MTPK' || bytes.readUInt32LE(4) !== 1 || bytes.readUInt32LE(8) !== 72 || bytes.readUInt32LE(12) !== 64 || bytes.readUInt32LE(16) !== 0x4d46544d) stop('it is not a Movetrics package');
  const part = Object.keys(PARTS).find((p) => PARTS[p].code === bytes.readUInt32LE(20)) ?? stop('it is for an unknown part');
  const image = bytes.subarray(152);
  if (bytes.readUInt32LE(32) !== image.length || !createHash('sha512').update(image).digest().subarray(0, 32).equals(bytes.subarray(36, 68))) stop('it is damaged');
  const number = bytes.readUInt32LE(84);
  if (number !== RELEASE_KEY_NUMBER) stop(`it is signed with key number ${number}, not with the release key (${RELEASE_KEY_NUMBER})`);
  const key = createPublicKey({ key: { kty: 'OKP', crv: 'Ed25519', x: Buffer.from(releaseKey, 'hex').toString('base64url') }, format: 'jwk' });
  if (!verify(null, bytes.subarray(16, 88), key, bytes.subarray(88, 152))) stop('its signature does not fit the release key');
  const version = dotted(bytes.readUInt32LE(24));
  if (bytes.readUInt32LE(28) !== bytes.readUInt32LE(24)) stop(`its oldest allowed version is ${dotted(bytes.readUInt32LE(28))}, not its own (${version})`);
  // The key lies in the software as it is. The plates check no signature, the FDT does that for them.
  const knows = (key) => image.includes(Buffer.from(key, 'hex'));
  if (part !== 'pads' && !knows(releaseKey)) stop('its software does not know the release key, so it could never take another release');
  // The Bluetooth part always knows the bench's key; that is known and decided in the firmware.
  if (part === 'fdt' && BENCH_KEYS.some(knows)) stop('it is a bench build: it would take software signed on the bench. Build it with "build.py --release"');
  const sum = sha256(bytes);
  return { part, version, file: `files/${part}-${version}-${sum.slice(0, 12)}.mtfw`, bytes: bytes.length, sha256: sum };
}

// ---- The tool ---------------------------------------------------------------------------------------------------------------------

const partsOf = (release) => release.parts.map((p) => `${PARTS[p.part].name} ${p.version}`).join(', ');
const reads = (release) => [`${release.id}: ${partsOf(release)}`,
  ...release.parts.map((p) => `    ${PARTS[p.part].name} may replace ${p.from.map(([a, b]) => (a === b ? a : `${a} to ${b}`)).join(' and ')}`),
  `    English: ${release.text.en}`, `    German:  ${release.text.de}`, `    About ${release.minutes} ${release.minutes === 1 ? 'minute' : 'minutes'}, for the app from version number ${release.app}`];

/** The tests give their own folder, keys, server and answers; everybody else gets the real ones. */
export function tool({ root = resolve(dirname(fileURLToPath(import.meta.url)), '..'), keyFile = join(homedir(), '.movetrics', 'keys', 'fdt-list-p256.pem'), releaseKey = RELEASE_KEY,
  live = 'https://support.movetrics.com/fdt/1', ask = askInTerminal, say = console.log, now = () => new Date() } = {}) {
  const site = join(root, 'public', 'fdt', '1');
  const publicFile = join(root, 'fdt', 'list-key.pub.pem');
  // Never in git: what is prepared here is not public yet.
  const work = join(root, 'fdt', '.work');
  const planFile = join(work, 'plan.json');
  // Every release that was ever signed, also when it was withdrawn since.
  const historyFile = join(root, 'fdt', 'history.json');

  const publicKey = () => (existsSync(publicFile) ? readFileSync(publicFile, 'utf8') : stop('there is no key for the lists yet (fdt/list-key.pub.pem)'));
  const listFile = (channel) => join(site, `${channel}.txt`);
  /** The signed list as it lies here, or null. */
  const here = (channel) => { if (!existsSync(listFile(channel))) return null; try { return openList(readFileSync(listFile(channel)), publicKey(), channel); } catch (e) { return stop(`${channel}.txt: ${e.message}`); } };
  const releasesHere = () => ({ own: here('own')?.releases ?? [], customers: here('customers')?.releases ?? [] });
  const history = () => (existsSync(historyFile) ? JSON.parse(readFileSync(historyFile, 'utf8')) : []);
  const remembered = ({ id, parts }) => ({ id, parts: parts.map(({ part, version, sha256: sum }) => ({ part, version, sha256: sum })) });
  const plan = () => (existsSync(planFile) ? JSON.parse(readFileSync(planFile, 'utf8')) : []);

  /** What the lists hold once everything prepared is done. Changes nothing. */
  function planned(steps = plan()) {
    const before = releasesHere();
    const after = { own: [...before.own], customers: [...before.customers] };
    for (const step of steps) {
      if (step.do === 'add') {
        checkRelease(step.release);
        const { id, parts } = step.release;
        const given = [...history(), ...after.own, ...after.customers];
        // A phone does not offer an id again that its FDT has had.
        if (given.some((r) => r.id === id)) stop(`there is already a release ${id}, or there was one. Every release needs an id of its own`);
        for (const part of parts) {
          const olds = given.flatMap((r) => r.parts).filter((p) => p.part === part.part);
          const name = PARTS[part.part].name;
          if (olds.some((old) => old.version === part.version && old.sha256 !== part.sha256)) stop(`there is already another package with the version ${part.version} for the ${name}, or there was one. An FDT that has it would never get this one`);
          // The very same package may come back: a good release after a bad one was withdrawn.
          const newest = olds.reduce((most, old) => (packed(old.version) > packed(most) ? old.version : most), '0.0.0.0');
          if (packed(newest) > packed(part.version) && !olds.some((old) => old.sha256 === part.sha256)) stop(`${name} ${part.version} is older than ${newest}, which was given out before. An FDT never goes back`);
        }
        after.own.unshift(step.release);
      } else if (step.do === 'promote') {
        // Not one that is only being added now: our own FDTs come first.
        const release = before.own.find((r) => r.id === step.id) ?? stop(`release ${step.id} is not in the signed list for our own FDTs`);
        if (after.customers.some((r) => r.id === step.id)) stop(`customers already have release ${step.id}`);
        if (!after.own.some((r) => r.id === step.id)) stop(`release ${step.id} is being withdrawn`);
        after.customers.unshift(release);
      } else if (step.do === 'withdraw') {
        const from = step.channel ? [step.channel] : Object.keys(CHANNELS);
        if (!from.some((c) => after[c].some((r) => r.id === step.id))) stop(`release ${step.id} is not in ${step.channel ? `the list for ${CHANNELS[step.channel]}` : 'any list'}`);
        for (const c of from) after[c] = after[c].filter((r) => r.id !== step.id);
        if (after.customers.some((r) => r.id === step.id)) stop(`customers still have release ${step.id}. Withdraw it there first, or from both`);
      } else stop('what is prepared is not readable. Run "forget" and prepare it again');
    }
    // The app takes the first release it is new enough for, so one behind it that asks for the same app or a newer one is never offered. Our own list keeps what customers have.
    const reachable = (list) => list.filter((r, i) => !list.slice(0, i).some((newer) => newer.app <= r.app));
    after.customers = reachable(after.customers);
    const seen = reachable(after.own);
    after.own = after.own.filter((r) => seen.includes(r) || after.customers.some((c) => c.id === r.id));
    return { before, after, changed: Object.keys(CHANNELS).filter((c) => !same(before[c], after[c])) };
  }

  function prepare(step) { const steps = [...plan(), step]; planned(steps); mkdirSync(work, { recursive: true }); writeFileSync(planFile, `${JSON.stringify(steps, null, 1)}\n`); }

  function add(folder) {
    // One "git add" too many, and it would be public.
    if (folder && existsSync(folder) && `${realpathSync(folder)}/`.startsWith(`${realpathSync(root)}/`)) stop('this folder lies in the repository, and the repository is public. Put the packages somewhere else');
    if (!folder || !existsSync(join(folder, 'release.json'))) stop('give the folder with the signed packages and release.json (fdt/README.md shows one)');
    let about;
    try { about = JSON.parse(readFileSync(join(folder, 'release.json'), 'utf8')); } catch (e) { stop(`release.json is not readable: ${e.message}`); }
    const packages = readdirSync(folder).filter((f) => f.endsWith('.mtfw')).map((name) => {
      const bytes = readFileSync(join(folder, name));
      // Nothing in the package tells it, only the name that build.py gives it.
      const other = /_(digital|synthetic)/.exec(name);
      if (other) stop(`${name}: this is the "${other[1]}" build. A release is the ordinary one, with the analogue outputs`);
      try { return { bytes, is: readPackage(bytes, releaseKey) }; } catch (e) { return stop(`${name}: ${e.message}`); }
    });
    const unused = Object.keys(about.from ?? {}).filter((part) => !packages.some((p) => p.is.part === part));
    if (unused.length) stop(`release.json names versions for "${unused.join('", "')}", but there is no such package in the folder`);
    const order = Object.keys(PARTS);
    packages.sort((a, b) => order.indexOf(a.is.part) - order.indexOf(b.is.part));
    const release = { id: about.id, app: about.app, minutes: about.minutes, text: { en: about.text?.en, de: about.text?.de }, parts: packages.map(({ is }) => ({ ...is, from: about.from?.[is.part] })) };
    prepare({ do: 'add', release });
    mkdirSync(join(work, 'files'), { recursive: true });
    for (const { bytes, is } of packages) writeFileSync(join(work, is.file), bytes);
    return release;
  }
  const promote = (id) => prepare({ do: 'promote', id });
  const withdraw = (id, channel) => { if (channel && !Object.hasOwn(CHANNELS, channel)) stop('say "customers" or "own", or nothing for both'); prepare({ do: 'withdraw', id, ...(channel && { channel }) }); };
  const forget = () => rmSync(work, { recursive: true, force: true });

  /** What will be signed, in plain words. */
  function describe({ before, after, changed } = planned()) {
    if (!changed.length) return 'Nothing is prepared.';
    const lines = [];
    for (const channel of changed) {
      lines.push(`For ${CHANNELS[channel]}:`);
      if (!after[channel].length) lines.push('  No update is offered any more.');
      for (const release of after[channel]) lines.push(...[before[channel].some((r) => r.id === release.id) ? '  stays' : '  NEW'].concat(reads(release).map((l) => `  ${l}`)));
      for (const gone of before[channel].filter((r) => !after[channel].some((a) => a.id === r.id))) lines.push(`  TAKEN OUT ${gone.id}: ${partsOf(gone)}`);
    }
    return lines.join('\n');
  }

  async function newPassphrase() {
    const first = await ask('New passphrase for the key of the lists (at least 12 characters): ', true);
    if ([...first].length < 12) stop('the passphrase is shorter than 12 characters. No key was made');
    if (first !== (await ask('The same passphrase again: ', true))) stop('the two are not the same. No key was made');
    return first;
  }
  async function privateKey() {
    if (!existsSync(keyFile)) stop(`the key of the lists is not on this computer (${keyFile})`);
    const passphrase = await ask('Passphrase of the key of the lists: ', true);
    try { return createPrivateKey({ key: readFileSync(keyFile), passphrase }); } catch { return stop('the passphrase is wrong. Nothing was signed'); }
  }
  const publicHalf = (key) => createPublicKey(key).export({ type: 'spki', format: 'pem' });

  /** Makes the key once. Later it only writes the public half again, where that is missing. */
  async function key() {
    let half;
    if (existsSync(keyFile)) half = publicHalf(await privateKey());
    else {
      // Every app out there knows the first key only.
      if (existsSync(publicFile)) stop(`the key of the lists exists already, but not on this computer (${keyFile}). Copy it here; a new one would shut out every app`);
      if (resolve(keyFile).startsWith(`${resolve(root)}/`)) stop('a private key never lies in the repository');
      const passphrase = await newPassphrase();
      const pair = generateKeyPairSync('ec', { namedCurve: 'P-256' });
      mkdirSync(dirname(keyFile), { recursive: true, mode: 0o700 });
      // "wx" never writes over a key that is there.
      writeFileSync(keyFile, pair.privateKey.export({ type: 'pkcs8', format: 'pem', cipher: 'aes-256-cbc', passphrase }), { flag: 'wx', mode: 0o600 });
      half = publicHalf(pair.privateKey);
      say(`\nThe key is made: ${keyFile}\nKeep two copies of this file in other places, and the passphrase apart from them.`);
    }
    if (existsSync(publicFile) && readFileSync(publicFile, 'utf8') !== half) stop('the key on this computer is not the one of the lists');
    writeFileSync(publicFile, half);
    say(`\nIts public half goes into the app. It is no secret:\n${half}`);
  }

  async function sign({ keep = false } = {}) {
    const all = planned();
    if (!all.changed.length) stop('nothing is prepared, so there is nothing to sign');
    say(`\nThis will be signed:\n\n${describe(all)}\n`);
    const files = [...new Set([...all.after.own, ...all.after.customers].flatMap((r) => r.parts.map((p) => p.file)))];
    const fresh = files.filter((f) => !existsSync(join(site, f)));
    for (const f of fresh) if (!existsSync(join(work, f)) || !f.includes(sha256(readFileSync(join(work, f))).slice(0, 12))) stop(`the package ${f} is missing or was changed. Run "forget" and prepare it again`);
    if (fresh.length) say(`${fresh.length === 1 ? 'One new package goes along. Once uploaded, everybody can read it' : `${fresh.length} new packages go along. Once uploaded, everybody can read them`}, for good.\n`);
    const secret = await privateKey();
    if (publicHalf(secret) !== publicKey()) stop('the key on this computer is not the one of the lists. Nothing was signed');
    // Before anything is written: every list has to be one the app takes.
    const lists = all.changed.map((channel) => {
      const bytes = packList({ channel, number: (here(channel)?.number ?? 0) + 1, made: now().toISOString(), releases: all.after[channel] }, secret);
      openList(bytes, publicKey(), channel);
      return [channel, bytes];
    });
    mkdirSync(join(site, 'files'), { recursive: true });
    for (const f of fresh) copyFileSync(join(work, f), join(site, f));
    for (const [channel, bytes] of lists) writeFileSync(listFile(channel), bytes);
    const old = history();
    const more = all.after.own.filter((r) => !old.some((o) => o.id === r.id)).map(remembered);
    if (more.length) writeFileSync(historyFile, `${JSON.stringify([...old, ...more], null, 1)}\n`);
    for (const f of readdirSync(join(site, 'files'))) if (!files.includes(`files/${f}`)) rmSync(join(site, 'files', f));
    if (!keep) forget();
    return all;
  }

  async function liveList(channel) {
    let answer, bytes;
    try { answer = await fetch(`${live}/${channel}.txt`, { signal: AbortSignal.timeout(20_000), redirect: 'error', cache: 'no-store' }); bytes = Buffer.from(await answer.arrayBuffer()); } catch (e) { throw Object.assign(new Error(e.message), { silent: true }); }
    if (answer.status === 404) return null;
    if (answer.status !== 200) throw Object.assign(new Error(`answer ${answer.status}`), { silent: true });
    return { bytes, list: openList(bytes, publicKey(), channel) };
  }

  /** Everything that is wrong with the folder. mode: "live", "offline" or "" (asks the live site, and only says so when it does not answer). */
  async function check(mode = '') {
    const wrong = [];
    const attempt = (what, name) => { try { return what(); } catch (e) { if (!(e instanceof Stop)) throw e; wrong.push(name ? `${name}: ${e.message}` : e.message); return null; } };
    const lists = { own: attempt(() => here('own')), customers: attempt(() => here('customers')) };
    const named = new Map();
    for (const list of Object.values(lists)) for (const release of list?.releases ?? []) for (const part of release.parts) named.set(part.file, part);
    for (const [file, { from, ...told }] of named) attempt(() => {
      if (!existsSync(join(site, file))) stop('the package is missing');
      if (!same(readPackage(readFileSync(join(site, file)), releaseKey), told)) stop('the package is not the one in the list');
    }, file);
    const known = new Set(['README.txt', 'files', ...Object.keys(CHANNELS).map((c) => `${c}.txt`)]);
    for (const name of existsSync(site) ? readdirSync(site) : []) if (!known.has(name)) wrong.push(`${name}: does not belong into this folder`);
    if (existsSync(join(site, 'files'))) for (const name of readdirSync(join(site, 'files'))) {
      if (!named.has(`files/${name}`)) wrong.push(`files/${name}: no list names it`);
      else if (!lstatSync(join(site, 'files', name)).isFile()) wrong.push(`files/${name}: is not a plain file`);
    }
    for (const release of lists.customers?.releases ?? []) if (!lists.own?.releases.some((r) => same(r, release))) wrong.push(`customers.txt: release ${release.id} is not the same in the list for our own FDTs`);
    const past = history();
    for (const release of lists.own?.releases ?? []) if (!past.some((r) => same(r, remembered(release)))) wrong.push(`history.json: release ${release.id} is missing or different`);

    if (mode !== 'offline') try {
      const now = { own: await liveList('own'), customers: await liveList('customers') };
      for (const channel of Object.keys(CHANNELS)) {
        const out = now[channel];
        // Phones that know a list keep it when it is gone. Only a newer one takes something back.
        if (out && !existsSync(listFile(channel))) wrong.push(`${channel}.txt: is live but missing here`);
        if (!out || !lists[channel]) continue;
        if (lists[channel].number < out.list.number) wrong.push(`${channel}.txt: number ${lists[channel].number} is older than the live list (${out.list.number}). Bring this branch up to date with main`);
        if (lists[channel].number === out.list.number && !same(lists[channel], out.list)) wrong.push(`${channel}.txt: another list with the number ${out.list.number} is live`);
      }
      for (const release of lists.customers?.releases ?? []) if (![now.own, now.customers].some((l) => l?.list.releases.some((r) => same(r, release)))) wrong.push(`customers.txt: release ${release.id} was never live for our own FDTs`);
    } catch (e) {
      if (e instanceof Stop) wrong.push(`the live list: ${e.message}`);
      else if (!e.silent) throw e;
      else if (mode === 'live') wrong.push(`support.movetrics.com does not answer (${e.message}), so nothing could be compared with what is live`);
      else say(`FDT updates: NOT compared with the live lists, support.movetrics.com does not answer (${e.message})`);
    }
    const count = (c) => (lists[c] ? `list ${lists[c].number} with ${lists[c].releases.length} in it` : 'no list');
    if (wrong.length) stop(`FDT updates, ${wrong.length} problem(s):\n  ${wrong.join('\n  ')}`);
    say(`FDT updates: own ${count('own')}, customers ${count('customers')}, ${named.size} packages, all right`);
  }

  /** The whole way for Release.command. Leaves title and text of the pull request in .work/message.txt. */
  async function begin() {
    const message = (title, text) => { mkdirSync(work, { recursive: true }); writeFileSync(join(work, 'message.txt'), `${title}\n\n${text}\n`); };
    if (!existsSync(publicFile)) {
      say(existsSync(keyFile) ? 'The key of the lists is here. Its public half is missing in the repository and is written now.' : 'There is no key for the lists yet. It is made now, once.');
      await key();
      return message('FDT updates: public half of the key that signs the lists', 'Adds `fdt/list-key.pub.pem`. No list and no package is published with it.');
    }
    if (!plan().length) await choose();
    const all = await sign({ keep: true });
    await check('live');
    const text = describe(all);
    forget();
    message(`FDT updates: ${all.changed.map((c) => `list ${here(c).number} for ${CHANNELS[c]}`).join(', ')}`, `Merging this puts it live.\n\nTo take something back, double click \`fdt/Release.command\` and choose "Withdraw". GitHub's "Revert" does not take it back: phones ignore a list with a lower number.\n\n\`\`\`\n${text}\n\`\`\``);
  }
  async function choose() {
    const { own, customers } = releasesHere();
    const ways = [...own.filter((r) => !customers.some((c) => c.id === r.id)).map((r) => [`Give to customers: ${r.id} (${partsOf(r)})`, () => promote(r.id)]),
      ...own.map((r) => [`Withdraw everywhere: ${r.id} (${partsOf(r)})`, () => withdraw(r.id)])];
    if (!ways.length) stop('nothing is prepared, and no release is in the lists. A new release is prepared first with "add" (fdt/README.md)');
    say(`Nothing is prepared. What do you want to do?\n${ways.map(([words], i) => `  ${i + 1}  ${words}`).join('\n')}`);
    const answer = (await ask('Number, or Enter for nothing: ', false)).trim();
    if (!answer) stop('nothing was changed');
    (/^\d+$/.test(answer) && ways[Number(answer) - 1] ? ways[Number(answer) - 1][1] : () => stop(`${answer} is not in the list. Nothing was changed`))();
  }
  return { key, add, promote, withdraw, forget, describe, sign, check, begin };
}

// ---- Terminal ---------------------------------------------------------------------------------------------------------------------

let typed = '';
let ended = false;
/** Asks for one line. A hidden one is not shown while it is typed. */
async function askInTerminal(question, hidden) {
  const { stdin, stdout } = process;
  stdin.setEncoding('utf8');
  // Before the question: whoever types quickly would see the first letters otherwise.
  if (hidden && stdin.isTTY) stdin.setRawMode(true);
  stdout.write(question);
  try {
    let line = '';
    for (;;) {
      while (typed) {
        const [letter] = typed;
        typed = typed.slice(letter.length);
        if (letter === '\r' || letter === '\n') return line;
        if (letter === '\u0003') stop('ended. Nothing was signed');
        if (letter === '\u007f' || letter === '\b') line = [...line].slice(0, -1).join('');
        else if (letter >= ' ') line += letter;
      }
      if (ended) stop('nothing was typed');
      const more = await new Promise((done) => { const data = (d) => { stdin.off('end', end); done(d); }; const end = () => { stdin.off('data', data); done(null); }; stdin.once('data', data); stdin.once('end', end); stdin.resume(); });
      if (more === null) ended = true;
      // Arrow keys and the like are no letters of a passphrase.
      else if (!more.startsWith('\u001b')) typed += more;
    }
  } finally {
    if (hidden && stdin.isTTY) { stdin.setRawMode(false); stdout.write('\n'); }
    stdin.pause();
  }
}

async function main([command, ...rest]) {
  const it = tool();
  const prepared = () => console.log(`Prepared, not signed and not public:\n\n${it.describe()}`);
  switch (command) {
    case 'key': return it.key();
    case 'add': it.add(rest[0]); return prepared();
    case 'promote': it.promote(rest[0]); return prepared();
    case 'withdraw': it.withdraw(rest[0], rest[1]); return prepared();
    case 'show': return console.log(it.describe());
    case 'forget': it.forget(); return console.log('Nothing is prepared any more.');
    case 'sign': await it.sign(); return it.check();
    case 'check': return it.check(rest[0]?.replace(/^--/, ''));
    case 'begin': return it.begin();
    default: return stop('say key, add, promote, withdraw, show, forget, sign, check or begin (fdt/README.md)');
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { await main(process.argv.slice(2)); } catch (e) { if (!(e instanceof Stop)) throw e; console.error(`\nStopped: ${e.message}`); process.exitCode = 1; }
}
