// Search for the support connector. Used in two places:
//   - scripts/ai-export.mjs calls buildIndex() at build time and writes dist/ai/search.json
//   - functions/mcp.js calls search() at run time
// All the heavy text work happens in the build, because a Cloudflare isolate has little CPU time per request.
//
// How it ranks: BM25 over the article text, plus fixed bonuses when a word is in the title, the description, a heading,
// or the "asked as" words. Those come from connector/keywords.json (words customers use and the article does not) and
// from the site itself: every FAQ question and every row of "Find your problem" counts for the article it links to.
// Words are reduced to stems (charge, charged, charging), unknown words match compounds (Akkulaufzeit) or near spellings
// (bluetoth). connector/questions.json holds the questions the tests ask.

const TITLE = 1, DESC = 2, HEADING = 4, ASKED = 8;
const BONUS = [[DESC, 0.9], [HEADING, 0.9], [ASKED, 2.2]];
const titleBonus = (words) => 1.6 + 2 / words; // a word that is the whole title says more than one of six
const MAX_QUERY = 300; // characters; longer queries add no meaning, only work
const MAX_WORDS = 16;
const CUTOFF = 0.4; // results scoring below this share of the best one are noise

const EN_WORDS = 'the an and or of to in on for is are be with my how what why when do does did can cannot could it its this that not from at by as your you we our me there have has had if no into out about than then which who where will would should i don doesn won isn aren didn get got need want keep keeps please use using work works ve ll re am while during before after someone somebody something everything anything now just also very still today yesterday way does make makes'.split(' ');
const DE_WORDS = 'der die das und oder ein eine einen einem einer ist sind wie was warum wann mit von zu im auf fuer nicht ich es den dem des bei kann koennen mein meine meinen wir sie ihr ihre man wird werden sich nur auch noch wo welche welcher welches lange bitte habe hat haben muss soll beim zum zur kein keine keinen waehrend vor nach jemand etwas alles jetzt heute gestern sehr dann wenn als aber so mal schon muessen darf'.split(' ');
const ES_WORDS = 'el la los las un una unos unas y o de del en con por para que como cuando donde cual cuales cuanto cuanta cuantos cuantas no se es son esta estan este esto mi mis tu tus su sus lo al me te si hay ha han he puedo puede pueden tengo tiene hago hacer ni ya mas muy pero porque desde hasta sobre entre nos'.split(' ');
const EN = new Set(EN_WORDS), DE = new Set(DE_WORDS), ES = new Set(ES_WORDS);
const STOP = new Set([...EN_WORDS, ...DE_WORDS, ...ES_WORDS]);

// The site's languages. English articles have no prefix, the others start with "de/" or "es/".
export const LANGS = ['en', 'de', 'es'];
export const langOf = (id) => id.match(/^(de|es)(?=\/|$)/)?.[1] ?? 'en';
export const baseOf = (id) => id.replace(/^(de|es)\//, '');
export const localId = (lang, base) => (lang === 'en' ? base : `${lang}/${base}`);
const perLanguage = () => Object.fromEntries(LANGS.map((l) => [l, 0]));

export function norm(s) {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
}

const words = (s) => norm(s).split(/[^a-z0-9]+/).filter(Boolean);

// Light stemmer for all languages together: only the endings that separate a question from an article.
const ENDINGS = /(ierungen|ierung|ieren|ations|ation|ating|ated|ates|ate|ungen|ung|ments|ment|ings|ing|ions|ion|iert|ern|en|er|es|em|ed|e|s|n)$/;
export function stem(w) {
  if (w.length < 4 || /\d/.test(w)) return w;
  let s = w.replace(/ies$/, 'y');
  for (let i = 0; i < 2; i++) {
    const cut = s.replace(ENDINGS, '');
    if (cut === s || cut.length < 3) break;
    s = cut;
  }
  return s.replace(/([a-z])\1$/, '$1');
}

export const tokens = (s) => words(s).filter((w) => w.length > 1 && !STOP.has(w)).map(stem);

// ---- build time ----

const plainHeading = (h) => h.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`_]/g, '').trim();

// Splits an article at its ## and ### headings: [heading, start, end], offsets into article.text.
export function sections(text) {
  const out = [];
  let last = { heading: '', start: 0 };
  let fence = false;
  let pos = 0;
  for (const line of text.split('\n')) {
    if (line.startsWith('```')) fence = !fence;
    const m = !fence && line.match(/^#{2,3} (.+)$/);
    if (m) {
      out.push([last.heading, last.start, pos]);
      last = { heading: plainHeading(m[1]), start: pos + line.length + 1 };
    }
    pos += line.length + 1;
  }
  out.push([last.heading, last.start, text.length]);
  return out.filter(([h, s, e]) => h || text.slice(s, e).trim());
}

