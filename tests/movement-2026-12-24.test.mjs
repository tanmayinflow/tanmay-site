import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { allPages, MOVEMENT } from '../src/site.js';
import { movementDelta, restoreMovementIfCurrent } from './movement-2026-12-24.mjs';

test('movement copy restores only the approved changes to the navigation baseline', () => {
  assert.equal(movementDelta.baseline, 'e24b05ae3a1766ba4be4f5a63fe47cc48312c99f');
  assert.deepEqual(movementDelta.files.map(file => file.path), [
    'src/App.tsx',
    'src/mobile/MobileAbout.tsx',
    'src/mobile/MobileHomePreview.tsx',
    'src/mobile/MobileShared.tsx',
    'src/mobile/PreviewDetails.tsx',
    'src/preview-copy.ts',
    'src/preview-v3.css',
    'src/site.js',
  ]);
  const hash = bytes => createHash('sha256').update(bytes).digest('hex');
  for (const file of movementDelta.files) {
    const current = readFileSync(new URL('../' + file.path, import.meta.url));
    assert.equal(hash(current), file.afterSha256, file.path);
    assert.equal(hash(restoreMovementIfCurrent(file.path, current)), file.beforeSha256, file.path);
    const changed = Buffer.concat([current, Buffer.from(' ')]);
    assert.equal(restoreMovementIfCurrent(file.path, changed), changed, file.path);
  }
});

test('both languages use the same headline across home, collaboration and social previews', () => {
  assert.deepEqual(MOVEMENT.cs, { title: 'Stůj při svém těle.', subtitle: 'Pro radost z pohybu, rovnováhu a zdraví.' });
  assert.deepEqual(MOVEMENT.en, { title: 'Be on your body’s side.', subtitle: 'For the joy of movement, balance and health.' });
  const pages = allPages().filter(p => ['home', 'spoluprace', 'home-preview', 'spoluprace-preview'].includes(p.routeId));
  assert.equal(pages.length, 8);
  for (const page of pages) {
    const { title, subtitle } = MOVEMENT[page.lang];
    const intro = page.routeId.startsWith('home') ? title + ' ' + subtitle : title;
    assert.ok(page.description.startsWith(intro), page.path);
    const path = '../dist' + page.path.replace(/\/$/, '') + '/index.html';
    const html = readFileSync(new URL(path, import.meta.url), 'utf8');
    for (const attr of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
      assert.ok(html.includes('<meta ' + attr + ' content="' + page.description + '"'), page.path + ' ' + attr);
    }
  }
});
