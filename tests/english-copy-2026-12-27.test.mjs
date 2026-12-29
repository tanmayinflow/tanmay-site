import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { digest, englishDelta, readCzechRelease, restoreEnglishIfCurrent } from './english-copy-2026-12-27.mjs';
import { introChanges, restoreIntroIfCurrent } from './practice-intro-2026-12-28.mjs';

const url = file => new URL('../' + file, import.meta.url);
const source = path => restoreIntroIfCurrent(path, readFileSync(url(path))).toString('utf8');
const previous = path => readCzechRelease(url(path), 'utf8');
function parseCopy(read) {
  return JSON.parse(read('src/preview-copy.ts').split('export const previewCopy = ')[1].split(' as const;')[0]);
}
function parsePage(read, name) {
  return JSON.parse(read('src/mobile/approved-content.ts').split('export const ' + name + ' = ')[1].split(' as const;')[0]);
}
const data = parseCopy(source);
const pages = parsePage(source, 'approved');
const lists = parsePage(source, 'approvedLists');

test('only the recorded Czech and English changes are applied after the 27 December release', () => {
  for (const [path, change] of Object.entries(introChanges)) {
    const bytes = readFileSync(url(path));
    assert.equal(digest(bytes), change.sha, path);
    for (const { after } of change.edits) assert.ok(bytes.includes(after), path);
    const extra = Buffer.concat([bytes, Buffer.from('!')]);
    assert.equal(restoreIntroIfCurrent(path, extra), extra);
  }
});

test('localisation matches the reviewed changes and reconstructs the December 27 public release exactly', () => {
  assert.equal(englishDelta.baseline, 'ef40a690920c090ee7d891c6ec5324cf8e34e983');
  for (const change of englishDelta.files) {
    const bytes = restoreIntroIfCurrent(change.path, readFileSync(url(change.path)));
    assert.equal(digest(bytes), change.after, change.path);
    assert.equal(digest(restoreEnglishIfCurrent(change.path, bytes)), change.before, change.path);
    const unknown = Buffer.concat([bytes, Buffer.from('!')]);
    assert.equal(restoreEnglishIfCurrent(change.path, unknown), unknown);
  }
});

test('all Czech preview fields, FAQ targets, story, practice and list copy stay intact', () => {
  const cz = v => {
    if (Array.isArray(v)) return typeof v[0] === 'string' || (v[0] && 'paragraphs' in Object(v[0])) || (v[0] && 'question' in Object(v[0]) && !('id' in Object(v[0]))) ? v[0] : v.map(cz);
    if (v && typeof v === 'object') return 'cs' in v ? v.cs : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cz(x)]));
    return v;
  };
  assert.deepEqual(cz(data), cz(parseCopy(previous)));
  const old = parsePage(previous, 'approved');
  for (const [k, entries] of Object.entries(pages)) assert.deepEqual(entries.map(row => row[0]), old[k].map(row => row[0]), k);
  const oldLists = parsePage(previous, 'approvedLists');
  for (const [page, groups] of Object.entries(lists)) {
    for (const [key, entries] of Object.entries(groups)) {
      const firstHalf = row => row.slice(0, Math.ceil(row.length / 2));
      assert.deepEqual(entries.map(firstHalf), oldLists[page][key].map(firstHalf), key);
    }
  }
});

test('English calls, email and FAQ use the same booking destinations and order as Czech', async () => {
  const moduleSource = ts.transpileModule(source('src/preview-copy.ts'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  }).outputText.replace('"./site.js"', JSON.stringify(url('src/site.js').href));
  const live = await import('data:text/javascript;base64,' + Buffer.from(moduleSource).toString('base64'));
  const questions = live.previewFaq('en');
  assert.equal(questions.length, 12);
  assert.deepEqual(questions.map(q => q.id), live.previewFaq('cs').map(q => q.id));
  assert.deepEqual(questions.slice(0, 2).map(q => q.id), ['preview-single', 'preview-4']);
  assert.ok(questions.every(q => q.answer[1].length > 65 && q.label[1]));
  assert.equal(questions.at(-1).target, 'prices');
  const message = first => new URL(live.previewWhatsApp('en', first)).searchParams.get('text');
  assert.match(message(false), /20-minute call/);
  assert.match(message(true), /first session/);
  const email = new URL(live.previewMail('en')).searchParams;
  assert.equal(email.get('subject'), 'Training enquiry');
  assert.equal(email.get('body'), 'Hi Kryštof,\r\n\r\n');
  assert.doesNotMatch(JSON.stringify(data), /15[ -]min|cheerleader|3 reasons it hasn/);
});

