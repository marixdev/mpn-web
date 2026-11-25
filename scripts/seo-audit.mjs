// One-off SEO audit of dist/: per-page tags, duplicates, sitemap coverage, broken internal links.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = 'dist';
const files = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); e.isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } };
walk(root);

const pick = (h, re) => { const m = h.match(re); return m ? m[1].trim() : null; };
const all = (h, re) => [...h.matchAll(re)].map((m) => m[1]);
const pages = [];
for (const f of files) {
  const h = readFileSync(f, 'utf8');
  const url = '/' + relative(root, f).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '');
  if (/http-equiv="refresh"/.test(h)) continue; // redirect stubs
  const imgs = all(h, /<img\b([^>]*)>/g);
  pages.push({
    url,
    lang: pick(h, /<html[^>]*\blang="([^"]*)"/),
    title: pick(h, /<title>([^<]*)<\/title>/),
    desc: pick(h, /<meta name="description" content="([^"]*)"/),
    canonical: pick(h, /<link rel="canonical" href="([^"]*)"/),
    alternates: all(h, /<link rel="alternate" hreflang="([^"]*)"/g),
    ogTitle: pick(h, /<meta property="og:title" content="([^"]*)"/),
    ogImage: pick(h, /<meta property="og:image" content="([^"]*)"/),
    twCard: pick(h, /<meta name="twitter:card" content="([^"]*)"/),
    robots: pick(h, /<meta name="robots" content="([^"]*)"/),
    h1: (h.match(/<h1\b/g) || []).length,
    imgNoAlt: imgs.filter((a) => !/\balt=/.test(a)).length,
    imgNoSize: imgs.filter((a) => !/\bwidth=/.test(a)).length,
    jsonld: (h.match(/application\/ld\+json/g) || []).length,
    links: all(h, /<a\b[^>]*href="(\/[^"#?]*)/g),
    bytes: h.length,
  });
}

const issues = {};
const add = (k, v) => (issues[k] ||= []).push(v);
for (const p of pages) {
  if (p.url === '/404') continue;
  if (!p.title) add('no title', p.url);
  else if ([...p.title].length > 65) add('title > 65 chars', `${p.url} (${[...p.title].length}) ${p.title}`);
  if (!p.desc) add('no meta description', p.url);
  else if ([...p.desc].length < 50 || [...p.desc].length > 165) add('description length outside 50-165', `${p.url} (${[...p.desc].length})`);
  if (!p.canonical) add('no canonical', p.url);
  else if (new URL(p.canonical).pathname !== p.url) add('canonical differs from url', `${p.url} -> ${p.canonical}`);
  if (p.alternates.length < 3) add('hreflang < 3 (en/vi/zh)', `${p.url} [${p.alternates}]`);
  if (!p.alternates.includes('x-default')) add('no x-default hreflang', p.url);
  if (!p.ogImage) add('no og:image', p.url);
  if (p.h1 !== 1) add('h1 count != 1', `${p.url} (${p.h1})`);
  if (p.imgNoAlt) add('img without alt', `${p.url} (${p.imgNoAlt})`);
  if (p.robots && /noindex/.test(p.robots)) add('noindex', p.url);
  if (!p.jsonld) add('no JSON-LD', p.url);
}
const dup = (key) => { const m = {}; for (const p of pages) if (p[key] && p.url !== '/404') (m[p[key]] ||= []).push(p.url); return Object.entries(m).filter(([, u]) => u.length > 1); };
for (const [v, u] of dup('title')) add('duplicate title', `"${v}" ${u.join(' ')}`);
for (const [v, u] of dup('desc')) add('duplicate description', `"${v.slice(0, 60)}..." ${u.join(' ')}`);

// broken internal links
const exists = (u) => { const clean = u.replace(/\/$/, ''); return existsSync(join(root, clean, 'index.html')) || existsSync(join(root, clean)) || existsSync(join(root, clean + '.html')); };
const broken = new Set();
for (const p of pages) for (const l of p.links) if (!exists(l)) broken.add(`${l} (from ${p.url})`);
for (const b of broken) add('broken internal link', b);

// sitemap
const sm = existsSync(join(root, 'sitemap-0.xml')) ? readFileSync(join(root, 'sitemap-0.xml'), 'utf8') : '';
const smUrls = all(sm, /<loc>([^<]*)<\/loc>/g).map((u) => new URL(u).pathname);
const pageUrls = pages.filter((p) => p.url !== '/404').map((p) => p.url);
for (const u of pageUrls) if (!smUrls.includes(u)) add('page missing from sitemap', u);
for (const u of smUrls) if (!pageUrls.includes(u)) add('sitemap url not a page', u);
const smHasAlt = /xhtml:link/.test(sm), smHasLastmod = /<lastmod>/.test(sm);

console.log(`pages: ${pages.length}  sitemap urls: ${smUrls.length}  sitemap hreflang: ${smHasAlt}  lastmod: ${smHasLastmod}`);
const home = pages.filter((p) => ['/', '/vi/', '/zh/'].includes(p.url));
for (const p of home) console.log(JSON.stringify({ ...p, links: p.links.length }));
console.log('sample doc:', JSON.stringify({ ...pages.find((p) => p.url === '/install/'), links: undefined }));
for (const [k, v] of Object.entries(issues)) { console.log(`\n## ${k}: ${v.length}`); for (const x of v.slice(0, 12)) console.log('  ' + x); }
