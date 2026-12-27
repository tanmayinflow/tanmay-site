import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {restoreRailSwipeIfCurrent} from './mobile-rail-swipe-2026-12-11.mjs';
import {ownerCopyDelta, restoreOwnerCopyIfCurrent} from './owner-copy-2026-12-11.mjs';
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

test('one owner-requested Czech word changes and the previous release restores byte for byte', () => {
  assert.deepEqual(ownerCopyDelta.files.map(file => file.path), ['src/preview-copy.ts']);
  const [file] = ownerCopyDelta.files;
  assert.deepEqual(file.replacements.map(change => [change.before, change.after]), [['podrží', 'ponese']]);
  const bytes = readFileSync(new URL('../' + file.path, import.meta.url));
  assert.equal(sha(restoreOwnerCopyIfCurrent(file.path, bytes)), file.beforeSha256);
  const changed = Buffer.concat([bytes, Buffer.from('\nUNREVIEWED')]);
  assert.equal(restoreOwnerCopyIfCurrent(file.path, changed), changed);
  // Check this line in its December 11 release, before the Czech comparison rewrite.
  const snapshot = restoreRailSwipeIfCurrent(file.path, bytes);
  assert.equal(sha(snapshot), file.afterSha256);
  const text = snapshot.toString();
  assert.ok(text.includes('Systém, co tě i přes těžký týden ponese a dodá energii'));
  assert.ok(text.includes('A system that carries you through a hard week and gives you energy'));
});
