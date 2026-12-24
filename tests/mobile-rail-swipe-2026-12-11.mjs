import {restoreNavigationIfCurrent} from './navigation-2026-12-14.mjs';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

/** Owner-reported fault of 2026-12-11: jerky sideways finger swipe on the mobile page rails. */
export const railSwipeDelta = JSON.parse(readFileSync(new URL('./mobile-rail-swipe-2026-12-11.json', import.meta.url), 'utf8'));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

/** Earlier guards call this first, so each still sees the bytes it recorded. */
export function restoreRailSwipeIfCurrent(path, bytes) {
  bytes = restoreNavigationIfCurrent(path, bytes);
  const file = railSwipeDelta.files.find(item => item.path === path && item.afterSha256 === sha(bytes));
  return file ? Buffer.from(file.before, 'base64') : bytes;
}
