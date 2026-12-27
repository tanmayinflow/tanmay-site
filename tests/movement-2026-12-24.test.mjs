import test from 'node:test';
import assert from 'node:assert/strict';
import { readCzechRelease } from './english-copy-2026-12-27.mjs';
// Historical assertions below describe the bilingual site just before localisation.
// The current tree and Czech parity are tested in english-copy-2026-12-27.test.mjs.
import { createHash } from 'node:crypto';
import { homeOnly, movementDelta, reviewedFiles, restoreMovementIfCurrent } from './movement-2026-12-24.mjs';

test('movement copy restores only the approved changes to the navigation baseline', () => {
  assert.equal(movementDelta.baseline, 'e24b05ae3a1766ba4be4f5a63fe47cc48312c99f');
  assert.deepEqual(movementDelta.files.map(file => file.path), [
    'src/App.tsx',
    'src/mobile/MobileAbout.tsx',
    'src/mobile/MobileHomePreview.tsx',
    'src/mobile/MobileShared.tsx',
    'src/mobile/PreviewDetails.tsx',
    'src/preview-copy.ts',
    'src/preview-v3.css',
    'src/site.js',
  ]);
  const hash = bytes => createHash('sha256').update(bytes).digest('hex');
  for (const file of reviewedFiles) {
    const current = readCzechRelease(new URL('../' + file.path, import.meta.url));
    const edit = homeOnly.find(entry => entry.path === file.path);
    assert.equal(hash(current), edit?.sha ?? file.beforeSha256, file.path);
    assert.equal(hash(restoreMovementIfCurrent(file.path, current)), file.beforeSha256, file.path);
    const changed = Buffer.concat([current, Buffer.from(' ')]);
    assert.equal(restoreMovementIfCurrent(file.path, changed), changed, file.path);
  }
});

test('home opening keeps the approved lines, scoped call invitation and original stylesheets', () => {
  assert.deepEqual(homeOnly.map(edit => edit.path), [
    'src/App.tsx', 'src/mobile/MobileShared.tsx', 'src/preview-copy.ts', 'src/mobile/MobileHomePreview.tsx',
    'src/mobile/PreviewDetails.tsx', 'src/components/PreviewReading.tsx', 'src/mobile/PreviewMotion.tsx',
    'src/components/HomeReferences.tsx', 'src/mobile/MobileReviews.tsx',
    'src/mobile/MobileCollaborationPreview.tsx', 'src/desktop/ResponsiveHomeAbout.tsx',
    'src/desktop/ResponsiveWork.tsx', 'src/mobile/approved-content.ts', 'src/preview-v3.css',
    'src/site.js', 'src/mobile/MobileSite.tsx',
    'src/components/CollaborationFaq.tsx', 'src/mobile/MobileCollaborationFaq.tsx',
    'src/components/collaboration-pricing.data.ts', 'src/components/CollaborationPricing.tsx',
    'src/components/collaboration-pricing.css', 'src/mobile/MobileAbout.tsx',
    'src/mobile/MobileStoryTimeline.tsx', 'src/mobile/MobilePractice.tsx', 'src/mobile/MobilePracticeAnchors.tsx',
  ]);
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const title = JSON.parse(copy.match(/"homeTitle":\s*(\[[^\]]+\])/)[1]);
  assert.deepEqual(title, [
    'Stůj při svém těle.\nPro radost z pohybu, rovnováhu a zdraví.',
    'Be on your body’s side.\nFor the joy of movement, balance and health.',
  ]);
  const pair = key => JSON.parse(copy.match(new RegExp('"' + key + '":\\s*(\\[[^\\]]+\\])'))[1]);
  assert.equal(pair('micro')[0], 'Máš konkrétní cíl, nebo se jen chceš víc hýbat? Společně vymyslíme, čím začít.');
  assert.deepEqual(pair('homeCta'), ['Domluv si úvodní hovor zdarma', pair('cta')[1]]);
  assert.deepEqual(pair('homeCtaNote'), ['20 minut · Nezávazně', '']);
  assert.equal(pair('cta')[0], 'Domluv si 20 minut zdarma');
  assert.deepEqual(pair('comparisonFrom'), ['Co možná znáš', 'Old way']);
  assert.deepEqual(pair('comparisonTo'), ['Kam spolu míříme', 'New practice']);
  for (const edit of homeOnly.slice(0, 2)) {
    const [before, after] = edit.changes[0];
    assert.equal(after, before.split('.split(')[0] + ".split('\\n')");
  }
});

test('the comparison has three approved pairs and the selected Czech closing line', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const pairs = JSON.parse(copy.split('"oldWays":')[1].split('"oldClose":')[0].trim().replace(/,$/, ''));
  assert.deepEqual(pairs.map(([from, to]) => [from[0], to[0]]), [
    ['Znám spoustu cviků, ale nevím, které si vybrat.', 'Vím, co cvičím, proč a jak mi to pomáhá.'],
    ['Cvičím podle plánu, i když mi něco nesedí.', 'Rozumím svému tělu a poznám, kdy přidat a kdy ubrat.'],
    ['Do cvičení se musím pořád nutit.', 'Pohyb mě baví a přirozeně patří do mého života.'],
  ]);
  assert.ok(copy.includes('Přeju ti, aby se z „ještě musím cvičit“ stalo „konečně si můžu zacvičit“.'));
  assert.ok(copy.includes('A plan that only works on good days wastes your energy and time.'));
});

test('home benefits open with the selected Czech question, five cards and closing line, preserving English', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"benefitsTitle":'), copy.indexOf('"howTitle":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.benefitsTitle, ['Jak poznáš, že trénink funguje?', 'What will you get?']);
  assert.equal(section.benefits.length, 5);
  assert.deepEqual(section.benefits[0], [
    ['Zhubnout, zesílit a líbit se sobě.', 'You’ll lose fat and firm up.'],
    ['Cítit se dobře ve svém těle. V oblečení i bez něj.', 'In the mirror you’ll finally see the body of your dreams.'],
  ]);
  assert.deepEqual(section.benefits[1], [
    ['Silné tělo, na které je spoleh.', 'A strong, reliable body that doesn’t hurt.'],
    ['Doběhneš autobus. Vyneseš nákup do pátého patra bez funění a zvedneš dítě do náruče bez obav, co na to záda.', 'You’ll catch the bus. Shopping bags, a child in your arms, five flights of stairs, all without gasping.'],
  ]);
  assert.deepEqual(section.benefits[2], [
    ['Víc energie na celý den.', 'More energy.'],
    ['Ráno vstaneš svěží a večer ti zbyde síla na sebe i na své lidi.', 'You wake up fresh and still have strength in the evening for your people and yourself.'],
  ]);
  assert.deepEqual(section.benefits[3], [
    ['Hýbat se lehce i v sedmdesáti.', 'You’ll move easily at seventy.'],
    ['Chodit po horách, tančit, hrát si s vnoučaty a pořád objevovat, co všechno tvoje tělo dokáže.', 'All-round training and strength are your insurance for a long life.'],
  ]);
  assert.deepEqual(section.benefits[4], [
    ['Cítit se svobodně ve svém těle.', 'Confidence and vitality.'],
    ['Méně přemýšlet nad tím, jak u pohybu vypadáš, a víc si užívat, jak se při něm cítíš.', 'You stop worrying about what others think and find your own worth.'],
  ]);
  assert.deepEqual(section.benefitsClose, [
    'Pohyb je způsob, jak říct ano. Výletu, tanci, dobrodružství i obyčejnému dni.',
    'You’ll start for the body. You’ll stay because you’ll fall in love with your body and with movement.',
  ]);
});

