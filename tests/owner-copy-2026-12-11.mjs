import {restoreRailSwipeIfCurrent} from './mobile-rail-swipe-2026-12-11.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

/** Owner-requested wording of 2026-12-11: "ponese" replaces "podrží" in one Czech benefit line. */
export const ownerCopyDelta = JSON.parse(readFileSync(new URL('./owner-copy-2026-12-11.json', import.meta.url), 'utf8'));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

/** Earlier guards call this first, so each still sees the bytes it recorded. */
export function restoreOwnerCopyIfCurrent(path, bytes) {
  bytes = restoreRailSwipeIfCurrent(path, bytes);
  const file = ownerCopyDelta.files.find(item => item.path === path);
  if (!file || sha(bytes) !== file.afterSha256) return bytes;
  let value = bytes;
  for (const change of [...file.replacements].reverse()) {
    const after = Buffer.from(change.after);
    assert.deepEqual(value.subarray(change.offset, change.offset + after.length), after, path);
    value = Buffer.concat([value.subarray(0, change.offset), Buffer.from(change.before), value.subarray(change.offset + after.length)]);
  }
  assert.equal(sha(value), file.beforeSha256, 'Published 61dfd36 restored byte for byte: ' + path);
  return value;
}
