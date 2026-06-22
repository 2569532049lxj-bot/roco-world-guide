import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const siteUrl = process.env.SITE_URL ?? 'https://2569532049lxj-bot.github.io/roco-world-guide';
const htmlFiles = [
  'index.html',
  'guides/starter-pet.html',
  'guides/must-catch-pets.html',
  'guides/leveling-route.html',
  'guides/catching-tips.html',
  'guides/map-tools.html',
  'guides/daily-checklist.html',
  'guides/faq.html'
];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

test('all HTML pages include SEO tags', () => {
  for (const file of htmlFiles) {
    const html = read(file);
    assert.match(html, /<title>.+<\/title>/, `${file} has title`);
    assert.match(html, /<meta\s+name="description"\s+content="[^"]{30,}"/s, `${file} has useful description`);
    assert.match(html, /rel="canonical"/, `${file} has canonical`);
    assert.match(html, /<h1>.+<\/h1>/, `${file} has h1`);
  }
});

test('sitemap contains every page and robots points to sitemap', () => {
  const sitemap = read('sitemap.xml');
  const robots = read('robots.txt');

  for (const file of htmlFiles) {
    const urlPath = file === 'index.html' ? '/' : `/${file}`;
    assert.ok(sitemap.includes(`${siteUrl}${urlPath}`), `sitemap includes ${urlPath}`);
  }

  assert.match(robots, new RegExp(`Sitemap: ${siteUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/sitemap\\.xml`));
});

test('local references resolve to existing files', () => {
  for (const file of htmlFiles) {
    const html = read(file);
    const dir = path.dirname(path.join(root, file));
    const refs = [...html.matchAll(/(?:href|src)="([^"#]+)"/g)].map((match) => match[1]);
    for (const ref of refs) {
      if (/^(https?:|mailto:|#)/.test(ref)) continue;
      const target = path.resolve(dir, ref);
      assert.ok(fs.existsSync(target), `${file} references existing ${ref}`);
    }
  }
});