test('home keeps the process heading and the selected Czech first two steps without changing English', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"howTitle":'), copy.indexOf('"workSteps":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.howTitle, ['Jak to funguje?', 'How does it work?']);
  assert.equal(section.steps.length, 3);
  assert.deepEqual(section.steps[0], [
    ['Úvodní hovor zdarma.', 'Free 20 minutes.'],
    ['Za 20 minut si ujasníme, co potřebuješ, jak ti můžu pomoct a jaký první krok ti dává smysl.', 'We find 3 reasons it hasn’t worked yet. You leave with a clear decision.'],
  ]);
  assert.deepEqual(section.steps[1], [
    ['První trénink.', 'First session.'],
    ['Za 60 minut budeš vědět, co cvičit, jak a proč. Společně si stanovíme cíl a sestavím ti plán na míru.', '60 minutes. We test where you are, set the goal and you get a training plan made for you.'],
  ]);
});

test('Czech reviews use the selected heading without a lead and keep both English strings', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"reviewTitle":'), copy.indexOf('"aboutTitle":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.reviewTitle, ['Jaké to je trénovat se mnou?', 'What do clients say about me?']);
  assert.deepEqual(section.reviewLead, ['', 'Most often: wanting to come back, and more energy.']);
});

test('the coach introduction keeps the chosen Czech line and original English', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"cheer":'), copy.indexOf('"live":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.cheer, [
    'Někdy tě hecnu, jindy tě přibrzdím. A když se ti něco povede poprvé, těžko říct, kdo z nás má větší radost.',
    'In training I’m your personal cheerleader and a friend on equal terms. I root for you, push you on and celebrate every bit of your progress.',
  ]);
});

test('the coach bio preserves the three Czech paragraphs and the original English', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"bio":'), copy.indexOf('"cheer":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.bio[0].split('\n\n'), [
    'Znám i radost, když se ti něco povede znovu.',
    'Po těžké nehodě jsem strávil rok na vozíku. Návrat k pohybu mi trval dva roky. Znovu jsem se učil vnímat své tělo, důvěřovat mu a mít radost i z malých pokroků.',
    'Dnes se trénování věnuju naplno. Rok jsem vedl studio jako hlavní trenér a pracoval jsem už s více než stovkou lidí.',
  ]);
  assert.equal(section.bio[1], 'I’m Kryštof. Movement was what I always relied on. Then came a serious accident. I spent a year in a wheelchair, and my recovery took two years. Only after that did I become a full-time trainer. Now I understand why health and this body are the most precious things and a clear priority. I ran a studio for a year as head trainer. In total I have trained more than 100 people. The accident isn’t my qualification. It explains why I take this work seriously.');
});

test('the coach story link uses the short Czech label and retains English', () => {
  const details = readCzechRelease(new URL('../src/mobile/PreviewDetails.tsx', import.meta.url), 'utf8');
  assert.ok(details.includes("qualification:['Můj příběh a vzdělání','My full accredited education and personal story']"));
});

test('the first-step invitation keeps both approved Czech lines and the existing English', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"closingTitle":'), copy.indexOf('"closingMicro":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.closingTitle, ['A co chceš zvládnout ty?', 'Want to start before you say “from Monday” again?']);
  assert.deepEqual(section.closingLead, [
    'Na prvním tréninku v Praze nebo online si za 60 minut vyzkoušíš, co ti sedí, a sestavím ti plán na míru.',
    'Book your first session in Prague or online. In 60 minutes you know where you are, and you have a goal and a plan made for you.',
  ]);
});

test('closing actions use dedicated call and email labels on both layouts', () => {
  const details = readCzechRelease(new URL('../src/mobile/PreviewDetails.tsx', import.meta.url), 'utf8');
  assert.ok(details.includes("workClosingLead:['Třeba první muscle-up. Nebo se na cvičení zase těšit. Na první hodině v Praze nebo online společně zjistíme, kde začít.',previewCopy.closingLead[1]]"));
  assert.ok(details.includes("firstCta:['Chci první trénink','I want my first session']"));
  assert.ok(details.includes("closingCallCta:['Hovor zdarma · 20 min',previewCopy.cta[1]]"));
  assert.ok(details.includes("closingEmailCta:['Napiš e-mail','Send an email']"));
  for (const file of ['App.tsx', 'mobile/MobileShared.tsx']) {
    const source = readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
    for (const key of ['collaboration ? p.workClosingLead : p.closingLead', 'p.closingCallCta', 'p.closingEmailCta']) assert.equal(source.split(key).length, 2);
  }
});

test('the first session WhatsApp draft is ready to send in Czech and unchanged in English', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"firstMessage":'), copy.indexOf('} as const;')) + '}');
  assert.deepEqual(section.firstMessage, [
    'Ahoj Kryštofe, chci si s tebou domluvit první trénink. Kdy máš volno?',
    "Hi Kryštof, I’d like to book my first session (60 minutes).\n\nWhat I want to achieve:\n\nWhere I want to train (Prague / online):\n\nWhen suits me:",
  ]);
});

test('the Czech inquiry email opens with just a greeting and leaves the WhatsApp call separate', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"emailMessage":'), copy.indexOf('} as const;')) + '}');
  assert.equal(section.callMessage[0], 'Ahoj Kryštofe, zajímá mě, jak by mohla vypadat naše spolupráce. Kdy si můžeme na 20 minut zavolat?');
  assert.equal(section.callMessage[1], "Hi Kryštof, I’d like to book the free 20 minutes.\n\nWhat I want to achieve:\n\nWhere I want to train (Prague / online):\n\nWhen suits me:");
  assert.equal(section.emailMessage[0], "Ahoj Kryštofe,\r\n\r\n");
  assert.equal(section.emailMessage[1], section.callMessage[1]);
  assert.ok(copy.includes('encodeURIComponent(lang === "en" ? "Free 20 minutes" : "Dotaz ke spolupráci")'));
  assert.ok(copy.includes('first ? previewCopy.firstMessage : previewCopy.callMessage'));
  assert.ok(copy.includes('previewText(previewCopy.emailMessage,lang)'));
});

