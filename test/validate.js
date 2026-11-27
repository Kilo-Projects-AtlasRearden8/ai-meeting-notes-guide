import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';

const root = process.cwd();

function listFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full));
    else out.push(full);
  }
  return out;
}

function read(path) {
  return readFileSync(path, 'utf8');
}

test('required files exist', () => {
  for (const f of ['README.md', 'LICENSE', 'idea.md', 'STATUS.md']) {
    assert.ok(statSync(join(root, f)).isFile(), `${f} exists`);
  }
  assert.ok(readdirSync(join(root, 'docs')).filter(f => f.endsWith('.md')).length >= 3, 'docs has 3+ markdown docs');
  assert.ok(readdirSync(join(root, 'site')).filter(f => f.endsWith('.html')).length >= 1, 'site has html files');
});

test('README has Usage section with copy-paste commands', () => {
  const readme = read(join(root, 'README.md'));
  assert.ok(/^## Usage/m.test(readme), 'README has a Usage section');
  const block = readme.match(/```[\s\S]*?```/);
  assert.ok(block && block[0].trim().length > 0, 'README contains a copy-paste command block');
});

test('LICENSE has exact copyright line', () => {
  const license = read(join(root, 'LICENSE'));
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE contains exact copyright line');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read(join(root, 'README.md'));
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README credits Asdale Dynamics, LLC');
});

test('docs total at least 3000 words', () => {
  const docs = readdirSync(join(root, 'docs')).filter(f => f.endsWith('.md'));
  let words = 0;
  for (const f of docs) {
    const text = read(join(root, 'docs', f));
    words += text.split(/\s+/).filter(w => w.length > 0).length;
  }
  assert.ok(words >= 3000, `docs have ${words} words (need 3000+)`);
});

test('all docs exist and have real content', () => {
  for (const f of ['getting-started.md', 'privacy-and-safety.md', 'templates.md', 'ai-prompts.md']) {
    const text = read(join(root, 'docs', f));
    assert.ok(text.length > 500, `${f} has substantive content`);
    assert.ok(!/TODO|STUB|placeholder|lorem ipsum/i.test(text), `${f} has no stubs or placeholders`);
  }
});

test('site HTML files exist and reference only local links that resolve', () => {
  const html = readdirSync(join(root, 'site')).filter(f => f.endsWith('.html'));
  assert.ok(html.length >= 1, 'site has html files');
  const siteFiles = new Set(readdirSync(join(root, 'site')));
  for (const f of html) {
    const text = read(join(root, 'site', f));
    for (const m of text.matchAll(/href="([^"]+)"/g)) {
      const href = m[1];
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) continue;
      assert.ok(siteFiles.has(href), `${f}: link ${href} does not resolve to a site file`);
    }
  }
});

test('no TODO or placeholder content anywhere', () => {
  const files = listFiles(root).filter(f =>
    !f.endsWith('test/validate.js') &&
    (f.endsWith('.md') || f.endsWith('.html') || f.endsWith('.js') || f.endsWith('.json'))
  );
  for (const f of files) {
    const text = read(f);
    assert.ok(!/TODO|FIXME|STUB|placeholder|lorem ipsum/i.test(text), `${f} contains stub/placeholder text`);
  }
});

test('site files referenced from docs resolve', () => {
  const docs = readdirSync(join(root, 'docs')).filter(f => f.endsWith('.md'));
  const siteFiles = new Set(readdirSync(join(root, 'site')));
  for (const f of docs) {
    const text = read(join(root, 'docs', f));
    for (const m of text.matchAll(/\]\(([^)]+)\.html\)/g)) {
      const href = m[1] + '.html';
      assert.ok(siteFiles.has(href), `docs/${f}: link ${href} does not resolve`);
    }
  }
});
