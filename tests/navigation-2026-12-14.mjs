import { restoreMovementIfCurrent } from './movement-2026-12-24.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const navigationDelta = JSON.parse(readFileSync(new URL('./navigation-2026-12-14.json', import.meta.url), 'utf8'));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

// Only exact reviewed files are restored for the earlier, immutable release checks.
export function restoreNavigationIfCurrent(path, bytes) {
  bytes = restoreMovementIfCurrent(path, bytes);
  const file = navigationDelta.files.find(item => item.path === path);
  if (!file || sha(bytes) !== file.afterSha256) return bytes;
  let value = bytes;
  for (const {offset, before, after} of [...file.replacements].reverse()) {
    const end = offset + Buffer.byteLength(after);
    assert.deepEqual(value.subarray(offset, end), Buffer.from(after), path);
    value = Buffer.concat([value.subarray(0, offset), Buffer.from(before), value.subarray(end)]);
  }
  assert.equal(sha(value), file.beforeSha256, 'Restore f93eb02 exactly: ' + path);
  return value;
}