test('the client strip shares the short Czech wording without renaming the navigation link', () => {
  const details = readCzechRelease(new URL('../src/mobile/PreviewDetails.tsx', import.meta.url), 'utf8');
  for (const line of ['Už spolu trénujeme?', 'Tvůj plán, termíny a pokroky na jednom místě.', 'Vstoupit do aplikace']) {
    assert.ok(details.includes(line));
  }
  const desktop = readCzechRelease(new URL('../src/App.tsx', import.meta.url), 'utf8');
  assert.ok(desktop.includes('label = L("Vstup pro klienty", "Client login")'));
  assert.ok(desktop.includes('<ClientEntry label={L(p.clientStripCs.action, "Client login")} />'));
  const mobile = readCzechRelease(new URL('../src/mobile/MobileShared.tsx', import.meta.url), 'utf8');
  assert.ok(mobile.includes("lang==='cs'?p.clientStripCs:undefined"));
});

test('the Collaboration opening keeps the Czech slogan on two lines and preserves the English offer', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"workKicker":'), copy.indexOf('"needsTitle":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.workTitle, [
    "Stůj při svém těle.\nJá budu stát při tobě.",
    "In 4 weeks you’ll be stronger, firmer and done with starting over on Monday.",
  ]);
  assert.deepEqual(section.workLead, [
    "Během čtyř týdnů společně najdeme způsob, jak trénovat, aby tě pohyb bavil, posiloval a přirozeně zapadl do tvého života.",
    "No hours in the gym, no crash diets. You just show up, I lead the rest.",
  ]);
  assert.deepEqual(section.workKicker, [
    "Start 4 týdny · Osobní trénink v Praze i online",
    "4-Week Start · personal training Prague and online",
  ]);
});

test('the Collaboration journey uses the two approved first-person answers on both layouts', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"needsTitle":'), copy.indexOf('"barriersTitle":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.nowTitle, ['Kde jsem teď', 'Now']);
  assert.deepEqual(section.destinationTitle, ['Kam chci dojít', 'Where you want to be']);
  assert.equal(section.now[0], 'Vím, že mi pohyb dělá dobře. Přesto je to často první věc, kterou ve svém životě odsunu, když toho mám moc.');
  assert.equal(section.destination[0], 'Chci mít víc síly, cítit se dobře ve svém těle a mít z pohybu takovou radost, že si na něj čas přirozeně najdu.');
  for (const file of ['mobile/MobileCollaborationPreview.tsx', 'desktop/ResponsiveWork.tsx']) {
    const view = readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
    for (const key of ['now', 'destination']) assert.ok(view.includes('<h3>{c(p.' + key + 'Title)}</h3><p>{c(p.' + key + ')}</p>'));
  }
});

test('the Collaboration cards and closing use the approved Czech exchanges on both layouts', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"barriersTitle":'), copy.indexOf('"forTitle":')).trim().slice(0, -1) + '}');
  assert.equal(section.barriersTitle[0], 'Co mezi tím stojí?');
  assert.deepEqual(section.barriers.map(card => card.map(pair => pair[0].replace(/\s+/gu, ' '))), [
    [
      'V mobilu mám uloženou spoustu cviků. Stejně nevím, co cvičit.',
      'Klidně mi je ukaž. Společně vybereme ty, které ti dávají smysl, vyzkoušíme je a poskládáme z nich tvůj trénink.',
    ],
    [
      'Někdy mám na sebe sotva deset minut. Má to vůbec cenu?',
      'Má. Někdy ti dá víc deset minut, kdy si hlídáš techniku, než hodina, kdy už hlídáš jen čas.',
    ],
    [
      'Pořád dokola počítat opakování? To mě nebaví.',
      'Tak si sedneme na zem. A teď schválně, kolika různými způsoby se dokážeme zvednout? I takhle může vypadat trénink.',
    ],
  ]);
  assert.equal(section.needsClose[0], 'Beru tvoje cíle vážně.\nSám sebe o něco míň.');
  const details = readCzechRelease(new URL('../src/mobile/PreviewDetails.tsx', import.meta.url), 'utf8');
  assert.ok(details.includes('needsClose:[previewCopy.needsClose[0],'));
});

test('the Czech Collaboration invitation keeps six statements, the coach’s reply and the bold closing', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"forTitle":'), copy.indexOf('"notFor":')).trim().slice(0, -1) + '}');
  const lines = [section.forTitle, ...section.forItems, section.forReply, section.forClose];
  assert.deepEqual(lines.map(([cs]) => cs.replace(/\s+/gu, ' ')), [
    'Klidně mi hned na začátku řekni…',
    'Chci se prostě líbit sám sobě.',
    'Potřebuju, aby mě někdo občas trochu dokopal.',
    'Stydím se cvičit před ostatními.',
    'Chci z tréninku odcházet s energií. Ještě mám plány na večer.',
    'Chci si umět dopřát odpočinek bez výčitek.',
    'Už jsem začínal tolikrát, že si moc nevěřím.',
    'Na tréninku ti řeknu, co vidím já. A stejně tak mě bude zajímat, co cítíš ty.',
    'Budu rád, když se budeš těšit na tréninky se mnou. Ještě radši, když se budeš těšit i na ty beze mě.',
  ]);
  assert.equal(section.forReply[1], '');
  assert.equal(section.forClose[1], 'Do at least two fit you? Keep reading.');
  for (const file of ['mobile/MobileCollaborationPreview.tsx', 'desktop/ResponsiveWork.tsx']) {
    const view = readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
    assert.match(view, /<\/ul>\s*\{c\(p\.forReply\) && <p>\{c\(p\.forReply\)\}<\/p>\}\s*<p><strong>\{c\(p\.forClose\)\}<\/strong><\/p>/);
  }
});

test('the Collaboration offer introduces the four hours and the plan in the coach’s app', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"startLabel":'), copy.indexOf('"startItems":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.startLabel, ['Start 4 týdny', '4-Week Start']);
  assert.equal(section.startTitle[0].replace(/\s+/gu, ' '), 'Čtyři hodinové tréninky se mnou a plán na míru v mé vlastní aplikaci. I když cvičíš sám, víš přesně, co dělat a proč.');
  assert.equal(section.startTitle[1], 'Access to your own app and your first training cycle');
});

test('the first Czech Start item invites the reader to complete the sentence', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"startItems":'), copy.indexOf('"weekTitle":')).trim().slice(0, -1) + '}');
  assert.equal(section.startItems.length, 4);
  assert.deepEqual(section.startItems[0].map(([cs, en]) => [cs.replace(/\s+/gu, ' '), en]), [
    ['Za měsíc budu mít radost, když…', 'Entry test and goal'],
    ['Konec téhle věty je na tobě. Začátek vymyslíme spolu.', 'You know where you are and where you’ll be in 4 weeks.'],
  ]);
});

test('the second Start item keeps the session count and duration with the approved Czech line', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"startItems":'), copy.indexOf('"weekTitle":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.startItems[1].map(([cs, en]) => [cs.replace(/\s+/gu, ' '), en]), [
    ['4 osobní tréninky po 60 minutách', '4 one-to-one 60-minute sessions'],
    ['Síla v těle. Klid v hlavě. Radost z pohybu.', 'Strength, technique, shape. You leave each session with energy.'],
  ]);
});

test('the third Start item describes the client’s space in the coach’s app', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"startItems":'), copy.indexOf('"weekTitle":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.startItems[2].map(([cs, en]) => [cs.replace(/\s+/gu, ' '), en]), [
    ['Moje aplikace, tvůj prostor', 'Your own client app'],
    ['Tvůj plán, ukázky cviků, pokroky i naše společné termíny na jednom místě.', 'Plan, sessions, records and practice resources in one place. You know what to do even without me.'],
  ]);
});

