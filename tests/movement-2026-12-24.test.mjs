import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { homeOnly, movementDelta, restoreMovementIfCurrent } from './movement-2026-12-24.mjs';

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
    const edit = homeOnly.find(entry => entry.path === file.path);
    assert.equal(hash(current), edit?.sha ?? file.beforeSha256, file.path);
    assert.equal(hash(restoreMovementIfCurrent(file.path, current)), file.beforeSha256, file.path);
    const changed = Buffer.concat([current, Buffer.from(' ')]);
    assert.equal(restoreMovementIfCurrent(file.path, changed), changed, file.path);
  }
});

test('only the two opening lines change and all hero styles stay at the navigation baseline', () => {
  assert.deepEqual(homeOnly.map(edit => edit.path), [
    'src/App.tsx', 'src/mobile/MobileShared.tsx', 'src/preview-copy.ts',
  ]);
  const copy = readFileSync(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const title = JSON.parse(copy.match(/"homeTitle":\s*(\[[^\]]+\])/)[1]);
  assert.deepEqual(title, [
    'Stůj při svém těle.\nPro radost z pohybu, rovnováhu a zdraví.',
    'Be on your body’s side.\nFor the joy of movement, balance and health.',
  ]);
  for (const edit of homeOnly.slice(0, 2)) {
    assert.equal(edit.changes.length, 1);
    const [before, after] = edit.changes[0];
    assert.equal(after, before.split('.split(')[0] + ".split('\\n')");
  }
});
