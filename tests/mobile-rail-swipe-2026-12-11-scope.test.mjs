import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {railSwipeDelta, restoreRailSwipeIfCurrent} from './mobile-rail-swipe-2026-12-11.mjs';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

test('rail swipe repair changes one controller and restores the previous release byte for byte', () => {
  assert.deepEqual(railSwipeDelta.files.map(file => file.path), ['src/mobile/preview-rail-swipe.ts']);
  const [file] = railSwipeDelta.files;
  const bytes = readFileSync(new URL('../' + file.path, import.meta.url));
  const restored = restoreRailSwipeIfCurrent(file.path, bytes);
  assert.equal(sha(restored), file.beforeSha256);
  assert.equal(sha(Buffer.from(file.before, 'base64')), file.beforeSha256);
  const changed = Buffer.concat([bytes, Buffer.from('\nUNREVIEWED')]);
  assert.equal(restoreRailSwipeIfCurrent(file.path, changed), changed);
});

test('a finger is claimed on its first horizontal touchmove and the page is never scrolled by script', () => {
  const source = readFileSync(new URL('../src/mobile/preview-rail-swipe.ts', import.meta.url), 'utf8');
  assert.match(source, /addEventListener\('touchmove',touchMove,\{passive:false\}\)/);
  assert.match(source, /if\(advance\(touch\.clientX,touch\.clientY,1\)\)event\.preventDefault\(\)/);
  assert.match(source, /if\(!event\.cancelable\)/);
  assert.match(source, /event\.pointerType==='touch'/);
  assert.ok(!/scrollTo|scrollBy|scrollTop|scrollLeft/.test(source));
});