test('the fourth Start item uses the owner’s wording for plan adjustments', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"startItems":'), copy.indexOf('"weekTitle":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.startItems[3].map(([cs, en]) => [cs.replace(/\s+/gu, ' '), en]), [
    ['Život má občas vlastní plány', 'Adjusted to your week'],
    ['Já ti podle nich upravím ten tréninkový.', 'When the week falls apart, the plan adapts. No guilt.'],
  ]);
});

test('the example week has a question, a summary and three labelled paragraphs on both layouts', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"weekTitle":'), copy.indexOf('"why":')).trim().slice(0, -1) + '}');
  const [cs, en] = section.week;
  const normalize = text => text.replace(/\s+/gu, ' ');
  assert.deepEqual(section.weekTitle.map(normalize), ['Jak může vypadat tvůj týden?', 'What your week looks like (example):']);
  assert.equal(normalize(cs.summary), 'Hodina spolu. Dvě půlhodiny po svém.');
  assert.deepEqual(cs.paragraphs.map(row => row.map(normalize)), [
    ['V úterý ráno', 'spolu trénujeme. Zkoušíme, co ti sedí, a připravíme tě na samostatné cvičení.'],
    ['Ve čtvrtek a v sobotu', 'si najdeš půlhodinu pro sebe. V aplikaci máš všechno připravené.'],
    ['Během týdne', 'mi dáš vědět, co ti šlo, co tě bavilo a co potřebuješ.'],
  ]);
  assert.equal(en, 'Tuesday morning · 60 minutes with me. You know exactly what you’re doing and why. · Thursday and Saturday · 30 minutes from your app plan, at home, outdoors or while travelling. · Throughout the week · you log how it went. I adjust next week from that.');
  for (const file of ['mobile/MobileCollaborationPreview.tsx', 'desktop/ResponsiveWork.tsx']) {
    const view = readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
    assert.ok(view.includes('<TrainingWeek lang={lang}/>'));
  }
});

test('the three collaboration controls pair the approved Czech labels and answers with the existing English text', () => {
  const src = readCzechRelease(new URL('../src/mobile/approved-content.ts', import.meta.url), 'utf8');
  const copy = JSON.parse(src.slice(src.indexOf('{'), src.indexOf('} as const;') + 1));
  assert.deepEqual(copy.PageSpoluprace.slice(29, 35).map(([cs, en]) => [cs.replace(/\s+/gu, ' '), en]), [
    ['Já navrhnu', 'A clear plan'],
    ['Co cvičit, jak na to a proč právě teď.', 'You know what matters now and what to keep hold of.'],
    ['Ty vyzkoušíš', 'A real record'],
    ['A klidně mi řekni, že můj oblíbený cvik tvůj oblíbený nebude.', 'You record what you actually did and how your body responded.'],
    ['Společně doladíme', 'Ongoing adjustment'],
    ['Kde přidat, kde ubrat a co zkusit úplně jinak.', 'The next step comes from what actually happened, not from how the week was supposed to look.'],
  ]);
});

test('the Start offer explains four weeks with the chosen question and answer in both Czech layouts', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"why":'), copy.indexOf('"price":', copy.indexOf('"why":'))).trim().slice(0, -1) + '}');
  const [cs, en] = section.why;
  assert.equal(cs.question.replace(/\s+/gu, ' '), 'Proč 4 týdny?');
  assert.equal(cs.answer.replace(/\s+/gu, ' '), 'Na prvním tréninku poznáš, jestli ti sedím já. Za měsíc i to, jestli ti sedí náš plán.');
  assert.equal(en, 'Why 4 weeks? You will start enjoying it and see that the plan holds up even during a difficult week.');
  for (const file of ['mobile/MobileCollaborationPreview.tsx', 'desktop/ResponsiveWork.tsx']) {
    const view = readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
    assert.ok(view.includes('<StartReason lang={lang}/>'));
  }
});

test('the Start price and both WhatsApp actions are shared across layouts', () => {
  const read = path => readCzechRelease(new URL('../src/' + path, import.meta.url), 'utf8').replace(/\u00a0/g, ' ');
  const copy = read('preview-copy.ts');
  const prices = JSON.parse('{' + copy.slice(copy.indexOf('"price":'), copy.indexOf('"direct":', copy.indexOf('"price":'))).trim().slice(0, -1) + '}');
  assert.equal(prices.price[0], '4 týdny spolu za 3 200 Kč');
  assert.equal(prices.priceSmall[0], '800 Kč za hodinový trénink při předplacení. Plán a moje podpora mezi tréninky jsou v ceně.');
  const card = read('mobile/PreviewDetails.tsx').split('export function StartPrice')[1].split('export function PreviewCurveArrow')[0];
  for (const text of ['href="#cenik"', 'Celý ceník', 'previewWhatsApp(lang, true)', 'mobilePreviewCopy.firstCta', 'Stačí mi napsat na WhatsApp.', 'Nebo si nejdřív zavoláme.', 'previewWhatsApp(lang)', '20 minut zdarma a nezávazně.']) {
    assert.ok(card.includes(text), text);
  }
  assert.ok(read('mobile/MobileCollaborationPreview.tsx').includes('<StartPrice lang={lang} mobile/>'));
  assert.ok(read('desktop/ResponsiveWork.tsx').includes('<StartPrice lang={lang}/>'));
});

test('both languages use 20 minutes across headers, quick contact, FAQ, messages and metadata', () => {
  for (const path of ['App.tsx', 'site.js', 'preview-copy.ts', 'mobile/MobileShared.tsx', 'mobile/MobileSite.tsx', 'mobile/PreviewDetails.tsx']) {
    const source = readCzechRelease(new URL('../src/' + path, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /\b15[\s-]+(?:free )?min/i, path);
    assert.match(source, /\b20[\s-]+(?:free )?min/i, path);
  }
});

test('the three Czech collaboration steps use the approved text and retain their English versions', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"workSteps":'), copy.indexOf('"reviewTitle":', copy.indexOf('"workSteps":'))).trim().slice(0, -1) + '}');
  assert.deepEqual(section.workSteps[0].map(([cs, en]) => [cs.replace(/\s+/gu, ' '), en]), [
    ['Napiš mi na WhatsApp.', 'Message me on WhatsApp.'],
    ['Během 20 minut zdarma si ujasníme, co tě zatím brzdí, jak ti můžu pomoct a čím začít. Nebo si rovnou domluvíme první trénink.', 'We arrange a meeting. We find 3 reasons it hasn’t worked yet. You leave with a clear decision.'],
  ]);
  assert.deepEqual(section.workSteps[1].map(([cs, en]) => [cs.replace(/\s+/gu, ' '), en]), [
    ['Na první trénink nemusíš trénovat.', 'Come to your first session.'],
    ['Přijď tak, jak na tom právě jsi. Řekneš mi, co chceš zvládnout, a společně vyzkoušíme, kde začít.', '60 minutes. We test where you are, set the goal and you get a training plan made for you.'],
  ]);
  assert.deepEqual(section.workSteps[2].map(([cs, en]) => [cs.replace(/\s+/gu, ' '), en]), [
    ['I beze mě víš, co cvičit.', 'Access to your own app and your first training cycle.'],
    ['Čtyři společné tréninky a mezi nimi plán na míru s ukázkami cviků v aplikaci. Po měsíci se podíváme, kam ses posunul a jak dál.', '4 sessions in a month and a plan in between in the app. After a month we review results and agree the next step.'],
  ]);
});

