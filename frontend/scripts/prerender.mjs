import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const SITE = 'https://www.antoninfigueroa.cz';
const BUILD = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../build');
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.gif': 'image/gif',
  '.txt': 'text/plain', '.xml': 'application/xml', '.woff2': 'font/woff2',
};

const shell = await fs.readFile(path.join(BUILD, 'index.html'), 'utf8');
if (!shell.includes('<div id="root"></div>')) {
  console.error('build/index.html už je prerenderovaný — nejdřív spusť čistý build (yarn build:static).');
  process.exit(1);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = path.join(BUILD, decodeURIComponent(url.pathname));
  try {
    const stat = await fs.stat(file);
    if (stat.isFile()) {
      res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
      return res.end(await fs.readFile(file));
    }
  } catch { /* fall through to SPA shell */ }
  res.writeHead(200, { 'content-type': MIME['.html'] });
  res.end(shell);
});
await new Promise((r) => server.listen(0, r));
const origin = `http://localhost:${server.address().port}`;

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--no-sandbox'],
});
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
await context.addInitScript(() => { window.__PRERENDER__ = true; });

const toFile = (route) => (route === '/' ? 'index.html' : path.join(route.replace(/^\/|\/$/g, ''), 'index.html'));
const norm = (href) => {
  const u = new URL(href, origin);
  if (u.origin !== origin || path.extname(u.pathname)) return null;
  return u.pathname.length > 1 && !u.pathname.endsWith('/') ? `${u.pathname}/` : u.pathname;
};

async function render(route, { expectCanonical = true } = {}) {
  const page = await context.newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  await page.goto(origin + route, { waitUntil: 'networkidle' });
  await page.waitForSelector('main h1, main h2', { timeout: 15000 }).catch((e) => { console.error('FAILED', route, problems); throw e; });
  if (expectCanonical) {
    await page.waitForFunction(
      (p) => document.querySelector('link[rel="canonical"]')?.getAttribute('href') === p,
      SITE + route,
      { timeout: 5000 }
    ).catch(() => problems.push(`canonical mismatch for ${route}`));
  }
  await page.waitForTimeout(250);
  const links = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')));
  await page.evaluate(() => {
    const pageEl = document.getElementById('page');
    pageEl.prepend(document.createComment('$'));
    pageEl.append(document.createComment('/$'));
    const walker = document.createTreeWalker(document.getElementById('root'), NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach((n) => {
      if (n.nextSibling && n.nextSibling.nodeType === Node.TEXT_NODE) n.after(document.createComment(' '));
    });
  });
  const html = '<!doctype html>' + (await page.evaluate(() => document.documentElement.outerHTML));
  await page.close();
  return { html, links, problems };
}

const seen = new Set();
const queue = ['/', '/en/'];
const pages = [];
while (queue.length) {
  const route = queue.shift();
  if (seen.has(route)) continue;
  seen.add(route);
  const { html, links, problems } = await render(route);
  const out = path.join(BUILD, toFile(decodeURIComponent(route)));
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, html);
  pages.push(route);
  console.log(`✓ ${route}${problems.length ? `  ⚠ ${problems.join(' | ')}` : ''}`);
  for (const l of links) {
    const n = norm(l);
    if (n && !seen.has(n)) queue.push(n);
  }
}

const nf = await render('/__not-found__/', { expectCanonical: false });
await fs.writeFile(path.join(BUILD, '404.html'), nf.html);
console.log('✓ 404.html');

const csOf = (r) => (r === '/en/' ? '/' : r.replace(/^\/en/, '').replace('/services/', '/sluzby/'));
const enOf = (r) => (r === '/' ? '/en/' : r === '/sluzby/' ? '/en/services/' : `/en${r}`);
const isEn = (r) => r.startsWith('/en/');
const today = new Date().toISOString().slice(0, 10);
const urls = pages.map((r) => {
  const cs = isEn(r) ? csOf(r) : r;
  const en = enOf(cs);
  return `  <url>
    <loc>${SITE}${r}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="cs" href="${SITE}${cs}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${cs}"/>
  </url>`;
});
await fs.writeFile(
  path.join(BUILD, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
);
console.log(`✓ sitemap.xml (${pages.length} URL)`);

await browser.close();
server.close();
