import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const movementDelta = JSON.parse(readFileSync(new URL('./movement-2026-12-24.json', import.meta.url), 'utf8'));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

// Only exact reviewed files are restored for the earlier, immutable release checks.
export function restoreMovementIfCurrent(path, bytes) {
  const file = movementDelta.files.find(item => item.path === path);
  if (!file || sha(bytes) !== file.afterSha256) return bytes;
  let value = bytes;
  for (const {offset, before, after} of [...file.replacements].reverse()) {
    const end = offset + Buffer.byteLength(after);
    assert.deepEqual(value.subarray(offset, end), Buffer.from(after), path);
    value = Buffer.concat([value.subarray(0, offset), Buffer.from(before), value.subarray(end)]);
  }
  assert.equal(sha(value), file.beforeSha256, 'Restore e24b05a exactly: ' + path);
  return value;
}