test('the first Czech FAQ offers one session via the first training action', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const section = JSON.parse('{' + copy.slice(copy.indexOf('"faqTitle":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  assert.deepEqual(section.faqTitle, ['Co tě ještě zajímá?', 'How, when and why?']);
  const [first, ...others] = section.faq;
  assert.equal(first.question[0].replace(/\s+/gu, ' '), 'Můžu si nejdřív vyzkoušet jeden trénink?');
  assert.equal(first.answer[0].replace(/\s+/gu, ' '), 'Jasně. Za 1 000 Kč máme hodinu pro sebe. Vyzkoušíš si, jak spolu trénujeme, a uvidíš, jestli ti to se mnou sedí.');
  assert.equal(first.label[0], 'Chci první trénink →');
  assert.equal(first.target, 'first');
  assert.equal(first.question[1], undefined);
  assert.equal(others.length, 11);
  assert.equal(new Set(section.faq.map(row => row.id)).size, section.faq.length);
});

test('the Czech beginner FAQ keeps the free call and its existing English counterpart', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const beginner = faq.find(row => row.question[0] === 'Skoro necvičím. Zvládnu to?');
  assert.equal(beginner.answer[0].replace(/\s+/gu, ' '), 'Napadlo tě, že by ses měl nejdřív trochu dostat do formy, než ke mně přijdeš? Tuhle část už můžeme zvládnout spolu. Obtížnost nastavíme přesně pro tebe.');
  assert.equal(beginner.answer[1], 'Yes. We start exactly where you are. The first session sets the level just for you.');
  assert.equal(beginner.label[0], 'Domluv si 20 minut zdarma →');
  assert.equal(beginner.target, 'call');
});

test('the Czech weight loss FAQ covers food and daily movement and keeps the call link', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const habits = faq.find(row => row.question[0] === 'Chci zhubnout. Pomůžeš mi?');
  assert.equal(habits.answer[0].replace(/\s+/gu, ' '), 'Ano. Vedle silového tréninku se společně podíváme na tvoje stravovací návyky a pohyb během dne. Najdeme změny, které dokážeš dlouhodobě udržet. Žádné drastické diety.');
  assert.equal(habits.label[0], 'Chci zhubnout →');
  assert.equal(habits.target, 'call');
});

test('the Czech fitness FAQ uses the selected wording and keeps the call link', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const fitness = faq.find(row => row.question[0] === 'Je to fitness, nebo něco jiného?');
  assert.equal(fitness.answer[0].replace(/\s+/gu, ' '), 'Fitness je součástí toho, co dělám. Chci, abys měl silné tělo, uměl ho používat a s chutí objevoval, co všechno ještě dokáže.');
  assert.equal(fitness.label[0], 'Domluv si 20 minut zdarma →');
  assert.equal(fitness.target, 'call');
});

test('the Czech progress FAQ uses the selected wording and keeps the call link', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const progress = faq.find(row => row.question[0] === 'Kdy uvidím rozdíl?');
  assert.equal(progress.answer[0].replace(/\s+/gu, ' '), 'Záleží, kam se díváš. V zrcadle to může chvíli trvat. Ale už za pár týdnů si možná při tréninku řekneš „Počkej, tohle mi minule přišlo těžké?“');
  assert.equal(progress.label[0], 'Domluv si 20 minut zdarma →');
  assert.equal(progress.target, 'call');
});

test('the Czech family FAQ uses the selected wording and keeps the call link', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const family = faq.find(row => row.question[0] === 'Mám děti a práci. Kdy na to najdu čas?');
  assert.equal(family.answer[0].replace(/\s+/gu, ' '), 'Vozíš děti na trénink? Co kdybys měl v tu dobu svůj? Třeba v parku vedle hřiště. V aplikaci budeš mít všechno připravené.');
  assert.equal(family.label[0], 'Najdeme ti čas →');
  assert.equal(family.target, 'call');
});

test('the Czech pain FAQ uses the selected wording and keeps the call link', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const pain = faq.find(row => row.question[0] === 'Bolí mě záda nebo kolena. Můžu trénovat?');
  assert.equal(pain.answer[0].replace(/\s+/gu, ' '), 'Často ano. A když mi řekneš „Tady už to bolí“, nemusíš dodávat „ale já to vydržím“. Zastavíme se a najdeme jinou cestu.');
  assert.equal(pain.label[0], 'Domluv si 20 minut zdarma →');
  assert.equal(pain.target, 'call');
});

test('the Czech workout planning FAQ keeps the chosen question, answer and first session link', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const plan = faq.find(row => row.question[0].replace(/\s+/gu, ' ') === 'Naučíš mě sestavit si vlastní trénink?');
  assert.equal(plan.answer[0].replace(/\s+/gu, ' '), 'Jo. Už na první hodině spolu sestavíme tvůj plán. A já budu přemýšlet nahlas. Proč zrovna tenhle cvik? Proč hned na začátku? A co klidně vynechat, když máš jen dvacet minut?');
  assert.equal(plan.label[0], 'Rezervuj si první trénink →');
  assert.equal(plan.target, 'first');
});

test('the Czech FAQ about returning to training uses the chosen wording and keeps the call link', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const rhythm = faq.find(row => row.question[0] === 'Co když vypadnu z rytmu?');
  assert.equal(rhythm.answer[0].replace(/\s+/gu, ' '), 'Vynechané tréninky mi nedlužíš. A jestli už třetí den přemýšlíš, co mi napsat za „Promiň, že…“, klidně to celé smaž. Stačí „Kdy se uvidíme?“');
  assert.equal(rhythm.label[0], 'Chci začít →');
  assert.equal(rhythm.target, 'call');
});

test('the Czech FAQ about location and bodyweight training uses the chosen wording and keeps the call link', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const location = faq.find(row => row.question[0] === 'Kde trénujeme? Potřebuju posilovnu?');
  assert.equal(location.answer[0].replace(/\s+/gu, ' '), 'V Praze trénujeme uvnitř i venku. Místo si domluvíme předem. Online se můžeme potkat klidně u tebe v obýváku. Cvičíme hlavně s vlastní vahou, takže posilovnu nepotřebuješ. Možná jen trochu posuneš stolek.');
  assert.equal(location.label[0], 'Domluv si 20 minut zdarma →');
  assert.equal(location.target, 'call');
});

