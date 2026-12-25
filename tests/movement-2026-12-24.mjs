import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const movementDelta = JSON.parse(readFileSync(new URL('./movement-2026-12-24.json', import.meta.url), 'utf8'));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

// The December 25 correction keeps only the two home lines. Preserve both
// reviewed versions for the existing exact-byte checks against e24b05a.
export const homeOnly = [
  {
    "path": "src/App.tsx",
    "sha": "79c81b4d02e7c04d09576334a98643677f2fb2df426d9f76dbaa587e794b3171",
    "changes": [
      [
        "c(p.homeTitle).split(/(?<=\\.) (?=A |And )/)",
        "c(p.homeTitle).split('\\n')"
      ]
    ]
  },
  {
    "path": "src/mobile/MobileShared.tsx",
    "sha": "d40060f4612335b5bfd31f911f4993045132f9854db85427173db24cceb5fe52",
    "changes": [
      [
        "previewText(p.homeTitle,lang).split(/(?<=\\.) (?=A |And )/)",
        "previewText(p.homeTitle,lang).split('\\n')"
      ]
    ]
  },
  {
    "path": "src/preview-copy.ts",
    "sha": "69ae36b7461b2e46bded4b2659a9c91d1dc4b0b80c0101c8f65199f61b475771",
    "changes": [
      [
        "Zesílíš. Zhubneš. A tentokrát vydržíš.",
        "Stůj při svém těle.\\nPro radost z pohybu, rovnováhu a zdraví."
      ],
      [
        "You’ll get stronger. You’ll lose fat. And this time it’ll last.",
        "Be on your body’s side.\\nFor the joy of movement, balance and health."
      ]
    ]
  }
];

export function restoreMovementIfCurrent(path, bytes) {
  const file = movementDelta.files.find(item => item.path === path);
  if (!file) return bytes;
  const hash = sha(bytes);
  const correction = homeOnly.find(item => item.path === path && item.sha === hash);
  if (correction) {
    let source = bytes.toString('utf8');
    for (const [before, after] of correction.changes) {
      assert.equal(source.split(after).length, 2, path);
      source = source.replace(after, before);
    }
    const restored = Buffer.from(source);
    assert.equal(sha(restored), file.beforeSha256, path);
    return restored;
  }
  if (hash !== file.afterSha256) return bytes;
  let value = bytes;
  for (const {offset, before, after} of [...file.replacements].reverse()) {
    const end = offset + Buffer.byteLength(after);
    assert.deepEqual(value.subarray(offset, end), Buffer.from(after), path);
    value = Buffer.concat([value.subarray(0, offset), Buffer.from(before), value.subarray(end)]);
  }
  assert.equal(sha(value), file.beforeSha256, 'Restore e24b05a exactly: ' + path);
  return value;
}
