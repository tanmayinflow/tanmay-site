import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { restoreIntroIfCurrent } from './practice-intro-2026-12-28.mjs';

export const englishDelta = JSON.parse(readFileSync(new URL('./english-copy-2026-12-27.json', import.meta.url), 'utf8'));
export const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const root = fileURLToPath(new URL('../', import.meta.url));

// Restore only byte-exact matches. Unreviewed changes must reach the older locks untouched.
export function restoreEnglishIfCurrent(path, bytes) {
  bytes = restoreIntroIfCurrent(path, bytes);
  const change = englishDelta.files.find(item => item.path === path);
  if (!change || digest(bytes) !== change.after) return bytes;
  const chunks = [];
  let last = 0;
  for (const [start, end, text] of change.restore) {
    assert.ok(last <= start && start <= end && end <= bytes.length, path);
    chunks.push(bytes.subarray(last, start), Buffer.from(text));
    last = end;
  }
  const restored = Buffer.concat([...chunks, bytes.subarray(last)]);
  assert.equal(digest(restored), change.before, path);
  return restored;
}

export function readCzechRelease(url, encoding) {
  const file = relative(root, fileURLToPath(url)).replaceAll('\\', '/');
  const bytes = restoreEnglishIfCurrent(file, readFileSync(url));
  return encoding ? bytes.toString(encoding) : bytes;
}