test('the Czech FAQ about hiring a trainer uses the chosen wording and keeps the call link', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const coach = faq.find(row => row.question[0] === 'Proč si vůbec brát trenéra?');
  assert.equal(coach.answer[0].replace(/\s+/gu, ' '), 'Video ti ukáže, jak se dělá dřep. Já se podívám, jak ho děláš ty. A zatímco video si můžeš pustit „někdy“, já na tebe čekám v úterý v osm.');
  assert.equal(coach.label[0], 'Poznáváš se? Domluv si 20 minut zdarma →');
  assert.equal(coach.target, 'call');
});

test('the last Czech FAQ explains the four sessions and links to the full price list', () => {
  const copy = readCzechRelease(new URL('../src/preview-copy.ts', import.meta.url), 'utf8');
  const { faq } = JSON.parse('{' + copy.slice(copy.indexOf('"faq":'), copy.indexOf('"terms":')).trim().slice(0, -1) + '}');
  const prices = faq.at(-1);
  assert.equal(prices.question[0].replace(/\s+/gu, ' '), 'Kolik to stojí a co je v ceně?');
  assert.equal(prices.answer[0].replace(/\s+/gu, ' '), 'Za 3 200 Kč máš čtyři hodinové tréninky, plán na míru a přístup do mé aplikace. A když si ve čtvrtek večer nebudeš vědět rady s nějakým cvikem? Napíšeš mi. I to je v ceně.');
  assert.equal(prices.label[0], 'Zobrazit celý ceník ↓');
  assert.equal(prices.target, 'prices');
});

test('Czech pricing keeps the approved terms, offer and free call together', () => {
  const source = file => readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
  const copy = source('preview-copy.ts');
  const { cs } = JSON.parse(copy.slice(copy.indexOf('"terms":') + 8, copy.indexOf('"emailMessage":')).trim().slice(0, -1));
  assert.equal(cs.title.replace(/\s+/gu, ' '), 'Start 4 týdny');
  assert.match(cs.details, /měsíc od prvního setkání/);
  assert.match(cs.onlineDetails, /domluvíme na ceně/);
  assert.equal(cs.invitation, 'Ceník už znáš. Teď bych rád poznal tebe.');
  const prices = source('components/CollaborationPricing.tsx');
  assert.match(prices, /Při předplacení alespoň .+REGULAR_TRAINING\.minPrepaidSessions/);
  assert.match(prices, /offer\.title.+REGULAR_TRAINING\.priceForFourCzk/);
  assert.match(prices, /pricing-invite[\s\S]*href=\{previewWhatsApp\(lang\)\}/);
});

test('Czech About opens with the same handstand story on desktop and mobile', () => {
  const source = file => readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
  const story = source('components/PreviewReading.tsx');
  assert.ok(story.includes('>Baví mě stát na rukou. Po roce na vozíku si ale o to víc vážím toho, že můžu stát na vlastních nohou.</strong>'));
  assert.ok(story.includes('Jsem osobní trenér v Praze a rád ti pomůžu objevit, co všechno tvoje tělo a mysl dokážou.'));
  assert.ok(source('App.tsx').includes('<StoryIntroText lang={lang}/>'));
  assert.ok(source('mobile/MobileAbout.tsx').includes('<StoryIntroText lang={lang} mobile/>'));
  assert.doesNotMatch(source('mobile/MobileShared.tsx'), /co strávil rok na vozíku/);
});

test('Czech About keeps separate introductions for the roots and meditation on both layouts', () => {
  for (const file of ['App.tsx', 'mobile/approved-content.ts']) {
    const source = readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
    assert.ok(source.includes('"Co mají společného stojka, meditace a chůze po padlém kmeni? Při všech třech se hodí mít hlavu tam, kde máš tělo."'));
    const parkour = source.split('"Parkour a kalistenika"')[1].trimStart();
    assert.ok(parkour.slice(1).trimStart().startsWith('"Parkour proměnil celé město v moje hřiště. Kalistenika mi ukázala, kolik let se dá objevovat něco nového i na jediné hrazdě."'));
    const meditation = source.split('"Jóga, meditace a buddhismus"')[1].trimStart();
    assert.ok(meditation.slice(1).trimStart().startsWith('"Hodně jsem se naučil pohybem. Překvapivě dost i ve chvílích, kdy jsem se ani nehnul.'));
  }
});

test('Czech About keeps the approved training examples together on both layouts', () => {
  const points = [
    ['Kdy se z „aspoň“ stalo „jen“?', 'Až mi řekneš, že dáš jen jeden shyb, připomenu ti, jak moc sis přála udělat aspoň jeden klik.'],
    ['Jak se máš?', 'Klidně přeskoč to zdvořilé „dobře“. Podle tvé odpovědi totiž občas přepíšu půlku tréninku.'],
    ['Těším se, až mi do toho začneš mluvit.', 'Třeba až mi uprostřed tréninku navrhneš, že bys jeden cvik vyměnila za jiný. A rovnou mi vysvětlíš proč.'],
  ];
  for (const file of ['App.tsx', 'mobile/approved-content.ts']) {
    const source = readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
    for (const [title, text] of points) {
      const row = source.split(JSON.stringify(title));
      assert.equal(row.length, 2, file);
      assert.ok(row[1].trimStart().slice(1).trimStart().startsWith(JSON.stringify(text)), file);
    }
  }
});

test('Czech story has two opening paragraphs without shifting the three chapters', () => {
  const source = readCzechRelease(new URL('../src/mobile/approved-content.ts', import.meta.url), 'utf8');
  const story = JSON.parse(source.slice(source.indexOf('"PagePribeh": [') + '"PagePribeh": '.length).split('\n  ]')[0] + ']');
  assert.equal(story[12][0], 'Jak jsem se učil stát při svém těle');
  assert.deepEqual(story[13][0].replaceAll('\u00a0', ' ').split('\n\n'), [
    'Dlouho jsem sám sebe posuzoval podle toho, co všechno dokážu. Dobře jsem věděl, co od svého těla chci. Po nehodě jsem se učil vnímat, co potřebuje ono ode mě.',
    'Dva roky jsem se vracel k pohybu. A přitom jsem se znovu seznamoval sám se sebou.',
  ]);
  assert.deepEqual([14, 16, 18].map(i => story[i][0]), ['Pád', 'Sestup', 'Návrat']);
  assert.deepEqual(story[20], ['', 'The accident is not my qualification. It explains why I take this work seriously.']);
  assert.deepEqual(story[21], ['Jak to poznáš na tréninku?', 'What I carry from it into my work']);
  assert.deepEqual(story.slice(22, 25).map(([cs]) => cs), [
    'Odborné zázemí',
    'O pohybu se učím roky. O tobě od první minuty.',
    'Díky tréninku, józe a studiu psychologie znám spoustu cest, jak se k cíli dostat. Která bude ta tvoje, zjistíme společně.',
  ]);
  assert.deepEqual(story.slice(34, 37).map(([cs]) => cs), [
    'Můj příběh už znáš. Jaký bude ten tvůj?',
    'Možná začíná prvním shybem. Možná rozhodnutím, že si konečně uděláš čas sama na sebe.',
    'Jak spolu můžeme trénovat',
  ]);
  assert.deepEqual(story[19][0].replaceAll('\u00a0', ' ').split('\n\n'), [
    'Dlouho jsem svoje tělo učil stát na rukou. Během návratu k pohybu se naše role obrátily. Začalo mě učit, jak stát při něm.',
    'A přiznávám, že někdy je pro mě pořád těžší dopřát si den volna než udělat stojku.',
  ]);
  assert.deepEqual(story[17][0].replaceAll('\u00a0', ' ').split('\n\n'), [
    'Po nehodě jsem ztratil kontrolu nad vlastním tělem. Rok jsem strávil na vozíku a dlouhé měsíce se zotavoval po operacích.',
    'Když jsem se nemohl spolehnout na vlastní sílu, začal jsem zjišťovat, o co jiného se v sobě můžu opřít.',
  ]);
  assert.deepEqual(story[15][0].replaceAll('\u00a0', ' ').split('\n\n'), [
    'O tom, jak daleko dokážu skočit, jsem přemýšlel často. O tom, že vůbec můžu chodit, skoro nikdy.',
    'Pak přišla těžká nehoda a následné kóma.',
  ]);
});