// anchorOf(article, heading) returns the #anchor of a heading on the built page, or ''.
export function buildIndex(articles, keywords, site, anchorOf) {
  const id = (url) => url.replace(site, '').replace(/#.*$/, '').replace(/^\/|\/$/g, '');
  const byPath = new Map(articles.map((a) => [id(a.url), a]));
  const asked = new Map(articles.map((a) => [a.id, [keywords[baseOf(a.id)] || '', (a.lang !== 'en' && keywords[a.id]) || '']]));
  const link = (from, words, url) => {
    const target = byPath.get(id(url));
    if (target && target.id !== from.id) asked.get(target.id).push(words);
  };
  const linkRe = new RegExp(`\\]\\((${site.replace(/\./g, '\\.')}[^)]*)\\)`);
  for (const a of articles) {
    if (/(^|\/)faq$/.test(a.id)) {
      // FAQ: a question belongs to the first article its answer links to.
      for (const [h, s, e] of sections(a.text)) {
        const m = a.text.slice(s, e).match(linkRe);
        if (h && m) link(a, h, m[1]);
      }
    } else if (/troubleshooting\/start-here$/.test(a.id)) {
      for (const row of a.text.split('\n').filter((l) => l.startsWith('|'))) {
        const m = row.match(linkRe);
        if (m) link(a, row.split('|')[1], m[1]);
      }
    }
  }

  const terms = new Map();
  const docs = articles.map((a, d) => {
    const parts = sections(a.text);
    const body = tokens(a.text.replace(/\(?https?:[^\s)]+\)?/g, ' '));
    const post = new Map();
    const add = (list, flag) => {
      for (const t of list) {
        const p = post.get(t) || [0, 0];
        if (flag) p[1] |= flag;
        else p[0]++;
        post.set(t, p);
      }
    };
    add(body, 0);
    add(tokens(a.title), TITLE);
    add(tokens(a.description), DESC);
    add(tokens(parts.map((p) => p[0]).join(' ')), HEADING);
    add(tokens(asked.get(a.id).join(' ')), ASKED);
    for (const [t, [tf, flags]] of post) {
      if (!terms.has(t)) terms.set(t, []);
      terms.get(t).push(d, tf, flags);
    }
    return { id: a.id, len: body.length, title: new Set(tokens(a.title)).size || 1, name: tokens(a.id.split('/').pop()).join(' '), sections: parts.map(([h, s, e]) => [h, h ? anchorOf(a, h) : '', s, e]) };
  });
  return { docs, terms: Object.fromEntries([...terms].sort(([x], [y]) => (x < y ? -1 : 1))) };
}

// ---- run time ----

// Called once per isolate: joins the two files of the build.
export function prepare(data, idx) {
  data.docs = idx.docs;
  data.terms = new Map(Object.entries(idx.terms));
  data.byId = new Map(data.articles.map((a) => [a.id, a]));
  data.redirects = idx.redirects || {};
  const count = perLanguage(), len = perLanguage();
  data.articles.forEach((a, d) => { count[a.lang]++; len[a.lang] += idx.docs[d].len; });
  data.count = count;
  data.avg = Object.fromEntries(LANGS.map((l) => [l, len[l] / count[l]]));
  return data;
}

export function near(a, b, max) {
  // Damerau-Levenshtein distance, given up as soon as it exceeds max.
  if (Math.abs(a.length - b.length) > max) return false;
  let prev2 = [], prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
      row.push(v);
      if (v < best) best = v;
    }
    if (best > max) return false;
    prev2 = prev;
    prev = row;
  }
  return prev[b.length] <= max;
}

// The index words one query word stands for: [stem, weight].
function expand(terms, t) {
  const out = terms.has(t) ? [[t, 1]] : [];
  if (t.length < 4) return out;
  for (const v of terms.keys()) {
    if (v === t || v.length < 4) continue;
    if (t.length >= 5 && v.includes(t)) out.push([v, 0.5]);
    else if (v.length >= 5 && t.includes(v)) out.push([v, 0.5]);
  }
  if (!out.length) {
    const max = t.length >= 7 ? 2 : 1;
    for (const v of terms.keys()) if (v[0] === t[0] && near(t, v, max)) out.push([v, 0.7]);
  }
  return out;
}

// English unless German or Spanish words, letters or articles say otherwise.
export function guessLanguage(query, groups, index) {
  const against = (lang, own, letters) => {
    let score = letters.test(query) ? 2 : 0;
    for (const w of words(query)) {
      if (own.has(w) && !EN.has(w)) score += 1;
      if (EN.has(w) && !own.has(w)) score -= 1;
    }
    // Which language's articles use these words more?
    for (const group of groups) {
      const df = perLanguage();
      for (const [t, weight] of group) {
        const p = index.terms.get(t);
        for (let i = 0; i < p.length; i += 3) if (p[i + 1]) df[index.articles[p[i]].lang] += weight;
      }
      score += Math.max(-1, Math.min(1, Math.log((df[lang] + 0.5) / (df.en + 0.5)) / 2));
    }
    return score;
  };
  const de = against('de', DE, /[äöüß]/i);
  const es = against('es', ES, /[ñ¿¡áéíóú]/i);
  if (Math.max(de, es) <= 0.3) return 'en';
  return es > de ? 'es' : 'de';
}

