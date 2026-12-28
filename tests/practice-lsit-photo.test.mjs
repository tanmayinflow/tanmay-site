import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

test('Practice renders only the L-sit photo in monochrome, keeping the copper field and both shadows', () => {
  const css = readFileSync(new URL('../src/components/practice-lsit-photo.css', import.meta.url), 'utf8');
  const photo = css.match(/\.practice-lsit \.practice-lsit-crop img\s*\{([^}]+)\}/)[1];
  const field = css.match(/\.practice-lsit-earth\s*\{([^}]+)\}/)[1];
  assert.match(photo, /filter:\s*grayscale\(1\) brightness\(1\.04\)\s+drop-shadow\(/);
  assert.equal(photo.match(/drop-shadow\(/g).length, 2);
  assert.match(field, /field-earth\.webp/);
  assert.doesNotMatch(css.replace(photo, ''), /grayscale\(/);
});
