import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { focusSection } from '../src/runtime-navigation.js';
import { navigationDelta, restoreNavigationIfCurrent } from './navigation-2026-12-14.mjs';

test('navigation review restores the published sources exactly and does not mask unrelated edits', () => {
  assert.equal(navigationDelta.baseline, 'f93eb02b886ee836dc049f0b1729e2e70064a95d');
  assert.deepEqual(navigationDelta.files.map(file => file.path), [
    'src/App.tsx',
    'src/components/HomeReferences.tsx',
    'src/components/story-page-scroll.ts',
    'src/desktop/ResponsiveWork.tsx',
    'src/mobile/MobileCollaborationPreview.tsx',
    'src/mobile/MobileStoryCard.tsx',
    'src/mobile/PreviewDetails.tsx',
    'src/mobile/approved-content.ts',
    'src/mobile/mobile-m5.css',
    'src/mobile/preview-approved-content.ts',
    'src/mobile/preview-mobile-scroll.ts',
    'src/mobile/useCircularRail.ts',
    'src/preview-copy.ts',
    'src/preview-v3.css',
    'src/runtime-navigation.js',
  ]);
  for (const file of navigationDelta.files) {
    const current = readFileSync(new URL('../' + file.path, import.meta.url));
    const restored = restoreNavigationIfCurrent(file.path, current);
    assert.equal(createHash('sha256').update(restored).digest('hex'), file.beforeSha256, file.path);
    const changed = Buffer.concat([current, Buffer.from(' ')]);
    assert.equal(restoreNavigationIfCurrent(file.path, changed), changed, file.path);
  }
});

function focusable(tabindex) {
  const attrs = new Map(tabindex == null ? [] : [['tabindex', tabindex]]);
  return {
    attrs,
    hasAttribute: key => attrs.has(key),
    setAttribute: (key, value) => attrs.set(key, value),
    removeAttribute: key => attrs.delete(key),
    focus(options) { this.focusOptions = options; },
    addEventListener(event, callback, options) {
      assert.equal(event, 'blur');
      assert.equal(options.once, true);
      this.blur = callback;
    },
  };
}

test('skipping navigation focuses the first heading without a second scroll or a permanent tab stop', () => {
  const title = focusable();
  const booking = focusable();
  const main = {
    matches: selector => selector.split(/,\s*/).includes('main'),
    querySelector: selector => selector === 'h1,h2' ? title : booking,
  };
  focusSection(main);
  assert.deepEqual(title.focusOptions, {preventScroll: true});
  assert.equal(booking.focusOptions, undefined);
  assert.equal(title.attrs.get('tabindex'), '-1');
  title.blur();
  assert.equal(title.attrs.has('tabindex'), false);
});

test('a section with no heading keeps its existing tab order', () => {
  const section = Object.assign(focusable('0'), {
    matches: selector => selector.split(/,\s*/).includes('section'),
    querySelector: () => null,
  });
  focusSection(section);
  assert.deepEqual(section.focusOptions, {preventScroll: true});
  assert.equal(section.attrs.get('tabindex'), '0');
  assert.equal(section.blur, undefined);
});