export function search(index, rawQuery, language, limit = 6) {
  const query = rawQuery.slice(0, MAX_QUERY);
  const q = [...new Set(tokens(query))].slice(0, MAX_WORDS);
  const groups = q.map((t) => expand(index.terms, t)).filter((g) => g.length);
  if (!groups.length) return [];
  const lang = language || guessLanguage(query, groups, index);
  // The connector how-to quotes sample questions; keep it out unless the question is about AI assistants.
  const aboutAi = /\b(ai|ki|claude|chatgpt|gemini|copilot|openai|mcp|connector|assistants?|llms?)\b/i.test(query);

  // All languages are scored, so a word that only one language's article knows still finds the right page;
  // the answer is then given in the language of the question.
  const scores = new Map();
  const total = perLanguage();
  const value = new Map(); // index word -> how much it says about the question, for choosing the passage
  for (const group of groups) {
    const hit = new Map();
    const df = perLanguage();
    const k = 1.2, b = 0.6;
    for (const [t, weight] of group) {
      const p = index.terms.get(t);
      for (let i = 0; i < p.length; i += 3) {
        const d = p[i], tf = p[i + 1], flags = p[i + 2];
        const l = index.articles[d].lang;
        let s = (tf * (k + 1)) / (tf + k * (1 - b + (b * index.docs[d].len) / index.avg[l]));
        if (flags & TITLE) s += titleBonus(index.docs[d].title);
        for (const [flag, bonus] of BONUS) if (flags & flag) s += bonus;
        s *= weight;
        if (!hit.has(d)) df[l]++;
        if (s > (hit.get(d) || 0)) hit.set(d, s);
      }
    }
    const idf = {};
    for (const l of LANGS) {
      idf[l] = df[l] ? Math.log(1 + (index.count[l] - df[l] + 0.5) / (df[l] + 0.5)) : 0;
      total[l] += idf[l];
    }
    for (const [t, weight] of group) value.set(t, Math.max(value.get(t) || 0, weight * weight * idf[lang]));
    for (const [d, s] of hit) {
      const l = index.articles[d].lang;
      const e = scores.get(d) || [0, 0];
      scores.set(d, [e[0] + s * idf[l], e[1] + idf[l]]);
    }
  }

  const best = new Map(); // article without its language -> score
  for (const [d, [s, covered]] of scores) {
    const a = index.articles[d];
    const base = baseOf(a.id);
    if (base === 'index' || (base === 'start/ask-ai' && !aboutAi)) continue;
    let score = s * (0.4 + (0.6 * covered) / total[a.lang]); // articles that match every word come first
    if (/(^|\/)faq$|start-here$|screen-tour$|how-the-system-works$/.test(base)) score *= 0.75; // overview pages mention everything
    if (index.docs[d].name === q.join(' ')) score *= 1.4; // "FDT", "bluetooth": the article of that name
    if (a.lang !== lang) score *= 0.8;
    if (score > (best.get(base) || 0)) best.set(base, score);
  }
  const ranked = [...best].sort((x, y) => y[1] - x[1]);
  return ranked
    .filter(([, s]) => s >= ranked[0][1] * CUTOFF)
    .slice(0, limit)
    .map(([base]) => {
      const a = index.byId.get(localId(lang, base)) || index.byId.get(base) || LANGS.map((l) => index.byId.get(localId(l, base))).find(Boolean);
      const { heading, anchor, passage } = bestSection(index, a, value);
      return {
        id: a.id,
        title: a.title,
        url: a.url + (anchor ? `#${anchor}` : ''),
        text: `${a.description}\n\n${heading ? `${heading}: ` : ''}${passage}`,
        language: a.lang,
        section: index.sections[a.section]?.[a.lang] || a.section,
      };
    });
}

// The part of the article that holds most of the question's words, so the answer is often in the search result already.
function bestSection(index, a, value) {
  const doc = index.docs[index.articles.indexOf(a)];
  const sum = (list) => [...new Set(list)].reduce((n, t) => n + (value.get(t) || 0), 0);
  // The contact article opens with email, phone and WhatsApp: always show those, whatever words the question used.
  const candidates = /(^|\/)contact\/index$/.test(a.id) ? doc.sections.slice(0, 1) : doc.sections;
  let top = { score: -1 };
  candidates.forEach(([heading, anchor, start, end], i) => {
    const text = excerpt(a.text.slice(start, end));
    if (text.length < 40) return; // only a picture
    const score = sum(tokens(a.text.slice(start, end))) + sum(tokens(heading));
    if (score > top.score) top = { score, heading, anchor, text, start, intro: i === 0 && !heading };
  });
  // An introduction alone rarely helps ("Use this page when ..."): let it run on into the first steps.
  const passage = top.intro ? excerpt(a.text.slice(top.start).replace(/^#{2,3} (.+)$/gm, '$1:')) : top.text;
  return { heading: top.heading, anchor: top.anchor, passage: passage || '' };
}

function excerpt(text, max = 600) {
  const plain = text
    .replace(/\(Image: [^\n]*?https?:[^\s)]+\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\n{2,}/g, '\n')
    .trim();
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('\n'), cut.lastIndexOf(': '));
  return `${cut.slice(0, end > max / 2 ? end + 1 : cut.lastIndexOf(' ')).trim()} …`;
}