test('English home and offer carry the new invitation, personal voice, week and terms', () => {
  assert.equal(data.homeTitle[1].split('\n')[0], data.workTitle[1].split('\n')[0]);
  assert.equal(data.wants[0][1], 'At home.');
  assert.equal(data.reviewLead[1], '');
  assert.equal(data.bio[1].split('\n\n').length, 3);
  assert.equal(data.forItems.length, 6);
  assert.match(data.needsClose[1], /Myself, a little less so/);
  assert.equal(data.startItems.length, 4);
  assert.equal(data.week[1].paragraphs.length, 3);
  assert.match(data.week[1].paragraphs[1][0], /Thursday and Saturday/);
  assert.match(data.why[1].question, /four weeks/);
  assert.match(data.terms.en.details, /one month/);
  assert.match(data.terms.en.invitation, /get to know you/);
  assert.match(pages.PageSpoluprace[32][1], /favourite exercise/);
});

test('27 December baseline retains its English story, practice examples and original closing', () => {
  const {PagePribeh: story, PagePraxe: practice} = pages;
  assert.match(story[1][1], /my own two feet/);
  assert.equal(story[20][1], '');
  for (const i of [13, 15, 17, 19]) assert.equal(story[i][1].split('\n\n').length, 2);
  assert.match(lists.PagePribeh.approach[0][4], /one pull-up/);
  assert.equal(lists.PagePraxe.session.length, 4);
  assert.match(practice[31][1], /argument/);
  assert.equal(practice[35][1].split('\n\n').length, 3);
  assert.match(practice[35][1], /on your own/);
  assert.match(source('src/mobile/MobilePractice.tsx'), /three clean reps/);
  assert.match(source('src/mobile/PreviewDetails.tsx'), /muscle-up/);
});

test('current English home and practice reflect the five answers, three anchors and one-session invitation', () => {
  const live = path => readFileSync(url(path), 'utf8');
  const home = parseCopy(live);
  const {PagePraxe: practice, PagePribeh: story} = parsePage(live, 'approved');
  const {anchors} = parsePage(live, 'approvedLists').PagePraxe;
  const renderer = live('src/mobile/MobilePracticeAnchors.tsx');
  const definition = live('src/mobile/MobilePractice.tsx');
  assert.equal(home.wants[3][1], 'Moving for the sheer joy of it.');
  assert.equal(home.benefitsTitle[1], 'How can you tell your training is working?');
  assert.deepEqual(home.benefits.map(([heading]) => heading[1]), [
    'You lose weight, get stronger and like what you see.',
    'You’ve got a strong body you can count on.',
    'You have more energy throughout the day.',
    'At seventy, you still move with ease.',
    'You feel free in your own skin.',
  ]);
  assert.match(home.benefits[1][1][1], /bus.*shopping.*child.*back/);
  assert.match(story[10][1], /your mind is where your body is/);
  assert.doesNotMatch(practice[2][1], /guilt|lying on your back/i);
  assert.ok(definition.includes("copy('PagePraxe', 6, lang).split('\\n\\n')"));
  assert.deepEqual([6, 14, 35].map(i => practice[i][1].split('\n\n').length), [2, 2, 2]);
  assert.equal(practice[15][1].split('\n').length, 2);
  assert.deepEqual(anchors.map(row => row[6].split('\n\n').length), [4, 5, 7]);
  for (const row of anchors) {
    const closing = row[6].split('\n\n').at(-1);
    assert.ok(closing.endsWith('?') && renderer.includes(closing), row[5]);
  }
  assert.ok(renderer.includes('Wherever you are, you have something to come back to.'));
  assert.equal(practice[34][1], 'Let’s start with one session.');
  assert.match(practice[35][1], /Then you decide .* on your own\.$/);
});

test('the published story describes finding myself again in both languages', () => {
  const page = parsePage(file => readFileSync(url(file), 'utf8').replaceAll('\u00a0', ' '), 'approved');
  const [cs, en] = page.PagePribeh.find(([text]) => text.includes('Dva roky jsem se vracel'));
  assert.ok(cs.endsWith('Dva roky jsem se vracel k pohybu. A přitom jsem znovu nalézal sám sebe.'));
  assert.ok(en.endsWith('It took me two years to find my way back to movement. And along the way, I found myself again.'));
});