test('The Czech Practice opening uses the handstand and rest copy on both layouts', () => {
  const src = file => readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
  const data = src('mobile/approved-content.ts');
  const practice = JSON.parse(data.slice(data.indexOf('"PagePraxe": [') + '"PagePraxe": '.length).split('\n  ]')[0] + ']');
  assert.deepEqual(practice.slice(1, 4).map(([cs]) => cs), [
    'Praxe, co tě podrží.',
    'Naučit se stát na rukou chce praxi. Lehnout si na záda a chvíli odpočívat bez výčitek? Někdy ještě větší.',
    'Forma se mění. Směr zůstává.',
  ]);
  assert.ok(src('App.tsx').includes('E(...approved.PagePraxe[2])'));
  assert.ok(src('mobile/MobileShared.tsx').includes("copy('PagePraxe',2,lang)"));
});

test('The Czech definition ends on returning to practice and is shared by both layouts', () => {
  const src = file => readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
  const data = src('mobile/approved-content.ts');
  const practice = JSON.parse(data.slice(data.indexOf('"PagePraxe": [') + '"PagePraxe": '.length).split('\n  ]')[0] + ']');
  assert.equal(practice[5][0], 'Co tady znamená praxe?');
  assert.deepEqual(practice.slice(6, 8).flatMap(([cs]) => cs.split('\n\n')), [
    'Praxe je to, co jednotlivé tréninky propojuje a dává jim směr.',
    'Naučit se shyb je někdy snazší než mít se sebou trpělivost. Naštěstí se dá trénovat obojí.',
    'Včera ses po celém dni u počítače protáhla a řekla sis „Tohle jsem potřebovala.“ Dneska se protáhneš už v deset dopoledne.',
    'A když na to celý týden zapomeneš?',
    'I návraty chtějí praxi.',
  ]);
  assert.ok(src('App.tsx').includes('<PracticeDefinition lang={lang}/>'));
  assert.ok(src('mobile/MobilePractice.tsx').includes('<PracticeDefinition lang={lang} mobile/>'));
  assert.equal(practice[14][0], 'Tělo mě učí vnímat, co se děje. Praxe mi pomáhá rozhodnout se, co s tím. A divoká příroda mi pravidelně připomíná, že poslední slovo mít nemusím.');
  assert.ok(src('App.tsx').includes('E(...approved.PagePraxe[14])'));
  assert.ok(src('mobile/MobilePractice.tsx').includes('<RichText>{c(14)}</RichText>'));
  assert.deepEqual(practice[15], [
    'Tělo, praxe a divoká příroda mají společný střed.\nPřítomnost. A v ní můžeš najít i ten svůj.',
    'Presence is not a fourth anchor. It emerges when the three are held together.',
  ]);
  assert.ok(src('App.tsx').includes('<PracticePresence text={L(...approved.PagePraxe[15])}/>'));
  assert.ok(src('mobile/MobilePractice.tsx').includes('stance={c(15)}'));
  assert.ok(src('mobile/MobilePracticeAnchors.tsx').includes('<PracticePresence text={stance}/>'));
  assert.deepEqual(practice[17], ['Co spolu budeme dělat?', 'What a session may include']);
  assert.deepEqual(practice[18], [
    'Většinu času se hýbeme. Objevujeme, co už tvoje tělo umí, co se může naučit a co k tomu potřebuje.\n\nNěkdy je to víc síly. Jindy víc důvěry v tu, kterou už máš.',
    'Most of the time we move. Not everything belongs in every session. We choose only what serves the current goal.',
  ]);
  assert.ok(src('App.tsx').includes('L(...approved.PagePraxe[17])'));
  assert.ok(src('mobile/MobilePractice.tsx').includes("copy('PagePraxe', 18, lang)"));
  for (const file of ['App.tsx', 'mobile/MobilePractice.tsx']) {
    assert.ok(src(file).includes('<PracticeSessionIntro lang={lang}/>'));
  }
});

test('All three anchors share their approved Czech paragraphs and closing emphasis across layouts', () => {
  const src = file => readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
  const data = src('mobile/approved-content.ts');
  const anchors = JSON.parse(data.split('"anchors": ')[1].split(',\n    "session"')[0]);
  assert.deepEqual(anchors[0][3].split('\n\n'), [
    'Schválně, o co se teď opíráš? Ještě před chvílí sis o svém těle četla. Teď ho vnímáš.',
    'Svůj dech i teplo vlastního těla máš pořád s sebou. Ať jsi kdekoliv, máš se k čemu vrátit.',
  ]);
  assert.deepEqual(anchors[1][3].split('\n\n'), [
    'Mezi „vím, co mi prospívá“ a „dělám to“ bývá někdy pěkný kus cesty.',
    'Co se naučíš na tréninku, si odnášíš do života. A co tě naučí život, přinášíš na další trénink.',
    'Po tomhle mostě se chodí oběma směry.',
  ]);
  assert.deepEqual(anchors[2][3].split('\n\n'), [
    'Divoká příroda je pro mě tím nejstarším a nejčistším zrcadlem. Nic od tebe neočekává. O to jasněji v ní můžeš vidět, co všechno od sebe očekáváš ty.',
    'Možná právě proto se tak daleko od všeho dostaneš tak blízko k sobě.',
    'Když se zklidní hladina horského jezera, uvidíš v ní svou tvář.',
    'A co uvidíš, když se zklidníš ty?',
  ]);
  const desktop = src('App.tsx');
  const mobile = src('mobile/MobilePracticeAnchors.tsx');
  for (const layout of [desktop, mobile]) assert.ok(layout.includes('approvedLists.PagePraxe.anchors'));
  assert.ok(desktop.includes('<PracticeAnchorText text={L(a[3],a[6])}/>'));
  assert.ok(mobile.includes('<PracticeAnchorText text={rows[i][en?6:3]}/>'));
  assert.ok(mobile.includes("const extraPhrases = ['Ať jsi kdekoliv, máš se k čemu vrátit.', 'Po tomhle mostě se chodí oběma směry.', 'A co uvidíš, když se zklidníš ty?']"));
});

