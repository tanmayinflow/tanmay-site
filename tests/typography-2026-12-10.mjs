import {restoreOwnerCopyIfCurrent} from './owner-copy-2026-12-11.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

/** Owner-approved web typography of 2026-12-10: Alegreya and Alegreya Sans. */
export const typographyDelta = JSON.parse(readFileSync(new URL('./typography-2026-12-10.json', import.meta.url), 'utf8'));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

/** Reverse the approved change in one file and prove the published bytes come back. */
export function withoutTypography(path, bytes) {
  const file = typographyDelta.files.find(item => item.path === path);
  assert.ok(file, 'Not part of the approved web typography: ' + path);
  assert.equal(sha(bytes), file.afterSha256, 'Exact approved web typography: ' + path);
  let value = bytes;
  for (const change of [...file.replacements].reverse()) {
    const after = Buffer.from(change.after);
    assert.deepEqual(value.subarray(change.offset, change.offset + after.length), after, path);
    value = Buffer.concat([value.subarray(0, change.offset), Buffer.from(change.before), value.subarray(change.offset + after.length)]);
  }
  assert.equal(sha(value), file.beforeSha256, 'Published bcbf4f3 restored byte for byte: ' + path);
  return value;
}

/** Earlier guards call this first, so each still sees the bytes it recorded. */
export function restoreTypographyIfCurrent(path, bytes) {
  bytes = restoreOwnerCopyIfCurrent(path, bytes);
  const file = typographyDelta.files.find(item => item.path === path);
  return file && sha(bytes) === file.afterSha256 ? withoutTypography(path, bytes) : bytes;
}
