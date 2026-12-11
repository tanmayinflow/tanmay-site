import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {allPages} from '../src/site.js';
import {typographyDelta, restoreTypographyIfCurrent, withoutTypography} from './typography-2026-12-10.mjs';

const site = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFileSync(join(site, path));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

/* family, style, weight, file, size-adjust: the approved web typography. */
const FACES = [
  ['Alegreya', 'normal', 400, 'alegreya-400-normal.woff2', '90%'],
  ['Alegreya', 'italic', 400, 'alegreya-400-italic.woff2', '90%'],
  ['Alegreya Sans', 'normal', 400, 'alegreya-sans-400-normal.woff2', '110%'],
  ['Alegreya Sans', 'normal', 500, 'alegreya-sans-500-normal.woff2', '110%'],
  ['Alegreya Sans', 'normal', 700, 'alegreya-sans-700-normal.woff2', '110%'],
  ['Alegreya Sans Meta', 'normal', 500, 'alegreya-sans-500-normal.woff2', '86%'],
  ['Alegreya Sans Meta', 'normal', 700, 'alegreya-sans-700-normal.woff2', '86%'],
];
const PRELOADS = ['/fonts/alegreya-400-normal.woff2', '/fonts/alegreya-sans-400-normal.woff2'];

test('web typography changes exactly the approved files and restores the previous release byte for byte', () => {
  assert.equal(typographyDelta.approvedOn, '2026-12-10');
  assert.ok(typographyDelta.baseline.startsWith('bcbf4f3'));
  assert.deepEqual(typographyDelta.files.map(file => file.path), [
    'index.html', 'public/aplikace/style.css', 'public/fonts/OFL.txt', 'public/fonts/README.md',
    'public/fonts/tanmay-fonts.css', 'scripts/postbuild.mjs', 'src/App.tsx', 'src/components/review-video.css',
    'src/mobile/mobile-m4.css', 'src/mobile/mobile.css', 'src/preview-v3.css', 'src/runtime-navigation.js',
  ]);
  for (const file of typographyDelta.files) {
    const bytes = read(file.path);
    assert.equal(sha(restoreTypographyIfCurrent(file.path, bytes)), file.beforeSha256, file.path);
    const changed = Buffer.concat([bytes, Buffer.from('\nUNREVIEWED')]);
    assert.equal(restoreTypographyIfCurrent(file.path, changed), changed, 'Drift is never restored: ' + file.path);
    assert.throws(() => withoutTypography(file.path, changed), 'Drift is rejected: ' + file.path);
  }
});

test('five new faces and their build script keep the exact reviewed bytes', () => {
  assert.deepEqual(typographyDelta.additions.map(file => file.path), [
    'public/fonts/alegreya-400-italic.woff2', 'public/fonts/alegreya-400-normal.woff2',
    'public/fonts/alegreya-sans-400-normal.woff2', 'public/fonts/alegreya-sans-500-normal.woff2',
    'public/fonts/alegreya-sans-700-normal.woff2', 'scripts/build-fonts.py',
  ]);
  for (const file of typographyDelta.additions) {
    const bytes = read(file.path);
    assert.equal(bytes.length, file.size, file.path);
    assert.equal(sha(bytes), file.sha256, file.path);
  }
});

test('every built page carries the approved faces and preloads the two of the first screen', () => {
  const pages = [...allPages().map(page => page.path === '/' ? 'index.html' : page.path.slice(1).replace(/\/$/, '') + '/index.html'), '404.html'];
  assert.equal(pages.length, 15);
  for (const page of pages) {
    const html = read('dist/' + page).toString();
    for (const [family, style, weight, file, adjust] of FACES) {
      const rule = `@font-face{font-family:'${family}';font-style:${style};font-weight:${weight};font-display:swap;src:url(/fonts/${file}) format('woff2');size-adjust:${adjust};unicode-range:`;
      assert.equal(html.split(rule).length - 1, 1, page + ': ' + family + ' ' + weight + ' ' + style);
    }
    assert.equal((html.match(/size-adjust:/g) || []).length, FACES.length, page);
    const preloads = [...html.matchAll(/<link rel="preload" as="font" type="font\/woff2" href="([^"]+)" crossorigin>/g)].map(match => match[1]);
    assert.deepEqual(preloads, PRELOADS, page);
  }
  for (const file of typographyDelta.additions.filter(item => item.path.startsWith('public/fonts/'))) {
    assert.equal(sha(read(file.path.replace(/^public\//, 'dist/'))), file.sha256, 'Published copy: ' + file.path);
  }
});

test('no source sets text in a Brand V2 face; Cormorant Garamond stays for the logo alone', () => {
  const sources = readdirSync(join(site, 'src'), {recursive: true})
    .map(name => 'src/' + String(name).replaceAll('\\', '/'))
    .filter(name => /\.(?:css|ts|tsx|js|mjs)$/.test(name));
  sources.push('public/aplikace/style.css');
  const logo = [];
  for (const path of sources) {
    const text = read(path).toString();
    assert.ok(!/EB Garamond|DM Sans|Barlow Condensed/.test(text), 'Retired text face in ' + path);
    for (let i = 0; i < text.split('Cormorant Garamond').length - 1; i++) logo.push(path);
  }
  assert.deepEqual(logo.sort(), ['public/aplikace/style.css', 'src/App.tsx']);
  const app = read('src/App.tsx').toString();
  for (const token of [
    "--ff-display:'Alegreya',Georgia,serif;",
    "--ff-logo:'Cormorant Garamond',Georgia,serif;",
    "--ff-body:'Alegreya Sans',system-ui,sans-serif;",
    "--ff-meta:'Alegreya Sans Meta',system-ui,sans-serif;",
  ]) assert.equal(app.split(token).length - 1, 1, token);
  assert.ok(!/--ff-(?:display|body|meta)\s*:/.test(sources.filter(path => path !== 'src/App.tsx').map(path => read(path).toString()).join('\n')), 'Font tokens are defined in App.tsx only.');
});