test('Both Practice layouts share all four Czech session topics and the closing note', () => {
  const src = file => readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
  const data = src('mobile/approved-content.ts');
  const session = JSON.parse(data.split('"session": ')[1].split('\n  },')[0]);
  assert.equal(session.length, 4);
  assert.deepEqual(session[0].slice(0, 3), [
    '01', 'Dovednost a technika',
    'Chceš se naučit stát na rukou? Nejdřív ti ukážu, jak se ze stojky dostat zpátky na nohy.\n\nKdyž víš, jak dolů, snáz si troufneš nahoru.',
  ]);
  assert.deepEqual(session[1].slice(0, 3), [
    '02', 'Síla pro konkrétní cíl',
    'Řekni mi, co chceš zvládnout. Společně zjistíme, kde ti zatím chybí síla.\n\nA přesně tam začneme.',
  ]);
  assert.deepEqual(session[2].slice(0, 3), [
    '03', 'Rozsah a kontrola',
    'Jak vysoko zvedneš nohu švihem? A jak vysoko ji dokážeš zvednout pomalu a chvíli tam udržet?',
  ]);
  assert.deepEqual(session[3].slice(0, 3), [
    '04', 'Dech a pozornost',
    'V hlavě už jsi možná u desátého dřepu. Tvoje tělo je teprve u třetího.\n\nVšimneš si svého dechu a jste zase spolu.',
  ]);
  const desktop = src('App.tsx');
  const mobile = src('mobile/MobilePractice.tsx');
  for (const layout of [desktop, mobile]) {
    assert.ok(layout.includes('approvedLists.PagePraxe.session'));
    assert.ok(layout.includes('<PracticeSessionClosing lang={lang}/>'));
  }
  const normalized = mobile.replaceAll('\u00a0', ' ');
  assert.ok(normalized.includes('Tři čistá opakování pro mě mají mnohem větší cenu než tři sta odbytých.'));
  assert.ok(normalized.includes('Méně je někdy víc. V silovém tréninku obzvlášť.'));
  assert.ok(desktop.includes('<PracticeSessionText text={L(x[2],x[4])}/>'));
  assert.ok(mobile.includes("<PracticeSessionText text={r[lang==='en'?4:2]}/>"));
});

test('Czech Practice reflection connects the weight question to three paragraphs on both layouts', () => {
  const src = file => readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
  const data = src('mobile/approved-content.ts');
  const practice = JSON.parse(data.slice(data.indexOf('"PagePraxe": [') + '"PagePraxe": '.length).split('\n  ]')[0] + ']');
  assert.deepEqual(practice.slice(22, 25).flatMap(([cs]) => cs.split('\n\n')), [
    'Činka váží stejně jako minule. Kolik toho ale dneska neseš ty?',
    'Ne všechno, co se projeví v tréninku, vzniká v tréninku.',
    'Zajímá mě, jak spíš, co tě zaměstnává, co ti bere energii a co ti ji vrací.',
    'Časem sama poznáš, kdy si přidat a kdy už toho máš naloženo dost.',
    'Praxe nezačíná v jiném životě. Začíná v tomhle.',
  ]);
  const desktop = src('App.tsx');
  const mobile = src('mobile/MobilePractice.tsx');
  assert.ok(desktop.includes('L(...approved.PagePraxe[22])'));
  assert.ok(mobile.includes("copy('PagePraxe', 23, lang)"));
  for (const layout of [desktop, mobile]) assert.ok(layout.includes('<PracticeReflectionBody lang={lang}/>'));
});

test('Practice pairs the dance opening with the shared arrow and breath story on both layouts', () => {
  const src = file => readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
  const data = src('mobile/approved-content.ts');
  const practice = JSON.parse(data.slice(data.indexOf('"PagePraxe": [') + '"PagePraxe": '.length).split('\n  ]')[0] + ']');
  assert.deepEqual(practice.slice(28, 34).flatMap(([cs]) => cs.split('\n\n')), [
    'Nejdřív počítáš kroky. Pak už jen tančíš.',
    'Znáš ten okamžik, kdy se do něčeho ponoříš tak hluboko, že zapomeneš na čas i na sebe? Právě takové pohroužení pro mě vyjadřuje jméno Tanmay.',
    'Je mi blízký obraz šípu, který v okamžiku zásahu splyne s cílem. Když se úplně ponoříš do tance, kde končíš ty a kde začíná tanec?',
    'A kde končí trénink a začíná život?',
    'Na tréninku si všímáš dechu při dřepu. Pak si ho jednou všimneš uprostřed hádky. A v té krátké chvíli mezi nádechem a odpovědí si uvědomíš, že máš na výběr.',
    'poznat → praktikovat → žít',
    'Nejdřív utváříš svou praxi. Časem tvoje praxe utváří tebe.',
  ]);
  const desktop = src('App.tsx');
  const mobile = src('mobile/MobilePractice.tsx');
  for (const index of [28, 29, 32, 33]) {
    assert.ok(desktop.includes('approved.PagePraxe[' + index + ']'));
    assert.ok(mobile.includes('c(' + index + ')'));
  }
  assert.ok(desktop.includes('<PracticeMeaningDetails lang={lang}/>'));
  assert.ok(mobile.includes('<PracticeMeaningDetails lang={lang} mobile/>'));
});

test('Practice closes with the three Czech paragraphs and the collaboration link in both layouts', () => {
  const src = file => readCzechRelease(new URL('../src/' + file, import.meta.url), 'utf8');
  const data = src('mobile/approved-content.ts');
  const practice = JSON.parse(data.slice(data.indexOf('"PagePraxe": [') + '"PagePraxe": '.length).split('\n  ]')[0] + ']');
  assert.deepEqual(practice.slice(34, 37).flatMap(([cs]) => cs.split('\n\n')), [
    'Možná už jsme spolu začali.',
    'Všimla sis při čtení svého dechu? Zkusila jsi zvednout nohu?',
    'Příště se můžeme potkat v Praze nebo online. Už po prvním tréninku budeš vědět, co cvičit, jak a proč.',
    'Pak se sama rozhodneš, jestli chceš pokračovat se mnou, nebo po svém.',
    'Jak probíhá spolupráce',
  ]);
  assert.deepEqual(practice.slice(34, 37).map(([, en]) => en), [
    'Practice begins with a concrete step.',
    'It can be one session or longer-term guidance, in person in Prague or online.',
    'Ways to work together',
  ]);
  const desktop = src('App.tsx');
  const mobile = src('mobile/MobilePractice.tsx');
  assert.ok(desktop.includes('<PracticeInvitation lang={lang}/>'));
  assert.ok(mobile.includes('<PracticeInvitation lang={lang} mobile/>'));
  assert.ok(desktop.includes("<Go href={routePath(\"spoluprace\",lang)} cs={approved.PagePraxe[36][0]} en={approved.PagePraxe[36][1]} />"));
  assert.ok(mobile.includes("<MobileEditorialLink href={routePath('spoluprace',lang)}>{c(36)}</MobileEditorialLink>"));
});
