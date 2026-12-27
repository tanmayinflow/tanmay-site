import { restoreEnglishIfCurrent } from './english-copy-2026-12-27.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const movementDelta = JSON.parse(readFileSync(new URL('./movement-2026-12-24.json', import.meta.url), 'utf8'));
const sha = bytes => createHash('sha256').update(bytes).digest('hex');

// Keep the approved home copy changes reversible against e24b05a.
export const homeOnly = [
  {
    "path": "src/App.tsx",
    "sha": "8285113556663917e421249d1b757ae878034903425fd0a62e401491a9809354",
    "changes": [
      [
        "c(p.homeTitle).split(/(?<=\\.) (?=A |And )/)",
        "c(p.homeTitle).split('\\n')"
      ],
      [
        "import MobilePractice, { PracticeDefinition, PracticeMeaningDetails,",
        "import MobilePractice, { PracticeDefinition, PracticeInvitation, PracticeMeaningDetails,"
      ],
      [
        "<section className=\"site-earth contact-coda\"><SecondaryHomeInkEdge side=\"bottom\" /><div className=\"wrap\"><h2 className=\"h-display h2 rv\">{L(\"Praxe začíná konkrétním krokem.\",\"Practice begins with a concrete step.\")}</h2><p className=\"body-txt rv d1\" style={{margin:\"18px auto 0\"}}>{E(\"Může jít o jedno setkání nebo delší vedení, osobně v Praze nebo online.\",\"It can be one session or longer-term guidance, in person in Prague or online.\")}</p><p className=\"rv d2\" style={{marginTop:28}}><Go href={routePath(\"spoluprace\",lang)} cs=\"Možnosti spolupráce\" en=\"Ways to work together\" /></p></div></section>",
        "<section className=\"site-earth contact-coda\">\n      <SecondaryHomeInkEdge side=\"bottom\" />\n      <div className=\"wrap\">\n        <h2 className=\"h-display h2 rv\">{L(...approved.PagePraxe[34])}</h2>\n        <PracticeInvitation lang={lang}/>\n        <p className=\"rv d2\" style={{marginTop:28}}>\n          <Go href={routePath(\"spoluprace\",lang)} cs={approved.PagePraxe[36][0]} en={approved.PagePraxe[36][1]} />\n        </p>\n      </div>\n    </section>"
      ],
      [
        "import MobilePractice, { PracticeDefinition, PracticeReflectionBody,",
        "import MobilePractice, { PracticeDefinition, PracticeMeaningDetails, PracticeReflectionBody,"
      ],
      [
        "<div className=\"meaning-copy\"><p className=\"label rv\">{E(\"Význam jména\",\"The meaning of the name\")}</p><h2 className=\"h-display h2 rv d1\">{L(\"Nejde jen o praxi, kterou děláš.\",\"It is not only about the practice you do.\")}</h2><p className=\"body-txt rv d1\">{E(\"Tanmay vychází ze sanskrtského tad, „to“, a přípony -maya, „z toho utvořený“ nebo „tím prostoupený“. Označuje stav, kdy je člověk v něčem zcela pohroužený, až se to stává součástí toho, kým je.\",\"Tanmay comes from the Sanskrit tad, “that”, and the suffix -maya, “made of that” or “permeated by that”. It describes a state of being so fully absorbed in something that it becomes part of who you are.\")}</p><DesktopMeaningMore lang={lang}><p className=\"body-txt rv d2\">{E(\"V tradici, ze které osobně čerpám, se cesta nehledá mimo tělo ani mimo podmínky života. Tělo není jen nástroj praxe. Je součástí cesty samotné. To, co se objeví, nemusí stát mimo ni. Může se stát její součástí.\",\"In the tradition I personally draw from, the path is not sought outside the body or outside the conditions of life. The body is not only a tool of practice. It is part of the path itself. What appears does not have to stand outside it. It can become part of the path.\")}</p><p className=\"body-txt rv d2\">{E(\"Je mi blízký obraz šípu, který po zásahu nezůstává vedle cíle, ale splyne s ním. To, čemu dáváš tělo, pozornost a čas, začne postupně utvářet, jak se hýbeš, vnímáš a žiješ. Proto tanmay practice není jen soubor tréninků, ale cesta od poznání k vlastní zkušenosti a od společného setkání k praxi, kterou dokážeš držet sám.\",\"I am drawn to the image of an arrow that, once it strikes, does not remain beside the target but becomes one with it. What you give your body, attention and time to gradually shapes how you move, perceive and live. That is why tanmay practice is not just a collection of training sessions, but a path from understanding to lived experience and from shared sessions to a practice you can hold yourself.\")}</p></DesktopMeaningMore><p className=\"meaning-path rv d3\">{E(\"poznat → praktikovat → žít\",\"understand → practise → live\")}</p></div>",
        "<div className=\"meaning-copy\">\n          <p className=\"label rv\">{E(...approved.PagePraxe[27])}</p>\n          <h2 className=\"h-display h2 rv d1\" style={lang==='cs' ? {textWrap:'balance'} : undefined}>{L(...approved.PagePraxe[28])}</h2>\n          <p className=\"body-txt rv d1\">{E(...approved.PagePraxe[29])}</p>\n          <DesktopMeaningMore lang={lang}><PracticeMeaningDetails lang={lang}/></DesktopMeaningMore>\n          <p className=\"meaning-path rv d3\">{E(...approved.PagePraxe[32])}</p>\n        </div>"
      ],
      [
        "<p className=\"meaning-closing rv d2\">{E(\"Jde o praxi, která utváří tebe.\",\"It is about the practice that shapes you.\")}</p>",
        "<p className=\"meaning-closing rv d2\">{E(...approved.PagePraxe[33])}</p>"
      ],
      [
        "import MobilePractice, { PracticeDefinition, PracticeSessionClosing,",
        "import MobilePractice, { PracticeDefinition, PracticeReflectionBody, PracticeSessionClosing,"
      ],
      [
        "<p className=\"reflection-lead rv d1\">{L(\"Ne všechno, co se projeví v tréninku, vzniká v tréninku.\",\"Not everything that shows up in training begins in training.\")}</p>",
        "<p className=\"reflection-lead rv d1\" style={lang==='cs' ? {textWrap:'balance'} : undefined}>{L(...approved.PagePraxe[22])}</p>"
      ],
      [
        "<p className=\"body-txt reflection-body rv d2\">{E(\"Spánek, práce, vztahy, stres i důvod, proč člověk trénuje, se promítají do toho, co tělo unese a jak se k praxi vrací. Reflexe pomáhá tyto souvislosti vidět a podle nich zvolit další krok.\",\"Sleep, work, relationships, stress and the reason a person trains all affect what the body can carry and how they return to practice. Reflection helps make those connections visible and choose the next step accordingly.\")}</p>",
        "<div className=\"body-txt reflection-body rv d2\"><PracticeReflectionBody lang={lang}/></div>"
      ],
      [
        "PracticeSessionIntro, PracticeSessionText } from \"./mobile/MobilePractice\"",
        "PracticeSessionClosing, PracticeSessionIntro, PracticeSessionText } from \"./mobile/MobilePractice\""
      ],
      [
        "<PracticeSessionText text={L(x[2],x[4])}/></p></article>)}</div>",
        "<PracticeSessionText text={L(x[2],x[4])}/></p></article>)}</div>\n          <PracticeSessionClosing lang={lang}/>"
      ],
      [
        "const session = [\n    [\"01\", \"Dovednost a technika\", \"Stojku, shyb, práci na kruzích nebo jiný pohyb rozdělíme na části, se kterými se dá skutečně pracovat. Začínáme u varianty, kterou dokážeš provést čistě.\", \"Skill and technique\", \"We break a handstand, pull-up, ring work or another movement into parts that can actually be trained. We begin with a variation you can perform cleanly.\"],\n    [\"02\", \"Síla pro konkrétní cíl\", \"Budujeme sílu v rozsahu a intenzitě, které daný cíl potřebuje. Vlastní váha, kruhy, činky a další pomůcky jsou prostředky, ne cíl.\", \"Strength for a specific goal\", \"We build strength through the range and intensity the goal requires. Bodyweight, rings, weights and other tools are means, not the goal.\"],\n    [\"03\", \"Rozsah a kontrola\", \"Pracujeme tam, kde pohyb ztrácí jistotu, rozsah nebo kontrolu. Nejde o co největší rozsah, ale o ten, který dokážeš skutečně ovládat.\", \"Range and control\", \"We work where movement loses confidence, range or control. The aim is not the greatest possible range, but the range you can genuinely control.\"],\n    [\"04\", \"Dech a pozornost\", \"Nejsou odděleným rituálem. Pomáhají vnímat napětí, úsilí, únavu a chvíli, kdy má smysl přidat nebo ubrat.\", \"Breath and attention\", \"They are not a separate ritual. They help you notice tension, effort, fatigue and the moment when it makes sense to add or take away.\"],\n  ];",
        "const session = approvedLists.PagePraxe.session;"
      ],
      [
        "{session.map((x:any)=><article className=\"editorial-row rv\" key={x[0]}><span className=\"num\">{x[0]}</span><h3>{L(x[1],x[3])}</h3><p>{E(x[2],x[4])}</p></article>)}",
        "{session.map(x=><article className=\"editorial-row rv\" key={x[0]}><span className=\"num\">{x[0]}</span><h3>{L(x[1],x[3])}</h3><p><PracticeSessionText text={L(x[2],x[4])}/></p></article>)}"
      ],
      [
        "L(\"Co může setkání obsahovat\",\"What a session may include\")",
        "L(...approved.PagePraxe[17])"
      ],
      [
        "{E(\"Většinu času se hýbeme. Ne všechno ale patří do každého setkání. Vybíráme jen to, co slouží aktuálnímu cíli.\",\"Most of the time we move. Not everything belongs in every session. We choose only what serves the current goal.\")}",
        "<PracticeSessionIntro lang={lang}/>"
      ],
      [
        "{E(\"Přítomnost není čtvrtá kotva. Vzniká, když se ty tři drží pohromadě.\",\"Presence is not a fourth anchor. It emerges when the three are held together.\")}",
        "<PracticePresence text={L(...approved.PagePraxe[15])}/>"
      ],
      [
        "import { approved } from \"./mobile/approved-content\";",
        "import { approved, approvedLists } from \"./mobile/approved-content\";\nimport { PracticeAnchorText, PracticePresence } from \"./mobile/MobilePracticeAnchors\";"
      ],
      [
        "const anchors = [\n    [\"01\", \"Brána\", \"Tělo\", \"Tělo je první místo, kde se praxe stává skutečnou. Ukazuje, co je dnes možné, jakou máš kapacitu a jak na práci reaguješ.\", \"Gateway\", \"Body\", \"The body is the first place where practice becomes real. It shows what is possible today, how much capacity you have and how you respond to the work.\"],\n    [\"02\", \"Most\", \"Praxe\", \"Praxe propojuje záměr s opakováním a jednotlivé tréninky s běžným životem. Dává jednotlivým krokům návaznost.\", \"Bridge\", \"Practice\", \"Practice connects intention with repetition, and individual training sessions with ordinary life. It gives each step continuity.\"],\n    [\"03\", \"Zrcadlo\", \"Divoká příroda\", \"Divoká příroda není kulisa. Počasí, terén a rytmus dne se nepřizpůsobí tvému plánu a vracejí tě k tomu, co je právě před tebou.\", \"Mirror\", \"Wild nature\", \"Wild nature is not a backdrop. Weather, terrain and the rhythm of the day do not adapt to your plan, and return you to what is actually in front of you.\"],\n  ];",
        "const anchors = approvedLists.PagePraxe.anchors;"
      ],
      [
        "{anchors.map((a:any)=><article className=\"anchor-light rv\"",
        "{anchors.map(a=><article className=\"anchor-light rv\""
      ],
      [
        "<p>{E(a[3],a[6])}</p></article>)}",
        "<PracticeAnchorText text={L(a[3],a[6])}/></article>)}"
      ],
      [
        "E(\"Nejsou to tři oddělené oblasti. Tělo ukazuje, co se skutečně děje, praxe tomu dává směr a divoká příroda připomíná, že ne všechno lze řídit.\",\"They are not three separate areas. The body shows what is actually happening, practice gives it direction, and wild nature reminds us that not everything can be controlled.\")",
        "E(...approved.PagePraxe[14])"
      ],
      [
        "import MobilePractice from \"./mobile/MobilePractice\";",
        "import MobilePractice, { PracticeDefinition, PracticeSessionIntro, PracticeSessionText } from \"./mobile/MobilePractice\";"
      ],
      [
        "L(\"Co tady znamená praxe\",\"What practice means here\")",
        "L(...approved.PagePraxe[5])"
      ],
      [
        "<div className=\"page-intro rv d1\"><p>{E(\"Trénink je konkrétní práce v konkrétním čase. Praxe je to, co jednotlivé tréninky propojuje: záměr, opakování, záznam a schopnost upravit další krok.\",\"Training is specific work at a specific time. Practice is what connects individual sessions: intention, repetition, a record, and the ability to adjust the next step.\")}</p><p style={{marginTop:\"1em\"}}>{E(\"Nejde o to splnit všechno za každou cenu. Jde o to umět se k praxi vrátit, když se změní čas, energie nebo podmínky. Konzistence je klíčová.\",\"The aim is not to complete everything at any cost. It is to know how to return to practice when time, energy or conditions change. Consistency is key.\")}</p></div>",
        "<PracticeDefinition lang={lang}/>"
      ],
      [
        "<div className=\"definition-pair rv d1\">\n          <article><strong>{L(\"Trénink\",\"Training\")}</strong><p>{E(\"konkrétní práce v konkrétním čase\",\"specific work at a specific time\")}</p></article>\n          <article><strong>{L(\"Praxe\",\"Practice\")}</strong><p>{E(\"to, co jednotlivé tréninky propojuje\",\"what connects individual training sessions\")}</p></article>\n        </div>",
        "{lang==='en' && (<div className=\"definition-pair rv d1\">\n          <article><strong>{L(\"Trénink\",\"Training\")}</strong><p>{E(\"konkrétní práce v konkrétním čase\",\"specific work at a specific time\")}</p></article>\n          <article><strong>{L(\"Praxe\",\"Practice\")}</strong><p>{E(\"to, co jednotlivé tréninky propojuje\",\"what connects individual training sessions\")}</p></article>\n        </div>)}"
      ],
      [
        "E(\"Nejde o dokonalou rutinu ani plán, který funguje jen v dobrých dnech. Praxe dává pohybu směr, ale umí měnit podobu podle aktuální reality.\",\"It is not a perfect routine or a plan that only works on good days. Practice gives movement direction while changing shape to reflect current reality.\")",
        "E(...approved.PagePraxe[2])"
      ],
      [
        "Výkon není celý obraz",
        "Kdy se z „aspoň“ stalo „jen“?"
      ],
      [
        "Zajímá mě nejen to, co člověk zvládne, ale také za jakých podmínek, s jakým úsilím a jak na to tělo reaguje.",
        "Až mi řekneš, že dáš jen jeden shyb, připomenu ti, jak moc sis přála udělat aspoň jeden klik."
      ],
      [
        "Plán musí potkat skutečný den",
        "Jak se máš?"
      ],
      [
        "Plán nevnímám jako neměnný předpis. Má dávat směr a zároveň reagovat na to, co se skutečně děje.",
        "Klidně přeskoč to zdvořilé „dobře“. Podle tvé odpovědi totiž občas přepíšu půlku tréninku."
      ],
      [
        "Praxe má být vlastní",
        "Těším se, až mi do toho začneš mluvit."
      ],
      [
        "Nechci, aby člověk jen plnil moje pokyny. Chci, aby rozuměl svému tréninku a dokázal svou praxi držet sám.",
        "Třeba až mi uprostřed tréninku navrhneš, že bys jeden cvik vyměnila za jiný. A rovnou mi vysvětlíš proč."
      ],
      [
        "L(\"Vlastní zkušenost je důležitá. Sama ale nestačí.\",\"Personal experience matters. On its own, it is not enough.\")",
        "L(...approved.PagePribeh[23])"
      ],
      [
        "E(\"Proto svou práci opírám také o profesní kvalifikaci a další vzdělání v tréninku, józe a psychologii.\",\"That is why I also ground my work in professional qualifications and further education in training, yoga and psychology.\")",
        "E(...approved.PagePribeh[24])"
      ],
      [
        "L(\"Co nabízím dnes\",\"What I offer today\")",
        "L(...approved.PagePribeh[34])"
      ],
      [
        "E(\"Chceš zesílit, zpevnit se a přestat začínat od pondělí? Začni prvním tréninkem v Praze nebo online. Dostaneš plán na míru a vedení, které se přizpůsobí tvému týdnu.\",\"Want to get stronger, feel firmer and stop starting again every Monday? Start with a session in Prague or online. Get a plan tailored to you and guidance that fits your week.\")}</p><p className=\"rv d2\" style={{marginTop:28}}><Go href={routePath(\"spoluprace\",lang)} cs=\"Možnosti spolupráce\" en=\"Ways to work together\"",
        "E(...approved.PagePribeh[35])}</p><p className=\"rv d2\" style={{marginTop:28}}><Go href={routePath(\"spoluprace\",lang)} cs={approved.PagePribeh[36][0]} en={approved.PagePribeh[36][1]}"
      ],
      [
        "L(\"Co si z toho nesu do praxe\",\"What I carry from it into my work\")",
        "L(...approved.PagePribeh[21])"
      ],
      [
        "<p className=\"stance-line rv\" style={{marginTop:\"clamp(30px,4vw,48px)\"}}>{E(\"Nehoda není moje kvalifikace. Vysvětluje, proč tuhle práci beru vážně.\",\"The accident is not my qualification. It explains why I take this work seriously.\")}</p>",
        "{storyNote && <p className=\"stance-line rv\" style={{marginTop:\"clamp(30px,4vw,48px)\"}}>{emphasizeCopy(storyNote)}</p>}"
      ],
      [
        "function PagePribeh({ lang }: any) {\n",
        "function PagePribeh({ lang }: any) {\n  const storyNote = L(...approved.PagePribeh[20]);\n"
      ],
      [
        "<p>{E(\"Nevrátil jsem se do stejného těla ani ke stejnému pohledu na trénink. Začal jsem víc vnímat kapacitu, podmínky a malé kroky, které se dají skutečně opakovat. Tělo se z nástroje výkonu stalo učitelem.\",\"I did not return to the same body or the same view of training. I became more attentive to capacity, conditions and small steps that can actually be repeated. The body changed from a tool of performance into a teacher.\")}</p>",
        "{L(...approved.PagePribeh[19]).split(\"\\n\\n\").map(paragraph => (\n        <p key={paragraph}>{emphasizeCopy(paragraph)}</p>\n      ))}"
      ],
      [
        "<p>{E(\"Návrat trval dva roky. Po nehodě jsem ztratil kontrolu nad vlastním tělem, rok strávil na vozíku a dlouhé měsíce se zotavoval po operacích. Změnilo se nejen to, co tělo dokázalo, ale i to, jak jsem vnímal sám sebe. Učil jsem se znovu rozpoznat, co je možné, co už je příliš a co zůstává, když výkon zmizí.\",\"The return took two years. After the accident I lost control of my own body, spent a year in a wheelchair and long months recovering from operations. What changed was not only what my body could do, but also how I saw myself. I had to learn again what was possible, what was too much, and what remained when performance disappeared.\")}</p>",
        "{L(...approved.PagePribeh[17]).split(\"\\n\\n\").map(paragraph => (\n        <p key={paragraph}>{emphasizeCopy(paragraph)}</p>\n      ))}"
      ],
      [
        "<p>{E(\"Pohyb, fyzická kapacita a disciplína byly dlouho tím, o co jsem se opíral. Těžká nehoda a následné kóma ten život během jediného okamžiku přerušily.\",\"Movement, physical capacity and discipline were what I relied on for a long time. A serious accident and the coma that followed interrupted that life in a single moment.\")}</p>",
        "{L(...approved.PagePribeh[15]).split(\"\\n\\n\").map(paragraph => (\n        <p key={paragraph}>{emphasizeCopy(paragraph)}</p>\n      ))}"
      ],
      [
        "<h2 className=\"h-display h2 rv d1\">{L(\"Když tělo i život přestaly být samozřejmostí\",\"When body and life stopped being something I could take for granted\")}</h2><p className=\"page-intro rv d1\">{E(\"Návrat neznamenal pokračovat tam, kde jsem skončil. Znamenal znovu se učit, co tělo unese, čemu můžu věřit a o co se dá opřít, když výkon ani jistota nejsou k dispozici.\",\"Returning did not mean continuing where I had left off. It meant learning again what my body could carry, what I could trust, and what remained to lean on when performance and certainty were gone.\")}</p>",
        "<h2 className=\"h-display h2 rv d1\">{L(...approved.PagePribeh[12])}</h2>\n      {L(...approved.PagePribeh[13]).split(\"\\n\\n\").map(paragraph => (\n        <p className=\"page-intro rv d1\" key={paragraph}>{emphasizeCopy(paragraph)}</p>\n      ))}\n    "
      ],
      [
        "import MobileAbout from \"./mobile/MobileAbout\";",
        "import MobileAbout from \"./mobile/MobileAbout\";\nimport { approved } from \"./mobile/approved-content\";"
      ],
      [
        "Parkour mě naučil hledat cestu. Kalistenika trpělivě stavět sílu a dovednost od základů.",
        "Parkour proměnil celé město v moje hřiště. Kalistenika mi ukázala, kolik let se dá objevovat něco nového i na jediné hrazdě."
      ],
      [
        "Naučily mě pracovat s rovnováhou, dechem a pozorností. Vnímat, kdy tělo potřebuje úsilí a kdy prostor.",
        "Hodně jsem se naučil pohybem. Překvapivě dost i ve chvílích, kdy jsem se ani nehnul. Naučily mě pracovat s rovnováhou, dechem a pozorností. Vnímat, kdy tělo potřebuje úsilí a kdy prostor."
      ],
      [
        "Moje práce nevychází z jedné metody. Vznikala mezi pohybem, pozorností a časem stráveným venku.",
        "Co mají společného stojka, meditace a chůze po padlém kmeni? Při všech třech se hodí mít hlavu tam, kde máš tělo."
      ],
      [
        "<StoryIntroText text={L(\"Jsem osobní trenér v Praze. Síla, kalistenika a schopnost dobře ovládat vlastní tělo a mysl tvoří základ mé práce. Nejvíc mě ale zajímá, jak z jednotlivých tréninků vzniká praxe, kterou člověk dokáže držet sám.\",\"I am a personal trainer in Prague. Strength, calisthenics and the ability to control your own body and mind form the foundation of my work. What interests me most, though, is how individual training sessions become a practice a person can sustain on their own.\")}/>",
        "<StoryIntroText lang={lang}/>"
      ],
      [
        "function StoryIntroText({text}:{text:string}) {return <>{text.split(/(držet sám|sustain on their own)/).map((part,i)=>/^(držet sám|sustain on their own)$/.test(part)?<strong key={i}>{part}</strong>:part)}</>;}\nfunction PagePribeh({ lang }: any) {",
        "function PagePribeh({ lang }: any) {"
      ],
      [
        "PreviewComparison, PreviewBenefits, PreviewWants } from './components/PreviewReading'",
        "PreviewComparison, PreviewBenefits, PreviewWants, StoryIntroText } from './components/PreviewReading'"
      ],
      [
        "c(p.closingLead)",
        "c(collaboration ? p.workClosingLead : p.closingLead)"
      ],
      [
        "<div className=\"opening-actions rv d3\">",
        "<div className=\"opening-actions rv d3\" style={!work && c(p.homeCtaNote) ? {width:\"fit-content\", flexDirection:\"column\"} : undefined}>"
      ],
      [
        ": c(p.cta)}<span aria-hidden=\"true\">↓",
        ": c(p.homeCta)}<span aria-hidden=\"true\">↓"
      ],
      [
        "            {work && <a className=\"price-jump\" href=\"#cenik\">",
        "            {!work && c(p.homeCtaNote) && <small>{c(p.homeCtaNote)}</small>}\n            {work && <a className=\"price-jump\" href=\"#cenik\">"
      ],
      [
        "{L('Co ti chybí','What’s missing')}",
        "{c(p.audienceCloseTitle)}"
      ],
      [
        "<div className=\"responsive-audience-action\"><Go href=\"#rezervace\" cs=\"Chci plán přesně pro mě\" en=\"I want a plan made for me\"/></div>",
        "<div className=\"responsive-audience-action\" style={c(p.homeCtaNote) ? {width:\"fit-content\", textAlign:\"center\"} : undefined}>\n   <Go href=\"#rezervace\" cs={p.homeCta[0]} en=\"I want a plan made for me\"/>\n   {c(p.homeCtaNote) && <small style={{display:\"block\", marginTop:6}}>{c(p.homeCtaNote)}</small>}\n </div>"
      ],
      [
        "<IconWhatsApp/>{c(p.cta)}</a><a className=\"contact-action\" href={previewMail(lang)}><IconMail/>{L(\"Napsat e-mail\",\"Send an email\")}",
        "<IconWhatsApp/>{c(p.closingCallCta)}</a><a className=\"contact-action\" href={previewMail(lang)}><IconMail/>{c(p.closingEmailCta)}"
      ],
      [
        "const ClientEntry = ({ className = \"centry\" }: any) => (",
        "const ClientEntry = ({ className = \"centry\", label = L(\"Vstup pro klienty\", \"Client login\") } = {}) => ("
      ],
      [
        "    {L(\"Vstup pro klienty\", \"Client login\")}\n  </a>\n);",
        "    {label}\n  </a>\n);"
      ],
      [
        "L(\"Už se mnou pracuješ?\", \"Already working with me?\")",
        "L(p.clientStripCs.title, \"Already working with me?\")"
      ],
      [
        "\"V klientské aplikaci máš na jednom místě svůj plán, termíny, záznamy a zdroje k praxi. Přístup je součástí spolupráce.\"",
        "p.clientStripCs.text"
      ],
      [
        "            <ClientEntry />",
        "            <ClientEntry label={L(p.clientStripCs.action, \"Client login\")} />"
      ],
      [
        "<p className=\"kicker label rv\">{c(work?p.workTitle:p.homeKicker)}</p>",
        "<p className=\"kicker label rv\" style={work && lang === \"cs\" ? { whiteSpace: \"pre-line\" } : undefined}>{c(work?p.workTitle:p.homeKicker)}</p>"
      ],
      [
        ">{L(\"15 minut zdarma\",\"Free 15 minutes\")",
        ">{L(\"20 minut zdarma\",\"Free 20 minutes\")"
      ]
    ]
  },
  {
    "path": "src/mobile/MobileShared.tsx",
    "sha": "c759f2bda9d6a4a6973a2cf29c1a53a36d691f7565004a2baef9eee2ae54637a",
    "changes": [
      [
        "previewText(p.homeTitle,lang).split(/(?<=\\.) (?=A |And )/)",
        "previewText(p.homeTitle,lang).split('\\n')"
      ],
      [
        "  const topic=t(page,lang);",
        "  const czechPractice=page==='practice'&&lang==='cs';\n  const topic=czechPractice?copy('PagePraxe',1,lang):t(page,lang);"
      ],
      [
        "<h1 style={czechAbout ? {gridColumn:'1 / -1'} : undefined}>",
        "<h1 style={czechPractice ? {fontSize:'clamp(1.875rem,9.5vw,2.875rem)',maxWidth:'min(62%, 5.8em)',marginLeft:'auto',textWrap:'balance'} : czechAbout ? {gridColumn:'1 / -1'} : undefined}>"
      ],
      [
        "{!czechAbout&&<p className=\"m-hero-service\"",
        "{!czechAbout&&!czechPractice&&<p className=\"m-hero-service\""
      ],
      [
        "{intro&&<p className=\"m-hero-intro\"><RichText>{intro}</RichText></p>}",
        "{intro&&<p className=\"m-hero-intro\"><RichText>{intro}</RichText></p>}{czechPractice&&<p className=\"m-hero-service\">{subtitle}</p>}"
      ],
      [
        "<h1>{page==='home'?'Kryštof Švec':page==='about'?'Kryštof':topic}</h1><p className=\"m-hero-service\" style={preview && page === 'collaboration' && lang === 'cs' ? { whiteSpace: 'pre-line' } : undefined}>{page==='about'?<><span>{lang==='en'?'A trainer':'Trenér,'}</span><span>{lang==='en'?'who spent a year in a wheelchair':'co strávil rok na vozíku'}</span></>:subtitle}</p>",
        "<h1 style={czechAbout ? {gridColumn:'1 / -1'} : undefined}>{page==='home'||czechAbout?'Kryštof Švec':page==='about'?'Kryštof':topic}</h1>{!czechAbout&&<p className=\"m-hero-service\" style={preview && page === 'collaboration' && lang === 'cs' ? { whiteSpace: 'pre-line' } : undefined}>{page==='about'?<><span>A trainer</span><span>who spent a year in a wheelchair</span></>:subtitle}</p>}"
      ],
      [
        "  const subtitle=preview ? previewText(page==='home'?p.homeKicker:p.workTitle,lang) : page==='home'?copy('Opening',0,lang):page==='collaboration'?copy('PageSpoluprace',5,lang):page==='practice'?copy('PagePraxe',3,lang):(lang==='en'?'A trainer who spent a year in a wheelchair':'Trenér, co strávil rok na vozíku');\r\n",
        "  const czechAbout=page==='about'&&lang==='cs';\n  const subtitle=preview ? previewText(page==='home'?p.homeKicker:p.workTitle,lang) : page==='home'?copy('Opening',0,lang):page==='collaboration'?copy('PageSpoluprace',5,lang):page==='practice'?copy('PagePraxe',3,lang):null;\r\n"
      ],
      [
        "p.closingTitle,p.closingLead,p.firstCta",
        "p.closingTitle,collaboration ? p.workClosingLead : p.closingLead,p.firstCta"
      ],
      [
        "p.firstCta,[\"Napsat e-mail\",\"Send an email\"]",
        "p.firstCta,p.closingEmailCta"
      ],
      [
        "<MessageIcon/>{previewText(p.cta,lang)}</a>",
        "<MessageIcon/>{previewText(p.closingCallCta,lang)}</a>"
      ],
      [
        "  const text=copy('ClientStrip',2,lang);",
        "  const cs=lang==='cs'?p.clientStripCs:undefined;\n  const text=cs?.text??copy('ClientStrip',2,lang);"
      ],
      [
        "<h3>{copy('ClientStrip',1,lang)}</h3>",
        "<h3>{cs?.title??copy('ClientStrip',1,lang)}</h3>"
      ],
      [
        "{t('clients',lang)}</a></div>;",
        "{cs?.action??t('clients',lang)}</a></div>;"
      ],
      [
        "<p className=\"m-hero-service\">{page===",
        "<p className=\"m-hero-service\" style={preview && page === 'collaboration' && lang === 'cs' ? { whiteSpace: 'pre-line' } : undefined}>{page==="
      ],
      [
        "[\"15 minut zdarma\",\"Free 15 minutes\"]",
        "[\"20 minut zdarma\",\"Free 20 minutes\"]"
      ]
    ]
  },
  {
    "path": "src/preview-copy.ts",
    "sha": "8abd47f54a597bedc5535cdcc59d0ccf941efcae549cfbeb79c91bb40f54eb65",
    "changes": [
      [
        "  \"terms\": [\r\n    \"Start 4 týdny: 4 individuální tréninky na měsíc od prvního tréninku za 3 200 Kč (800 Kč za trénink). Doporučuju začít tady. Online vedení: cenu domluvíme na hovoru. Termíny domlouváme předem. Úvodní hovor (20 minut) je zdarma.\",\r\n    \"4-Week Start: 4 one-to-one sessions for one month from the first session for CZK 3,200 (CZK 800 per session). I recommend starting here. Online guidance: we agree the price on the call. We agree dates and times in advance. The first call (20 minutes) is free.\"\r\n  ],",
        "  \"terms\": {\r\n    \"cs\": {\r\n      \"title\": \"Start 4 týdny\",\r\n      \"details\": \"Čtyři společné tréninky, plán na míru v aplikaci a moje podpora mezi tréninky. Termíny si domluvíme předem. Na všechny čtyři tréninky máš měsíc od prvního setkání.\",\r\n      \"onlineTitle\": \"Online vedení\",\r\n      \"onlineDetails\": \"Řekni mi, co potřebuješ a jak si naši spolupráci představuješ. Podle toho se domluvíme na ceně.\",\r\n      \"invitation\": \"Ceník už znáš. Teď bych rád poznal tebe.\"\r\n    },\r\n    \"en\": \"4-Week Start: 4 one-to-one sessions for one month from the first session for CZK 3,200 (CZK 800 per session). I recommend starting here. Online guidance: we agree the price on the call. We agree dates and times in advance. The first call (20 minutes) is free.\"\r\n  },"
      ],
      [
        "Kolik to stojí?",
        "Kolik to stojí a co je v ceně?"
      ],
      [
        "Start 4 týdny stojí 3 200 Kč. Celý ceník je hned pod tímhle.",
        "Za 3 200 Kč máš čtyři hodinové tréninky, plán na míru a přístup do mé aplikace. A když si ve čtvrtek večer nebudeš vědět rady s nějakým cvikem? Napíšeš mi. I to je v ceně."
      ],
      [
        "Zobrazit ceník ↓",
        "Zobrazit celý ceník ↓"
      ],
      [
        "Když chceš výsledek rychleji a bez zranění. · Když máš za sebou pár pokusů, které nevydržely. · Když nechceš nic vymýšlet. · Když chceš, aby na tebe někdo čekal.",
        "Video ti ukáže, jak se dělá dřep. Já se podívám, jak ho děláš ty. A zatímco video si můžeš pustit „někdy“, já na tebe čekám v úterý v osm."
      ],
      [
        "V Praze, uvnitř nebo venku podle toho, na čem pracujeme. Konkrétní místo domluvíme před prvním setkáním. Nebo online odkudkoli. Mezi tréninky posilovnu nepotřebuješ: základ je vlastní váha.",
        "V Praze trénujeme uvnitř i venku. Místo si domluvíme předem. Online se můžeme potkat klidně u tebe v obýváku. Cvičíme hlavně s vlastní vahou, takže posilovnu nepotřebuješ. Možná jen trochu posuneš stolek."
      ],
      [
        "Navážeme. Plán se přizpůsobí a jedeme dál. Žádné výčitky.",
        "Vynechané tréninky mi nedlužíš. A jestli už třetí den přemýšlíš, co mi napsat za „Promiň, že…“, klidně to celé smaž. Stačí „Kdy se uvidíme?“"
      ],
      [
        "Chci vědět, jak si poskládat dobrý trénink.",
        "Naučíš mě sestavit si vlastní trénink?"
      ],
      [
        "Na prvním tréninku ti ho poskládám a ukážu proč. Odejdeš s tréninkovým plánem na míru.",
        "Jo. Už na první hodině spolu sestavíme tvůj plán. A já budu přemýšlet nahlas. Proč zrovna tenhle cvik? Proč hned na začátku? A co klidně vynechat, když máš jen dvacet minut?"
      ],
      [
        "Ano. Trénink postavím tak, aby nebolel, a posílíme to, co tě drží. Když je bolest ostrá nebo se zhoršuje, nejdřív ji necháme prohlédnout.",
        "Často ano. A když mi řekneš „Tady už to bolí“, nemusíš dodávat „ale já to vydržím“. Zastavíme se a najdeme jinou cestu."
      ],
      [
        "Na start stačí jeden trénink týdně se mnou a dvakrát 30 minut podle plánu. Termíny domluvíme podle tvého týdne.",
        "Vozíš děti na trénink? Co kdybys měl v tu dobu svůj? Třeba v parku vedle hřiště. V aplikaci budeš mít všechno připravené."
      ],
      [
        "Silnější se budeš cítit už během prvních týdnů. Viditelná změna přichází s pravidelností. Proto začínáme Startem 4 týdny.",
        "Záleží, kam se díváš. V zrcadle to může chvíli trvat. Ale už za pár týdnů si možná při tréninku řekneš „Počkej, tohle mi minule přišlo těžké?“"
      ],
      [
        "Je to osobní trénink: síla, pohyb a dovednosti. Navíc se naučíš číst své tělo a držet praxi i v těžkém týdnu. Proto to vydrží.",
        "Fitness je součástí toho, co dělám. Chci, abys měl silné tělo, uměl ho používat a s chutí objevoval, co všechno ještě dokáže."
      ],
      [
        "Ano. Silový trénink zpevní tělo a pomůže ti shodit. Na hovoru si řekneme, co dalšího v týdnu změnit, aby výsledek přišel rychleji. Žádné drastické diety.",
        "Ano. Vedle silového tréninku se společně podíváme na tvoje stravovací návyky a pohyb během dne. Najdeme změny, které dokážeš dlouhodobě udržet. Žádné drastické diety."
      ],
      [
        "Ano. Začneme přesně tam, kde jsi. První trénink nastaví úroveň jen pro tebe.",
        "Napadlo tě, že by ses měl nejdřív trochu dostat do formy, než ke mně přijdeš? Tuhle část už můžeme zvládnout spolu. Obtížnost nastavíme přesně pro tebe."
      ],
      [
        "export const previewWhatsApp =",
        "const czechFaqPriority: Record<string, number> = { \"preview-single\": 2, \"preview-4\": 1 };\r\nexport const previewFaq = (lang: string) => {\r\n  const items = previewCopy.faq.filter(item => previewText(item.question, lang));\r\n  if (lang === \"en\") return items;\r\n  return items.sort((a, b) => (czechFaqPriority[b.id] ?? 0) - (czechFaqPriority[a.id] ?? 0));\r\n};\r\nexport const previewWhatsApp ="
      ],
      [
        "  \"faq\": [\r\n",
        "  \"faq\": [\r\n    {\r\n      \"id\": \"preview-single\",\r\n      \"question\": [\r\n        \"Můžu si nejdřív vyzkoušet jeden trénink?\"\r\n      ],\r\n      \"answer\": [\r\n        \"Jasně. Za 1 000 Kč máme hodinu pro sebe. Vyzkoušíš si, jak spolu trénujeme, a uvidíš, jestli ti to se mnou sedí.\"\r\n      ],\r\n      \"label\": [\r\n        \"Chci první trénink →\"\r\n      ],\r\n      \"target\": \"first\"\r\n    },\r\n"
      ],
      [
        "\"Jak, kdy a proč?\"",
        "\"Co tě ještě zajímá?\""
      ],
      [
        "[\r\n      [\r\n        \"Napíšeš mi na WhatsApp.\",\r\n        \"Message me on WhatsApp.\"\r\n      ],\r\n      [\r\n        \"Domluvíme si setkání. Najdeme 3 důvody, proč ti to zatím nejde. Odejdeš s jasným rozhodnutím.\",\r\n        \"We arrange a meeting. We find 3 reasons it hasn’t worked yet. You leave with a clear decision.\"\r\n      ]\r\n    ]",
        "[\r\n      [\r\n        \"Napiš mi na WhatsApp.\",\r\n        \"Message me on WhatsApp.\"\r\n      ],\r\n      [\r\n        \"Během 20 minut zdarma si ujasníme, co tě zatím brzdí, jak ti můžu pomoct a čím začít. Nebo si rovnou domluvíme první trénink.\",\r\n        \"We arrange a meeting. We find 3 reasons it hasn’t worked yet. You leave with a clear decision.\"\r\n      ]\r\n    ]"
      ],
      [
        "[\r\n      [\r\n        \"Přístup k vlastní aplikaci a první cyklus tréninků.\",\r\n        \"Access to your own app and your first training cycle.\"\r\n      ],\r\n      [\r\n        \"4 tréninky za měsíc a plán mezi nimi v aplikaci. Po měsíci se podíváme na výsledky a domluvíme další krok.\",\r\n        \"4 sessions in a month and a plan in between in the app. After a month we review results and agree the next step.\"\r\n      ]\r\n    ]",
        "[\r\n      [\r\n        \"I beze mě víš, co cvičit.\",\r\n        \"Access to your own app and your first training cycle.\"\r\n      ],\r\n      [\r\n        \"Čtyři společné tréninky a mezi nimi plán na míru s ukázkami cviků v aplikaci. Po měsíci se podíváme, kam ses posunul a jak dál.\",\r\n        \"4 sessions in a month and a plan in between in the app. After a month we review results and agree the next step.\"\r\n      ]\r\n    ]"
      ],
      [
        "Přijdeš na první trénink.",
        "Na první trénink nemusíš trénovat."
      ],
      [
        "60 minut. Otestujeme, kde jsi, nastavíme cíl a získáš tréninkový plán na míru.",
        "Přijď tak, jak na tom právě jsi. Řekneš mi, co chceš zvládnout, a společně vyzkoušíme, kde začít."
      ],
      [
        "800 Kč za trénink.",
        "800 Kč za hodinový trénink při předplacení. Plán a moje podpora mezi tréninky jsou v ceně."
      ],
      [
        "4 tréninky jednotlivě by stály 4 000 Kč. Ve Startu 4 týdny zaplatíš 3 200 Kč.",
        "4 týdny spolu za 3 200 Kč"
      ],
      [
        "15 minut",
        "20 minut",
        24
      ],
      [
        "  \"why\": [\r\n    \"Proč 4 týdny? Za měsíc ucítíš, že jsi silnější, a uvidíš, že plán drží i v horším týdnu.\",\r\n    \"Why 4 weeks? In a month you’ll feel stronger and see the plan holds even in a worse week.\"\r\n  ],\r\n",
        "  \"why\": [\r\n    {\r\n      \"question\": \"Proč 4 týdny?\",\r\n      \"answer\": \"Na prvním tréninku poznáš, jestli ti sedím já. Za měsíc i to, jestli ti sedí náš plán.\"\r\n    },\r\n    \"Why 4 weeks? You will start enjoying it and see that the plan holds up even during a difficult week.\"\r\n  ],\r\n"
      ],
      [
        "  \"weekTitle\": [\r\n    \"Jak bude vypadat tvůj týden (příklad):\",\r\n    \"What your week looks like (example):\"\r\n  ],\r\n  \"week\": [\r\n    \"Úterý ráno · 60 minut se mnou. Víš přesně, co děláš a proč. · Čtvrtek a sobota · 20 minut podle plánu v aplikaci, doma, venku nebo na cestách. · Neděle · zapíšeš, jak to šlo. Já podle toho upravím další týden.\",\r\n    \"Tuesday morning · 60 minutes with me. You know exactly what you’re doing and why. · Thursday and Saturday · 20 minutes from your app plan, at home, outdoors or while travelling. · Sunday · you log how it went. I adjust next week from that.\"\r\n  ],\r\n",
        "  \"weekTitle\": [\r\n    \"Jak může vypadat tvůj týden?\",\r\n    \"What your week looks like (example):\"\r\n  ],\r\n  \"week\": [\r\n    {\r\n      \"summary\": \"Hodina spolu. Dvě půlhodiny po svém.\",\r\n      \"paragraphs\": [\r\n        [\"V úterý ráno\", \"spolu trénujeme. Zkoušíme, co ti sedí, a připravíme tě na samostatné cvičení.\"],\r\n        [\"Ve čtvrtek a v sobotu\", \"si najdeš půlhodinu pro sebe. V aplikaci máš všechno připravené.\"],\r\n        [\"Během týdne\", \"mi dáš vědět, co ti šlo, co tě bavilo a co potřebuješ.\"]\r\n      ]\r\n    },\r\n    \"Tuesday morning · 60 minutes with me. You know exactly what you’re doing and why. · Thursday and Saturday · 30 minutes from your app plan, at home, outdoors or while travelling. · Throughout the week · you log how it went. I adjust next week from that.\"\r\n  ],\r\n"
      ],
      [
        "Zesílíš. Zhubneš. A tentokrát vydržíš.",
        "Stůj při svém těle.\\nPro radost z pohybu, rovnováhu a zdraví."
      ],
      [
        "You’ll get stronger. You’ll lose fat. And this time it’ll last.",
        "Be on your body’s side.\\nFor the joy of movement, balance and health."
      ],
      [
        "Síla s vlastní vahou a plán, který unese i těžký týden. Ty jen přijdeš, zbytek vedu já.",
        "Chci ti pomoct lépe poznat své tělo a najít si vlastní cestu k pohybu. Takovou, po které s radostí půjdeš dál i beze mě."
      ],
      [
        "    \"Najdeme 3 důvody, proč ti to zatím nejde, a tvůj první krok.\",",
        "    \"Máš konkrétní cíl, nebo se jen chceš víc hýbat? Společně vymyslíme, čím začít.\","
      ],
      [
        "  \"homeKicker\": [",
        "  \"homeCta\": [\r\n    \"Domluv si úvodní hovor zdarma\",\r\n    \"Book your free 15 minutes\"\r\n  ],\r\n  \"homeCtaNote\": [\"15 minut · Nezávazně\", \"\"],\r\n  \"homeKicker\": ["
      ],
      [
        "Co od svého těla opravdu chceš?",
        "Jak se chceš ve svém těle cítit?"
      ],
      [
        "Líbit se sobě i ostatním.",
        "Jako doma."
      ],
      [
        "  \"audienceClose\": [",
        "  \"audienceCloseTitle\": [\"Co když ti nechybí vůle?\", \"What’s missing\"],\r\n  \"audienceClose\": ["
      ],
      [
        "Všechno tohle jde. Nechybí ti vůle. Chybí ti plán na míru a někdo, kdo tě povede.",
        "Možná ti jen chybí způsob, jak se hýbat, který tě bude bavit a zapadne do tvého života. Pojďme ho společně najít."
      ],
      [
        "  \"oldWays\": [",
        "  \"comparisonFrom\": [\"Co možná znáš\", \"Old way\"],\r\n  \"comparisonTo\": [\"Kam spolu míříme\", \"New practice\"],\r\n  \"oldWays\": ["
      ],
      [
        "Nahodilé cvičení z internetu a hádání",
        "Znám spoustu cviků, ale nevím, které si vybrat."
      ],
      [
        "Plán na míru a trenér, který zná tvé potřeby",
        "Vím, co cvičím, proč a jak mi to pomáhá."
      ],
      [
        "Pořád stejné cvičení, co nepřináší výsledky",
        "Cvičím podle plánu, i když mi něco nesedí."
      ],
      [
        "Tělo, co vypadá dobře a hlavně tě podrží i ve stáří",
        "Rozumím svému tělu a poznám, kdy přidat a kdy ubrat."
      ],
      [
        "Trénink, do kterého se nutíš",
        "Do cvičení se musím pořád nutit."
      ],
      [
        "Systém, co tě i přes těžký týden ponese a dodá energii",
        "Pohyb mě baví a přirozeně patří do mého života."
      ],
      [
        "Plán, co platí jen v dobrých dnech, je ztrátou tvé energie a času.",
        "Přeju ti, aby se z „ještě musím cvičit“ stalo „konečně si můžu zacvičit“."
      ],
      [
        "Co z toho budeš mít?",
        "Jak poznáš, že trénink funguje?"
      ],
      [
        "Zhubneš a zpevníš se.",
        "Zhubnout, zesílit a líbit se sobě."
      ],
      [
        "V zrcadle konečně uvidíš tělo svých snů.",
        "Cítit se dobře ve svém těle. V oblečení i bez něj."
      ],
      [
        "Silné, spolehlivé tělo, co nebolí.",
        "Silné tělo, na které je spoleh."
      ],
      [
        "Doběhneš autobus. Nákup, dítě v náručí i pět pater schodů zvládneš bez funění.",
        "Doběhneš autobus. Vyneseš nákup do pátého patra bez funění a zvedneš dítě do náruče bez obav, co na to záda."
      ],
      [
        "Více energie.",
        "Víc energie na celý den."
      ],
      [
        "Ráno vstaneš svěží a večer ti zbyde síla na své lidi i na sebe.",
        "Ráno vstaneš svěží a večer ti zbyde síla na sebe i na své lidi."
      ],
      [
        "Budeš se hýbat lehce i v sedmdesáti.",
        "Hýbat se lehce i v sedmdesáti."
      ],
      [
        "Komplexní trénink a síla jsou tvoje pojistka na dlouhý život.",
        "Chodit po horách, tančit, hrát si s vnoučaty a pořád objevovat, co všechno tvoje tělo dokáže."
      ],
      [
        "Sebevědomí a živost.",
        "Cítit se svobodně ve svém těle."
      ],
      [
        "Přestaneš řešit okolí a najdeš svou vlastní hodnotu.",
        "Méně přemýšlet nad tím, jak u pohybu vypadáš, a víc si užívat, jak se při něm cítíš."
      ],
      [
        "Začneš kvůli postavě. Vydržíš, protože si své tělo a pohyb zamiluješ.",
        "Pohyb je způsob, jak říct ano. Výletu, tanci, dobrodružství i obyčejnému dni."
      ],
      [
        "15 minut zdarma.",
        "Úvodní hovor zdarma."
      ],
      [
        "Najdeme 3 důvody, proč ti to zatím nejde. Odejdeš s jasným rozhodnutím.",
        "Za 15 minut si ujasníme, co potřebuješ, jak ti můžu pomoct a jaký první krok ti dává smysl."
      ],
      [
        "60 minut. Otestujeme, kde jsi, nastavíme cíl a získáš tréninkový plán na míru.",
        "Za 60 minut budeš vědět, co cvičit, jak a proč. Společně si stanovíme cíl a sestavím ti plán na míru."
      ],
      [
        "Co o mně říkají klienti?",
        "Jaké to je trénovat se mnou?"
      ],
      [
        "  \"reviewLead\": [\r\n    \"Nejčastěji: chuť se vracet a víc energie.\",",
        "  \"reviewLead\": [\r\n    \"\","
      ],
      [
        "Na tréninku jsem tvůj osobní roztleskávač a rovnocenný přítel. Fandím ti, hecuju tě a raduju se z každého tvého pokroku.",
        "Někdy tě hecnu, jindy tě přibrzdím. A když se ti něco povede poprvé, těžko říct, kdo z nás má větší radost."
      ],
      [
        "\"Jsem Kryštof. Pohyb byl tím, o co jsem se vždy opíral. Pak přišla těžká nehoda. Rok jsem strávil na vozíku a návrat mi trval dva roky. Až potom jsem se stal trenérem na plný úvazek. Teď chápu, proč je zdraví a tohle tělo ta nejcennější věc a jasná priorita. Rok jsem vedl studio jako hlavní trenér. Celkem jsem trénoval víc než 100 lidí. Nehoda není moje kvalifikace, ale vysvětluje, proč tuhle práci beru vážně.\"",
        "\"Znám i radost, když se ti něco povede znovu.\\n\\nPo těžké nehodě jsem strávil rok na vozíku. Návrat k pohybu mi trval dva roky. Znovu jsem se učil vnímat své tělo, důvěřovat mu a mít radost i z malých pokroků.\\n\\nDnes se trénování věnuju naplno. Rok jsem vedl studio jako hlavní trenér a pracoval jsem už s více než stovkou lidí.\""
      ],
      [
        "Chceš začít dřív, než zase řekneš „od pondělí“?",
        "A co chceš zvládnout ty?"
      ],
      [
        "Rezervuj si první trénink v Praze nebo online. Za 60 minut víš, kde jsi, máš cíl a plán na míru.",
        "Na prvním tréninku v Praze nebo online si za 60 minut vyzkoušíš, co ti sedí, a sestavím ti plán na míru."
      ],
      [
        "\"Ahoj Kryštofe, chci si rovnou domluvit první trénink (60 minut).\\n\\nCo chci zvládnout:\\n\\nKde chci trénovat (Praha / online):\\n\\nKdy se mi to hodí:\"",
        "\"Ahoj Kryštofe, chci si s tebou domluvit první trénink. Kdy máš volno?\""
      ],
      [
        "  \"callMessage\": [\r\n    \"Ahoj Kryštofe, chci si domluvit 15 minut zdarma.\\n\\nCo chci zvládnout:\\n\\nKde chci trénovat (Praha / online):\\n\\nKdy se mi to hodí:\",\r\n    \"Hi Kryštof, I’d like to book the free 15 minutes.\\n\\nWhat I want to achieve:\\n\\nWhere I want to train (Prague / online):\\n\\nWhen suits me:\"\r\n  ],\r\n",
        "  \"emailMessage\": [\r\n    \"Ahoj Kryštofe,\\r\\n\\r\\n\",\r\n    \"Hi Kryštof, I’d like to book the free 15 minutes.\\n\\nWhat I want to achieve:\\n\\nWhere I want to train (Prague / online):\\n\\nWhen suits me:\"\r\n  ],\r\n  \"callMessage\": [\r\n    \"Ahoj Kryštofe, zajímá mě, jak by mohla vypadat naše spolupráce. Kdy si můžeme na 15 minut zavolat?\",\r\n    \"Hi Kryštof, I’d like to book the free 15 minutes.\\n\\nWhat I want to achieve:\\n\\nWhere I want to train (Prague / online):\\n\\nWhen suits me:\"\r\n  ],\r\n"
      ],
      [
        "previewText(previewCopy.callMessage,lang)",
        "previewText(previewCopy.emailMessage,lang)"
      ],
      [
        "lang === \"en\" ? \"Free 15 minutes\" : \"15 minut zdarma\"",
        "lang === \"en\" ? \"Free 15 minutes\" : \"Dotaz ke spolupráci\""
      ],
      [
        "\"Start 4 týdny · osobní trénink Praha a online\"",
        "\"Start 4 týdny · Osobní trénink v Praze i online\""
      ],
      [
        "\"Za 4 týdny zesílíš, zpevníš se a přestaneš začínat od pondělí.\"",
        "\"Stůj při svém těle.\\nJá budu stát při tobě.\""
      ],
      [
        "\"Bez hodin v posilovně a bez drastických diet. Ty jen přijdeš, zbytek vedu já.\"",
        "\"Během čtyř týdnů společně najdeme způsob, jak trénovat, aby tě pohyb bavil, posiloval a přirozeně zapadl do tvého života.\""
      ],
      [
        "  \"now\": [\r\n    \"Začínáš od pondělí. Pár týdnů to jde. Pak přijde práce, únava nebo bolest a jsi zase na začátku.\"",
        "  \"nowTitle\": [\r\n    \"Kde jsem teď\",\r\n    \"Now\"\r\n  ],\r\n  \"now\": [\r\n    \"Vím, že mi pohyb dělá dobře. Přesto je to často první věc, kterou ve svém životě odsunu, když toho mám moc.\""
      ],
      [
        "  \"destination\": [\r\n    \"Silnější a lehčí tělo, které se ti líbí. Energie na celý den. Pohyb, na který se těšíš.\"",
        "  \"destinationTitle\": [\r\n    \"Kam chci dojít\",\r\n    \"Where you want to be\"\r\n  ],\r\n  \"destination\": [\r\n    \"Chci mít víc síly, cítit se dobře ve svém těle a mít z pohybu takovou radost, že si na něj čas přirozeně najdu.\""
      ],
      [
        "Nevíš, kde začít.",
        "V mobilu mám uloženou spoustu cviků. Stejně nevím, co cvičit."
      ],
      [
        "Dostaneš plán na míru a vedení krok za krokem. Víš, co cvičit, jak na to a proč.",
        "Klidně mi je ukaž. Společně vybereme ty, které ti dávají smysl, vyzkoušíme je a poskládáme z nich tvůj trénink."
      ],
      [
        "Motivace ti nevydrží.",
        "Někdy mám na sebe sotva deset minut. Má to vůbec cenu?"
      ],
      [
        "Pevné termíny ti pomůžou udržet pravidelnost. Společně hledáme radost, hru a smysl v pohybu, aby ses na trénink těšil.",
        "Má. Někdy ti dá víc deset minut, kdy si hlídáš techniku, než hodina, kdy už hlídáš jen čas."
      ],
      [
        "Nudí tě to, nebo tě něco bolí.",
        "Pořád dokola počítat opakování? To mě nebaví."
      ],
      [
        "Každý trénink je jiný. Když tě něco bolí, najdeme pohyb, který nám to pomůže vyřešit.",
        "Tak si sedneme na zem. A teď schválně, kolika různými způsoby se dokážeme zvednout? I takhle může vypadat trénink."
      ],
      [
        "Ten rozdíl překleneme spolu. Krok za krokem.",
        "Beru tvoje cíle vážně.\\nSám sebe o něco míň."
      ],
      [
        "Je to pro tebe, když…",
        "Klidně mi hned na začátku řekni…"
      ],
      [
        "vážíš si svého těla a chceš se dožít spousty let v síle,",
        "Chci se prostě líbit sám sobě."
      ],
      [
        "chceš zhubnout, zpevnit se a líbit se sobě i ostatním,",
        "Potřebuju, aby mě někdo občas trochu dokopal."
      ],
      [
        "máš za sebou spoustu nových začátků,",
        "Stydím se cvičit před ostatními."
      ],
      [
        "nechceš přemýšlet, co a jak cvičit,",
        "Chci z tréninku odcházet s energií. Ještě mám plány na večer."
      ],
      [
        "máš málo času, protože práce a rodina,",
        "Chci si umět dopřát odpočinek bez výčitek."
      ],
      [
        "zlobí tě záda nebo kolena a chceš vědět, jak přizpůsobit cvičení tomu, co zvládáš.",
        "Už jsem začínal tolikrát, že si moc nevěřím."
      ],
      [
        "  \"forClose\": [",
        "  \"forReply\": [\r\n    \"Na tréninku ti řeknu, co vidím já. A stejně tak mě bude zajímat, co cítíš ty.\",\r\n    \"\"\r\n  ],\r\n  \"forClose\": ["
      ],
      [
        "Sedí na tebe aspoň dvě věty? Čti dál.",
        "Budu rád, když se budeš těšit na tréninky se mnou. Ještě radši, když se budeš těšit i na ty beze mě."
      ],
      [
        "\"Přístup k vlastní aplikaci a první cyklus tréninků\"",
        "\"Čtyři hodinové tréninky se mnou a plán na míru v mé vlastní aplikaci. I když cvičíš sám, víš přesně, co dělat a proč.\""
      ],
      [
        "Vstupní test a cíl",
        "Za měsíc budu mít radost, když…"
      ],
      [
        "Víš, kde jsi a kam se za 4 týdny dostaneš.",
        "Konec téhle věty je na tobě. Začátek vymyslíme spolu."
      ],
      [
        "Síla, technika, postava. Z tréninku odcházíš s energií.",
        "Síla v těle. Klid v hlavě. Radost z pohybu."
      ],
      [
        "Vlastní klientská aplikace",
        "Moje aplikace, tvůj prostor"
      ],
      [
        "Plán, termíny, záznamy a zdroje k praxi na jednom místě. Víš, co dělat i beze mě.",
        "Tvůj plán, ukázky cviků, pokroky i naše společné termíny na jednom místě."
      ],
      [
        "Úprava podle tvého týdne",
        "Život má občas vlastní plány"
      ],
      [
        "Když týden nevyjde, plán se přizpůsobí. Žádné výčitky.",
        "Já ti podle nich upravím ten tréninkový."
      ]
    ]
  },
  {
    "path": "src/mobile/MobileHomePreview.tsx",
    "sha": "ebccd973457236fa6ee00d982decf500f466f5b9dce491d8ee5ab58f2111d001",
    "changes": [
      [
        "<TextLink href=\"#rezervace\">{c(p.cta)}</TextLink>",
        "\r\n    {c(p.homeCtaNote) ? <>\r\n     <a className=\"m-text-link\" href=\"#rezervace\" style={{marginTop:\"clamp(10px, 10svh - 30px, 28px)\"}}>{c(p.homeCta)}</a>\r\n     <small style={{display:\"block\", textAlign:\"center\", marginTop:6, lineHeight:1.35}}>{c(p.homeCtaNote)}</small>\r\n    </> : <TextLink href=\"#rezervace\">{c(p.homeCta)}</TextLink>}\r\n   "
      ],
      [
        "<h3>{lang==='en'?\"What’s missing\":'Co ti chybí'}</h3><p>{c(p.audienceClose)}</p><TextLink href=\"#rezervace\">{lang==='en'?'I want a plan made for me':'Chci plán přesně pro mě'}</TextLink>",
        "\r\n    <h3>{c(p.audienceCloseTitle)}</h3>\r\n    <p>{c(p.audienceClose)}</p>\r\n    <TextLink href=\"#rezervace\">{lang==='en'?'I want a plan made for me':c(p.homeCta)}</TextLink>\r\n    {c(p.homeCtaNote) && <small style={{display:\"block\", textAlign:\"right\", marginTop:6, lineHeight:1.35}}>{c(p.homeCtaNote)}</small>}\r\n   "
      ],
      [
        "import { mobilePreviewCopy as p, PreviewSteps }",
        "import { CoachBio, mobilePreviewCopy as p, PreviewSteps }"
      ],
      [
        "<p className=\"m-about-bio m-bio-highlight-practice\">{c(p.bio)}</p>",
        "<CoachBio lang={lang} className=\"m-about-bio m-bio-highlight-practice\"/>"
      ]
    ]
  },
  {
    "path": "src/mobile/PreviewDetails.tsx",
    "sha": "b2a2c7e60ee5fc105284e096da5c8114635623a302371f115f48b6e5856a279e",
    "changes": [
      [
        " firstCta:['Chci první trénink','I want my first session'],",
        " workClosingLead:['Třeba první muscle-up. Nebo se na cvičení zase těšit. Na první hodině v Praze nebo online společně zjistíme, kde začít.',previewCopy.closingLead[1]],\n firstCta:['Chci první trénink','I want my first session'],"
      ],
      [
        "export function PriceNote({lang}:{lang:string}) {\n return <p className=\"small\">{previewText(previewCopy.priceSmall,lang)}{' '}\n  <a className=\"price-jump\" href=\"#cenik\">{lang==='en'?'Full price list':'Celý ceník'}</a>\n </p>;\n}\n\n",
        "export function StartPrice({ lang, mobile = false }: { lang: string; mobile?: boolean }) {\n  const en = lang === 'en';\n  const c = (pair: readonly string[]) => previewText(pair, lang);\n  const call = previewWhatsApp(lang);\n  return <div className={mobile ? 'preview-work-price' : 'responsive-work-price'}>\n    <p><strong className={en ? undefined : 'start-total'}>{c(previewCopy.price)}</strong></p>\n    <p className=\"small\">{c(previewCopy.priceSmall)}{en ? ' ' : <br/>}\n      <a className=\"price-jump\" href=\"#cenik\">{en ? 'Full price list' : 'Celý ceník'}</a>\n    </p>\n    <a className={mobile ? 'preview-work-button' : 'responsive-work-button'} href={previewWhatsApp(lang, true)} target=\"_blank\" rel=\"noopener noreferrer\">{c(mobilePreviewCopy.firstCta)}</a>\n    {en ? (\n      <a className={mobile ? 'm-text-link release-consultation' : 'release-consultation'} href={call} target=\"_blank\" rel=\"noopener noreferrer\">Still unsure? Book 20 free minutes.</a>\n    ) : <>\n      <p className=\"small start-message\">Stačí mi napsat na WhatsApp.</p>\n      <p className=\"small start-call\">Nebo si nejdřív zavoláme.<br/>\n        <a href={call} target=\"_blank\" rel=\"noopener noreferrer\">20 minut zdarma a nezávazně.</a>\n      </p>\n    </>}\n  </div>;\n}\n\n"
      ],
      [
        "Hovor zdarma · 15 min",
        "Hovor zdarma · 20 min"
      ],
      [
        "import { previewCopy, previewText }",
        "import { previewCopy, previewText, previewWhatsApp }"
      ],
      [
        " why:['Proč 4 týdny? Začne tě to bavit a uvidíš, že plán drží i v horším týdnu.','Why 4 weeks? You will start enjoying it and see that the plan holds up even during a difficult week.'],\n};\n\n",
        "};\n\nexport function StartReason({ lang }: { lang: string }) {\n  const reason = previewCopy.why[lang === 'en' ? 1 : 0];\n  if (typeof reason === 'string') return <>{reason}</>;\n  return <><strong>{reason.question}</strong><br/>{reason.answer}</>;\n}\n\n"
      ],
      [
        " week:previewCopy.week.map(text=>text.replace('20 minut','30 minut').replace('20 minutes','30 minutes').replace('Neděle','Průběžně').replace('Sunday','Throughout the week')),\n why:['Proč 4 týdny? Začne tě to bavit a uvidíš, že plán drží i v horším týdnu.','Why 4 weeks? You will start enjoying it and see that the plan holds up even during a difficult week.'],\n};",
        " why:['Proč 4 týdny? Začne tě to bavit a uvidíš, že plán drží i v horším týdnu.','Why 4 weeks? You will start enjoying it and see that the plan holds up even during a difficult week.'],\n};\n\nexport function TrainingWeek({ lang }: { lang: string }) {\n  const title = previewText(previewCopy.weekTitle, lang);\n  const week = previewCopy.week[lang === 'en' ? 1 : 0];\n  if (typeof week === 'string') {\n    return <>\n      <h3>{title.split(/(\\([^)]*\\))/).map((part, index) => part.startsWith('(')\n        ? <span className=\"preview-week-example\" key={index}>{part}</span> : part)}</h3>\n      <p>{week}</p>\n    </>;\n  }\n  return <>\n    <h3 style={{ marginBottom: '0.35em', textWrap: 'balance' }}>{title}</h3>\n    <p style={{ textWrap: 'balance' }}><strong>{week.summary}</strong></p>\n    {week.paragraphs.map(([day, text]) => (\n      <p key={day} style={{ marginTop: '0.85em' }}><strong>{day}</strong>{' '}{text}</p>\n    ))}\n  </>;\n}"
      ],
      [
        "Stará cesta, nebo nová praxe?",
        "Jak se může změnit tvůj vztah k pohybu?"
      ],
      [
        "export function PriceNote({lang}:{lang:string}) {",
        "export function CoachBio({ lang, className }: { lang: string; className: string }) {\n  const text = previewText(mobilePreviewCopy.bio, lang);\n  return text.split('\\n\\n').map((paragraph, index) => (\n    <p key={paragraph} className={className} style={index ? { marginTop: '0.85em' } : undefined}>\n      {paragraph}\n    </p>\n  ));\n}\n\nexport function PriceNote({lang}:{lang:string}) {"
      ],
      [
        "Moje celé akreditované vzdělání a osobní příběh",
        "Můj příběh a vzdělání"
      ],
      [
        " firstCta:['Chci první trénink','I want my first session'],",
        " firstCta:['Chci první trénink','I want my first session'],\n closingCallCta:['Hovor zdarma · 15 min',previewCopy.cta[1]],\n closingEmailCta:['Napiš e-mail','Send an email'],"
      ],
      [
        "export const mobilePreviewCopy={...previewCopy,",
        "export const mobilePreviewCopy={...previewCopy,\n clientStripCs: {\n   title: 'Už spolu trénujeme?',\n   text: 'Tvůj plán, termíny a pokroky na jednom místě.',\n   action: 'Vstoupit do aplikace',\n },"
      ],
      [
        "destination:['Silnější a lehčí tělo, které se ti líbí. Energie na celý den. Sebevědomí a klid ve svém těle. Pohyb, na který se těšíš.',",
        "destination:[previewCopy.destination[0],"
      ],
      [
        "needsClose:['Ten rozdíl překonáme spolu.\\nKrok za krokem.',",
        "needsClose:[previewCopy.needsClose[0],"
      ],
      [
        " forItems:previewCopy.forItems.map(pair=>pair.map(text=>{const sentence=text.replace('máš málo času, protože práce a rodina,','máš málo času kvůli práci a rodině.').replace('v síle,','v síle a bez bolesti.').replace('many strong years ahead,','many strong, pain-free years ahead.').replace(/[,.;]$/,'.');return sentence.charAt(0).toUpperCase()+sentence.slice(1);})),",
        " forItems:previewCopy.forItems.map(([cs,en])=>{\n   const sentence=en.replace('many strong years ahead,','many strong, pain-free years ahead.').replace(/[,.;]$/,'.');\n   return [cs,sentence.charAt(0).toUpperCase()+sentence.slice(1)];\n }),"
      ]
    ]
  },
  {
    "path": "src/components/PreviewReading.tsx",
    "sha": "16736089724c5fe87eaee602569d9b494e29a9d09dc21873285c5901d46c8ba1",
    "changes": [
      [
        "export function PreviewComparisonKey({lang}:{lang:string}) {",
        "export function StoryIntroText({lang,mobile=false}:{lang:string;mobile?:boolean}) {\n  if (lang === 'en') return <>{!mobile && 'I am a personal trainer in Prague. '}Strength, calisthenics and the ability to control your own body and mind form the foundation of my work. What interests me most, though, is how individual training sessions become a practice a person can <strong>sustain on their own</strong>.</>;\n  return <>\n    <strong style={{fontFamily:'var(--ff-body)'}}>Baví mě stát na rukou. Po roce na vozíku si ale o to víc vážím toho, že můžu stát na vlastních nohou.</strong>\n    <span style={{display:'block',marginTop:'0.8em'}}>Jsem osobní trenér v Praze a rád ti pomůžu objevit, co všechno tvoje tělo a mysl dokážou.</span>\n  </>;\n}\n\nexport function PreviewComparisonKey({lang}:{lang:string}) {"
      ],
      [
        "<span>✕ {lang==='en'?'Old way':'Stará cesta'}</span><strong>✓ {lang==='en'?'New practice':'Nová praxe'}</strong>",
        "<span>✕ {previewText(p.comparisonFrom,lang)}</span><strong>✓ {previewText(p.comparisonTo,lang)}</strong>"
      ],
      [
        "<span className=\"preview-pair-label\">✕ {lang==='en'?'Old way':'Stará cesta'}</span>",
        "<span className=\"preview-pair-label\">✕ {c(p.comparisonFrom)}</span>"
      ],
      [
        "<span className=\"preview-pair-label\">✓ {lang==='en'?'New practice':'Nová praxe'}</span>",
        "<span className=\"preview-pair-label\">✓ {c(p.comparisonTo)}</span>"
      ]
    ],
    "beforeSha256": "a2e2c73ac938cc761ae7db51ec361afdb8ff476fafa4017cdf57d224b070db1f"
  },
  {
    "path": "src/mobile/PreviewMotion.tsx",
    "sha": "d602565961b4bee009f64abda04211b3eafc57faf1d2186cedc19a01d9e5172e",
    "changes": [
      [
        "     const top=intersects?last.bottom-box.top+6:last.top+last.height*.55-box.top-8;\n     arrow.style.left=left+'px';arrow.style.top=top+'px';",
        "     let top=intersects?last.bottom-box.top+6:last.top+last.height*.55-box.top-8;\n     if(list.closest('#jak-to-funguje:lang(cs)')){\n      // The Czech Home arrows have different rotations and offsets. Keep both in the existing gap.\n      const gapTop=box.height-height;\n      if(i===0&&intersects)top=Math.min(top,gapTop-14);\n      if(i===1)top=gapTop-13;\n     }\n     arrow.style.left=left+'px';arrow.style.top=top+'px';"
      ]
    ],
    "beforeSha256": "ce06a43c6078b32f99b7738ca3944ddc07ada4f89d3f203418303a869b4e23bf"
  },
  {
    "path": "src/components/HomeReferences.tsx",
    "sha": "bf3f3437321f13a65f7d10f7367bcab04f3d9e50f8c2a6c5d4c2db8cdfdedb7f",
    "changes": [
      [
        "  const rail = useCircularRail(reviews.length);",
        "  const lead = preview ? previewText(p.reviewLead, lang) : \"\";\n  const rail = useCircularRail(reviews.length);"
      ],
      [
        "{preview && <p className=\"body-txt\">{previewText(p.reviewLead,lang)}</p>}",
        "{lead && <p className=\"body-txt\">{lead}</p>}"
      ]
    ],
    "beforeSha256": "aceb315cebf287fb556c2dd0bb771a9b0f1b13688f65fc1729ea9d4834c4b4ab"
  },
  {
    "path": "src/mobile/MobileReviews.tsx",
    "sha": "533557b1834bb460e8f9ec64c23c86da888eada21cb8be458c2a874f58729366",
    "changes": [
      [
        "  const rail=useCircularRail(reviews.length);",
        "  const lead=preview?previewText(p.reviewLead,lang):'';\r\n  const rail=useCircularRail(reviews.length);"
      ],
      [
        "{preview&&<p className=\"preview-review-lead\"><em>{previewText(p.reviewLead,lang)}</em></p>}",
        "{lead&&<p className=\"preview-review-lead\"><em>{lead}</em></p>}"
      ]
    ],
    "beforeSha256": "6552b73496142945cffa9500cadbc534e64c6e3691f10e435cb04ed2b02ab7f3"
  },
  {
    "path": "src/mobile/MobileCollaborationPreview.tsx",
    "sha": "2a31a3af08f23faebd4bff26b59ba84e87fc36e08b6b19cd0e1f4639687907d7",
    "changes": [
      [
        "<div className=\"preview-work-price\"><p><strong>{c(p.price)}</strong></p><PriceNote lang={lang}/><a className=\"preview-work-button\" href={previewWhatsApp(lang,true)} target=\"_blank\" rel=\"noopener noreferrer\">{c(p.firstCta)}</a><a className=\"m-text-link release-consultation\" href={previewWhatsApp(lang)} target=\"_blank\" rel=\"noopener noreferrer\">{lang==='en'?'Still unsure? Book 15 free minutes.':'Ještě váháš? Domluv si 15 minut zdarma.'}</a></div>",
        "<StartPrice lang={lang} mobile/>"
      ],
      [
        "import { previewText, previewWhatsApp }",
        "import { previewText }"
      ],
      [
        "PriceNote, StartReason,",
        "StartPrice, StartReason,"
      ],
      [
        "PriceNote, TrainingWeek,",
        "PriceNote, StartReason, TrainingWeek,"
      ],
      [
        "{c(p.why)}",
        "<StartReason lang={lang}/>"
      ],
      [
        "import { CoachBio, PriceNote, mobilePreviewCopy as p, PreviewSteps, PreviewCurveArrow } from './PreviewDetails';",
        "import { CoachBio, PriceNote, TrainingWeek, mobilePreviewCopy as p, PreviewSteps, PreviewCurveArrow } from './PreviewDetails';"
      ],
      [
        "<h3>{c(p.weekTitle).split(/(\\([^)]*\\))/).map((part,i)=>part.startsWith('(')?<span className=\"preview-week-example\" key={i}>{part}</span>:part)}</h3><p>{c(p.week)}</p>",
        "<TrainingWeek lang={lang}/>"
      ],
      [
        "import { PriceNote, mobilePreviewCopy as p, PreviewSteps, PreviewCurveArrow }",
        "import { CoachBio, PriceNote, mobilePreviewCopy as p, PreviewSteps, PreviewCurveArrow }"
      ],
      [
        "<p className=\"preview-work-bio\">{c(p.bio)}</p>",
        "<CoachBio lang={lang} className=\"preview-work-bio\"/>"
      ],
      [
        "<h3>{lang==='en'?'Now':'Teď'}</h3>",
        "<h3>{c(p.nowTitle)}</h3>"
      ],
      [
        "<h3>{lang==='en'?'Where you want to be':'Kam chceš'}</h3>",
        "<h3>{c(p.destinationTitle)}</h3>"
      ],
      [
        "<p><strong>{c(p.forClose)}</strong></p>",
        "{c(p.forReply) && <p>{c(p.forReply)}</p>}\r\n    <p><strong>{c(p.forClose)}</strong></p>"
      ]
    ],
    "beforeSha256": "256baec5ba8770b424a8c04c11a5098656e2d6be72ea318253f196cb365ee5ab"
  },
  {
    "path": "src/desktop/ResponsiveHomeAbout.tsx",
    "sha": "727cfedea360738ba80e3a479f1ab772d800d8246ff9c01d267bf10efa39d715",
    "changes": [
      [
        "import { mobilePreviewCopy }",
        "import { CoachBio, mobilePreviewCopy }"
      ],
      [
        "<p className=\"responsive-home-about__bio\">{c(mobilePreviewCopy.bio)}</p>",
        "<CoachBio lang={lang} className=\"responsive-home-about__bio\"/>"
      ]
    ],
    "beforeSha256": "1a5f9f68b046a2c1cc3d03a3185772d0875ed7c86ecbea6a3df1a036c008e0fd"
  },
  {
    "path": "src/desktop/ResponsiveWork.tsx",
    "sha": "25db235783a319de2754e28ee99152d9b7afa11538694298b1d6525b9da6a04d",
    "changes": [
      [
        "<div className=\"responsive-work-price\"><p><strong>{c(p.price)}</strong></p><PriceNote lang={lang}/><a className=\"responsive-work-button\" href={previewWhatsApp(lang, true)} target=\"_blank\" rel=\"noopener noreferrer\">{c(p.firstCta)}</a><a className=\"release-consultation\" href={previewWhatsApp(lang)} target=\"_blank\" rel=\"noopener noreferrer\">{lang === 'en' ? 'Still unsure? Book 15 free minutes.' : 'Ještě váháš? Domluv si 15 minut zdarma.'}</a></div>",
        "<StartPrice lang={lang}/>"
      ],
      [
        "import { previewText, previewWhatsApp }",
        "import { previewText }"
      ],
      [
        "PriceNote, StartReason,",
        "StartPrice, StartReason,"
      ],
      [
        "PriceNote, TrainingWeek,",
        "PriceNote, StartReason, TrainingWeek,"
      ],
      [
        "{c(p.why)}",
        "<StartReason lang={lang}/>"
      ],
      [
        "import { PriceNote, mobilePreviewCopy as p } from '../mobile/PreviewDetails';",
        "import { PriceNote, TrainingWeek, mobilePreviewCopy as p } from '../mobile/PreviewDetails';"
      ],
      [
        "<h3>{c(p.weekTitle).split(/(\\([^)]*\\))/).map((part, index) => part.startsWith('(') ? <span className=\"preview-week-example\" key={index}>{part}</span> : part)}</h3><p>{c(p.week)}</p>",
        "<TrainingWeek lang={lang}/>"
      ],
      [
        "<h3>{lang === 'en' ? 'Now' : 'Teď'}</h3>",
        "<h3>{c(p.nowTitle)}</h3>"
      ],
      [
        "<h3>{lang === 'en' ? 'Where you want to be' : 'Kam chceš'}</h3>",
        "<h3>{c(p.destinationTitle)}</h3>"
      ],
      [
        "<div><ul>{p.forItems.map(item => <li key={item[0]}>{c(item)}</li>)}</ul><p><strong>{c(p.forClose)}</strong></p></div>",
        "<div>\n        <ul>{p.forItems.map(item => <li key={item[0]}>{c(item)}</li>)}</ul>\n        {c(p.forReply) && <p>{c(p.forReply)}</p>}\n        <p><strong>{c(p.forClose)}</strong></p>\n      </div>"
      ]
    ],
    "beforeSha256": "6bed9c2421d4dc759e84cef1e86b79898162cb36f0205856e01dd19fd8add34e"
  },
  {
    "path": "src/mobile/approved-content.ts",
    "sha": "964d2c6e1cb9d6abf9a8167c6c1be30d775d5ca30cf56eec7962ed980eca0254",
    "changes": [
      [
        "Praxe začíná konkrétním krokem.",
        "Možná už jsme spolu začali."
      ],
      [
        "Může jít o jedno setkání nebo delší vedení, osobně v Praze nebo online.",
        "Všimla sis při čtení svého dechu? Zkusila jsi zvednout nohu?\\n\\nPříště se můžeme potkat v Praze nebo online. Už po prvním tréninku budeš vědět, co cvičit, jak a proč.\\n\\nPak se sama rozhodneš, jestli chceš pokračovat se mnou, nebo po svém."
      ],
      [
        "\"It can be one session or longer-term guidance, in person in Prague or online.\"\n    ]",
        "\"It can be one session or longer-term guidance, in person in Prague or online.\"\n    ],\n    [\n      \"Jak probíhá spolupráce\",\n      \"Ways to work together\"\n    ]"
      ],
      [
        "Nejde jen o praxi, kterou děláš.",
        "Nejdřív počítáš kroky. Pak už jen tančíš."
      ],
      [
        "Tanmay vychází ze sanskrtského tad, „to“, a přípony -maya, „z toho utvořený“ nebo „tím prostoupený“. Označuje stav, kdy je člověk v něčem zcela pohroužený, až se to stává součástí toho, kým je.",
        "Znáš ten okamžik, kdy se do něčeho ponoříš tak hluboko, že zapomeneš na čas i na sebe? Právě takové pohroužení pro mě vyjadřuje jméno Tanmay."
      ],
      [
        "V tradici, ze které osobně čerpám, se cesta nehledá mimo tělo ani mimo podmínky života. Tělo není jen nástroj praxe. Je součástí cesty samotné. To, co se objeví, nemusí stát mimo ni. Může se stát její součástí.",
        "Je mi blízký obraz šípu, který v okamžiku zásahu splyne s cílem. Když se úplně ponoříš do tance, kde končíš ty a kde začíná tanec?"
      ],
      [
        "Je mi blízký obraz šípu, který po zásahu nezůstává vedle cíle, ale splyne s ním. To, čemu dáváš tělo, pozornost a čas, začne postupně utvářet, jak se hýbeš, vnímáš a žiješ. Proto tanmay practice není jen soubor tréninků, ale cesta od poznání k vlastní zkušenosti a od společného setkání k praxi, kterou dokážeš držet sám.",
        "A kde končí trénink a začíná život?\\n\\nNa tréninku si všímáš dechu při dřepu. Pak si ho jednou všimneš uprostřed hádky. A v té krátké chvíli mezi nádechem a odpovědí si uvědomíš, že máš na výběr."
      ],
      [
        "Jde o praxi, která utváří tebe.",
        "Nejdřív utváříš svou praxi. Časem tvoje praxe utváří tebe."
      ],
      [
        "Ne všechno, co se projeví v tréninku, vzniká v tréninku.",
        "Činka váží stejně jako minule. Kolik toho ale dneska neseš ty?"
      ],
      [
        "Spánek, práce, vztahy, stres i důvod, proč člověk trénuje, se promítají do toho, co tělo unese a jak se k praxi vrací. Reflexe pomáhá tyto souvislosti vidět a podle nich zvolit další krok.",
        "Ne všechno, co se projeví v tréninku, vzniká v tréninku.\\n\\nZajímá mě, jak spíš, co tě zaměstnává, co ti bere energii a co ti ji vrací.\\n\\nČasem sama poznáš, kdy si přidat a kdy už toho máš naloženo dost."
      ],
      [
        "Nejsou odděleným rituálem. Pomáhají vnímat napětí, úsilí, únavu a chvíli, kdy má smysl přidat nebo ubrat.",
        "V hlavě už jsi možná u desátého dřepu. Tvoje tělo je teprve u třetího.\\n\\nVšimneš si svého dechu a jste zase spolu."
      ],
      [
        "Budujeme sílu v rozsahu a intenzitě, které daný cíl potřebuje. Vlastní váha, kruhy, činky a další pomůcky jsou prostředky, ne cíl.",
        "Řekni mi, co chceš zvládnout. Společně zjistíme, kde ti zatím chybí síla.\\n\\nA přesně tam začneme."
      ],
      [
        "Pracujeme tam, kde pohyb ztrácí jistotu, rozsah nebo kontrolu. Nejde o co největší rozsah, ale o ten, který dokážeš skutečně ovládat.",
        "Jak vysoko zvedneš nohu švihem? A jak vysoko ji dokážeš zvednout pomalu a chvíli tam udržet?"
      ],
      [
        "Stojku, shyb, práci na kruzích nebo jiný pohyb rozdělíme na části, se kterými se dá skutečně pracovat. Začínáme u varianty, kterou dokážeš provést čistě.",
        "Chceš se naučit stát na rukou? Nejdřív ti ukážu, jak se ze stojky dostat zpátky na nohy.\\n\\nKdyž víš, jak dolů, snáz si troufneš nahoru."
      ],
      [
        "Co může setkání obsahovat",
        "Co spolu budeme dělat?"
      ],
      [
        "Většinu času se hýbeme. Ne všechno ale patří do každého setkání. Vybíráme jen to, co slouží aktuálnímu cíli.",
        "Většinu času se hýbeme. Objevujeme, co už tvoje tělo umí, co se může naučit a co k tomu potřebuje.\\n\\nNěkdy je to víc síly. Jindy víc důvěry v tu, kterou už máš."
      ],
      [
        "Přítomnost není čtvrtá kotva. Vzniká, když se ty tři drží pohromadě.",
        "Tělo, praxe a divoká příroda mají společný střed.\\nPřítomnost. A v ní můžeš najít i ten svůj."
      ],
      [
        "Divoká příroda není kulisa. Počasí, terén a rytmus dne se nepřizpůsobí tvému plánu a vracejí tě k tomu, co je právě před tebou.",
        "Divoká příroda je pro mě tím nejstarším a nejčistším zrcadlem. Nic od tebe neočekává. O to jasněji v ní můžeš vidět, co všechno od sebe očekáváš ty.\\n\\nMožná právě proto se tak daleko od všeho dostaneš tak blízko k sobě.\\n\\nKdyž se zklidní hladina horského jezera, uvidíš v ní svou tvář.\\n\\nA co uvidíš, když se zklidníš ty?"
      ],
      [
        "Praxe propojuje záměr s opakováním a jednotlivé tréninky s běžným životem. Dává jednotlivým krokům návaznost.",
        "Mezi „vím, co mi prospívá“ a „dělám to“ bývá někdy pěkný kus cesty.\\n\\nCo se naučíš na tréninku, si odnášíš do života. A co tě naučí život, přinášíš na další trénink.\\n\\nPo tomhle mostě se chodí oběma směry."
      ],
      [
        "Tělo je první místo, kde se praxe stává skutečnou. Ukazuje, co je dnes možné, jakou máš kapacitu a jak na práci reaguješ.",
        "Schválně, o co se teď opíráš? Ještě před chvílí sis o svém těle četla. Teď ho vnímáš.\\n\\nSvůj dech i teplo vlastního těla máš pořád s sebou. Ať jsi kdekoliv, máš se k čemu vrátit."
      ],
      [
        "Nejsou to tři oddělené oblasti. Tělo ukazuje, co se skutečně děje, praxe tomu dává směr a divoká příroda připomíná, že ne všechno lze řídit.",
        "Tělo mě učí vnímat, co se děje. Praxe mi pomáhá rozhodnout se, co s tím. A divoká příroda mi pravidelně připomíná, že poslední slovo mít nemusím."
      ],
      [
        "\"Co tady znamená praxe\"",
        "\"Co tady znamená praxe?\""
      ],
      [
        "\"Trénink je konkrétní práce v konkrétním čase. Praxe je to, co jednotlivé tréninky propojuje: záměr, opakování, záznam a schopnost upravit další krok.\"",
        "\"Praxe je to, co jednotlivé tréninky propojuje a dává jim směr.\\n\\nNaučit se shyb je někdy snazší než mít se sebou trpělivost. Naštěstí se dá trénovat obojí.\""
      ],
      [
        "\"Nejde o to splnit všechno za každou cenu. Jde o to umět se k praxi vrátit, když se změní čas, energie nebo podmínky. Konzistence je klíčová.\"",
        "\"Včera ses po celém dni u počítače protáhla a řekla sis „Tohle jsem potřebovala.“ Dneska se protáhneš už v deset dopoledne.\\n\\nA když na to celý týden zapomeneš?\\n\\nI návraty chtějí praxi.\""
      ],
      [
        "Nejde o dokonalou rutinu ani plán, který funguje jen v dobrých dnech. Praxe dává pohybu směr, ale umí měnit podobu podle aktuální reality.",
        "Naučit se stát na rukou chce praxi. Lehnout si na záda a chvíli odpočívat bez výčitek? Někdy ještě větší."
      ],
      [
        "Výkon není celý obraz",
        "Kdy se z „aspoň“ stalo „jen“?"
      ],
      [
        "Zajímá mě nejen to, co člověk zvládne, ale také za jakých podmínek, s jakým úsilím a jak na to tělo reaguje.",
        "Až mi řekneš, že dáš jen jeden shyb, připomenu ti, jak moc sis přála udělat aspoň jeden klik."
      ],
      [
        "Plán musí potkat skutečný den",
        "Jak se máš?"
      ],
      [
        "Plán nevnímám jako neměnný předpis. Má dávat směr a zároveň reagovat na to, co se skutečně děje.",
        "Klidně přeskoč to zdvořilé „dobře“. Podle tvé odpovědi totiž občas přepíšu půlku tréninku."
      ],
      [
        "Praxe má být vlastní",
        "Těším se, až mi do toho začneš mluvit."
      ],
      [
        "Nechci, aby člověk jen plnil moje pokyny. Chci, aby rozuměl svému tréninku a dokázal svou praxi držet sám.",
        "Třeba až mi uprostřed tréninku navrhneš, že bys jeden cvik vyměnila za jiný. A rovnou mi vysvětlíš proč."
      ],
      [
        "Vlastní zkušenost je důležitá. Sama ale nestačí.",
        "O pohybu se učím roky. O tobě od první minuty."
      ],
      [
        "Proto svou práci opírám také o profesní kvalifikaci a další vzdělání v tréninku, józe a psychologii.",
        "Díky tréninku, józe a studiu psychologie znám spoustu cest, jak se k cíli dostat. Která bude ta tvoje, zjistíme společně."
      ],
      [
        "    [\n      \"Co nabízím dnes\",\n      \"What I offer today\"\n    ],\n    [\n      \"Pracuji individuálně i s menšími skupinami, osobně v Praze nebo online. Může jít o jedno setkání nebo delší vedení.\",\n      \"I work one-to-one and with small groups, in person in Prague or online. It can be one session or longer-term guidance.\"\n    ]",
        "    [\n      \"Můj příběh už znáš. Jaký bude ten tvůj?\",\n      \"What I offer today\"\n    ],\n    [\n      \"Možná začíná prvním shybem. Možná rozhodnutím, že si konečně uděláš čas sama na sebe.\",\n      \"Want to get stronger, feel firmer and stop starting again every Monday? Start with a session in Prague or online. Get a plan tailored to you and guidance that fits your week.\"\n    ],\n    [\n      \"Jak spolu můžeme trénovat\",\n      \"Ways to work together\"\n    ]"
      ],
      [
        "Co si z toho nesu do praxe",
        "Jak to poznáš na tréninku?"
      ],
      [
        "Jasný plán",
        "Já navrhnu"
      ],
      [
        "\"Nehoda není moje kvalifikace. Vysvětluje, proč tuhle práci beru vážně.\",\n      \"The accident is not my qualification. It explains why I take this work seriously.\"",
        "\"\",\n      \"The accident is not my qualification. It explains why I take this work seriously.\""
      ],
      [
        "\"Nevrátil jsem se do stejného těla ani ke stejnému pohledu na trénink. Začal jsem víc vnímat kapacitu, podmínky a malé kroky, které se dají skutečně opakovat. Tělo se z nástroje výkonu stalo učitelem.\"",
        "\"Dlouho jsem svoje tělo učil stát na rukou. Během návratu k pohybu se naše role obrátily. Začalo mě učit, jak stát při něm.\\n\\nA přiznávám, že někdy je pro mě pořád těžší dopřát si den volna než udělat stojku.\""
      ],
      [
        "\"Návrat trval dva roky. Po nehodě jsem ztratil kontrolu nad vlastním tělem, rok strávil na vozíku a dlouhé měsíce se zotavoval po operacích. Změnilo se nejen to, co tělo dokázalo, ale i to, jak jsem vnímal sám sebe. Učil jsem se znovu rozpoznat, co je možné, co už je příliš a co zůstává, když výkon zmizí.\"",
        "\"Po nehodě jsem ztratil kontrolu nad vlastním tělem. Rok jsem strávil na vozíku a dlouhé měsíce se zotavoval po operacích.\\n\\nKdyž jsem se nemohl spolehnout na vlastní sílu, začal jsem zjišťovat, o co jiného se v sobě můžu opřít.\""
      ],
      [
        "\"Pohyb, fyzická kapacita a disciplína byly dlouho tím, o co jsem se opíral. Těžká nehoda a následné kóma ten život během jediného okamžiku přerušily.\"",
        "\"O tom, jak daleko dokážu skočit, jsem přemýšlel často. O tom, že vůbec můžu chodit, skoro nikdy.\\n\\nPak přišla těžká nehoda a následné kóma.\""
      ],
      [
        "\"Návrat neznamenal pokračovat tam, kde jsem skončil. Znamenal znovu se učit, co tělo unese, čemu můžu věřit a o co se dá opřít, když výkon ani jistota nejsou k dispozici.\"",
        "\"Dlouho jsem sám sebe posuzoval podle toho, co všechno dokážu. Dobře jsem věděl, co od svého těla chci. Po nehodě jsem se učil vnímat, co potřebuje ono ode mě.\\n\\nDva roky jsem se vracel k pohybu. A přitom jsem se znovu seznamoval sám se sebou.\""
      ],
      [
        "Když tělo i život přestaly být samozřejmostí",
        "Jak jsem se učil stát při svém těle"
      ],
      [
        "Parkour mě naučil hledat cestu. Kalistenika trpělivě stavět sílu a dovednost od základů.",
        "Parkour proměnil celé město v moje hřiště. Kalistenika mi ukázala, kolik let se dá objevovat něco nového i na jediné hrazdě."
      ],
      [
        "Naučily mě pracovat s rovnováhou, dechem a pozorností. Vnímat, kdy tělo potřebuje úsilí a kdy prostor.",
        "Hodně jsem se naučil pohybem. Překvapivě dost i ve chvílích, kdy jsem se ani nehnul. Naučily mě pracovat s rovnováhou, dechem a pozorností. Vnímat, kdy tělo potřebuje úsilí a kdy prostor."
      ],
      [
        "Moje práce nevychází z jedné metody. Vznikala mezi pohybem, pozorností a časem stráveným venku.",
        "Co mají společného stojka, meditace a chůze po padlém kmeni? Při všech třech se hodí mít hlavu tam, kde máš tělo."
      ],
      [
        "Víš, co má teď prioritu a čeho se držet.",
        "Co cvičit, jak na to a proč právě teď."
      ],
      [
        "Skutečný záznam",
        "Ty vyzkoušíš"
      ],
      [
        "Zapisuješ, co jsi opravdu udělal a jak na to tělo reagovalo.",
        "A klidně mi řekni, že můj oblíbený cvik tvůj oblíbený nebude."
      ],
      [
        "Průběžná úprava",
        "Společně doladíme"
      ],
      [
        "Další krok vychází ze skutečného průběhu, ne z toho, jak měl týden vypadat.",
        "Kde přidat, kde ubrat a co zkusit úplně jinak."
      ]
    ],
    "beforeSha256": "5c6bfe7c7b2bb3e0c1885f80fa1ae4e241a59abfa3f33e5010a2d93d1b4d3402"
  },
  {
    "path": "src/preview-v3.css",
    "sha": "3f2bcd22cab8133c506986ec5bfc32c969ecbadc48fb2cfae1e6fe002536c4c0",
    "changes": [
      [
        "[data-preview=\"v3\"] .preview-work-welcome .opening-actions {justify-content:center;gap:6px 16px}",
        "[data-preview=\"v3\"] .preview-work-welcome .opening-actions {justify-content:center;gap:6px 16px}\n\n[data-preview=\"v3\"] .start-total {display:block;font-size:clamp(1.25rem,4vw,1.5rem);line-height:1.35;text-wrap:balance}\n[data-preview=\"v3\"] :is(.preview-work-price,.responsive-work-price) p.small.start-message {text-align:center;margin:8px 0 0}\n[data-preview=\"v3\"] :is(.preview-work-price,.responsive-work-price) p.small.start-call {text-align:center;margin:20px 0 0}\n[data-preview=\"v3\"] .start-call a {\n  display:inline-flex;align-items:center;justify-content:center;min-height:44px;\n  color:#e19b7c;font-weight:600;text-decoration:underline;text-underline-offset:.24em\n}\n[data-preview=\"v3\"] .start-call a:focus-visible {outline:2px solid currentColor;outline-offset:3px}"
      ],
      [
        " .tm-mobile[data-mobile-version][data-preview=\"v3\"] .m-between .m-cycle-illustration {width:104px}",
        " .tm-mobile[data-mobile-version][data-preview=\"v3\"] .m-between .m-cycle-row:lang(cs) {column-gap:clamp(8px,100vw - 312px,20px)}\n .tm-mobile[data-mobile-version][data-preview=\"v3\"] .m-between .m-cycle-illustration {width:104px}"
      ]
    ]
  },
  {
    "path": "src/site.js",
    "sha": "193e397623466eeb732eb56162d7c11b848c4e1b815f5939f8bdfb970ab3a25a",
    "changes": [
      [
        "15 minut",
        "20 minut",
        4
      ]
    ]
  },
  {
    "path": "src/mobile/MobileSite.tsx",
    "sha": "b360be0e31e41f2ea3451bc2a9089ff7d0f81281fe7e237eeda6b10ad43afb25",
    "changes": [
      [
        "      const box=dock.current?.getBoundingClientRect();\r\n",
        "      const box=dock.current?.getBoundingClientRect();\r\n      // Pricing and the closing section below it have their own contact links.\r\n      const prices=routeId==='spoluprace' ? root.current?.querySelector('#cenik')?.getBoundingClientRect() : null;\r\n      dock.current?.classList.toggle('m-dock-from-pricing', !!(prices && box && prices.top < box.bottom));\r\n"
      ],
      [
        "'Free 15 minutes':'15 minut zdarma'",
        "'Free 20 minutes':'20 minut zdarma'"
      ]
    ],
    "beforeSha256": "eeb64c866f8ada95bacd0f1a570c64389164986a1f536b72b60f0a0aa6c7979f"
  },
  {
    "path": "src/components/CollaborationFaq.tsx",
    "sha": "6444e403e46c436e54d5039a6081649bca35bb75f1ef77e23e4d93ae1be9ce59",
    "changes": [
      [
        "p.faq.map(q=>",
        "previewFaq(lang).map(q=>"
      ],
      [
        "previewText, previewWhatsApp, previewMail",
        "previewText, previewWhatsApp, previewFaq"
      ]
    ],
    "beforeSha256": "ed374d5bb99a1c0f739827fb59f3af3113e6b4296f1e78d5233bee79231c366e"
  },
  {
    "path": "src/mobile/MobileCollaborationFaq.tsx",
    "sha": "8b35c15dd9f4c3288a37b0286381f2a73c801acae261848a3ef3a3b525a8abab",
    "changes": [
      [
        "p.faq.map(q=>",
        "previewFaq(lang).map(q=>"
      ],
      [
        "previewText, previewWhatsApp, previewMail",
        "previewText, previewWhatsApp, previewFaq"
      ]
    ],
    "beforeSha256": "d1bf1b8b98ee0a79d77e3da6663cfa6ad3cb09ca67b820014736ffe4e41f248e"
  },
  {
    "path": "src/components/collaboration-pricing.data.ts",
    "sha": "702647c0bf74292da3e0d91f78b74003606593c1a50dd548b770a67659e45e23",
    "changes": [
      [
        "\"Malá skupina, 3 až 6 osob\"",
        "\"V malé skupině (3–6 lidí)\""
      ],
      [
        "\"Individuální, pravidelná spolupráce\"",
        "\"Individuální pravidelný\""
      ],
      [
        "\"Individuální, jednorázově\"",
        "\"Individuální jednorázový\""
      ]
    ],
    "beforeSha256": "2dabe554e671b69dc487a2254448ecb815bbca7250b3672589565db2bf29933d"
  },
  {
    "path": "src/components/CollaborationPricing.tsx",
    "sha": "2cea7226116bab2967ad79315a198ca127c928a278673b4727b4d96a9e3208f0",
    "changes": [
      [
        "        <div className=\"pricing-afterword\">\n          <p className=\"pricing-terms\" id=\"regular-training-terms\">\n            {preview ? previewText(p.terms,lang) : <>\n            {text(\"Zvýhodněná cena platí při předplacení alespoň \", \"The reduced rate applies when you prepay for at least \")}\n            <strong>{REGULAR_TRAINING.minPrepaidSessions}{text(\" individuálních tréninků na měsíc od prvního tréninku\", \" one-to-one sessions for one month from the first session\")}</strong>.\n            {text(\" Čtyři tréninky vyjdou na \", \" Four sessions cost \")}\n            <strong>{formatTrainingPrice(REGULAR_TRAINING.priceForFourCzk, language)}</strong>.\n            {text(\" Termíny domlouváme předem. Úvodní hovor (20 minut) je zdarma.\", \" We agree the dates and times in advance. The first call (20 minutes) is free.\")}\n            </>}\n          </p>\n          <a className=\"pricing-contact go\" href=\"#kontakt\">{preview ? previewText(p.cta,lang) : text(\"Domluvit trénink\", \"Arrange a session\")}<span className=\"arw\" aria-hidden=\"true\">→</span></a>\n        </div>",
        "        {offer ? <>\n          <div className=\"pricing-details\" id=\"regular-training-terms\">\n            <div>\n              <h3>{offer.title} · {formatTrainingPrice(REGULAR_TRAINING.priceForFourCzk, language)}</h3>\n              <p>{offer.details}</p>\n            </div>\n            <div>\n              <h3>{offer.onlineTitle}</h3>\n              <p>{offer.onlineDetails}</p>\n            </div>\n          </div>\n          <div className=\"pricing-invite\">\n            <p>{offer.invitation}</p>\n            <a className=\"pricing-contact go\" href={previewWhatsApp(lang)} target=\"_blank\" rel=\"noopener noreferrer\">\n              {previewText(p.cta,lang)}<span className=\"arw\" aria-hidden=\"true\">→</span>\n            </a>\n          </div>\n        </> : (\n          <div className=\"pricing-afterword\">\n            <p className=\"pricing-terms\" id=\"regular-training-terms\">\n              {preview ? p.terms.en : <>\n              {text(\"Zvýhodněná cena platí při předplacení alespoň \", \"The reduced rate applies when you prepay for at least \")}\n              <strong>{REGULAR_TRAINING.minPrepaidSessions}{text(\" individuálních tréninků na měsíc od prvního tréninku\", \" one-to-one sessions for one month from the first session\")}</strong>.\n              {text(\" Čtyři tréninky vyjdou na \", \" Four sessions cost \")}\n              <strong>{formatTrainingPrice(REGULAR_TRAINING.priceForFourCzk, language)}</strong>.\n              {text(\" Termíny domlouváme předem. Úvodní hovor (20 minut) je zdarma.\", \" We agree the dates and times in advance. The first call (20 minutes) is free.\")}\n              </>}\n            </p>\n            <a className=\"pricing-contact go\" href=\"#kontakt\">{preview ? previewText(p.cta,lang) : text(\"Domluvit trénink\", \"Arrange a session\")}<span className=\"arw\" aria-hidden=\"true\">→</span></a>\n          </div>\n        )}"
      ],
      [
        "{text(\"Při předplacení\", \"When prepaid\")}",
        "{text(\"Při předplacení alespoň \" + REGULAR_TRAINING.minPrepaidSessions + \"\\u00a0tréninků\", \"When prepaid\")}"
      ],
      [
        "{text(\"Cena za trénink\", \"Price per session\")}",
        "{text(\"Cena\", \"Price per session\")}"
      ],
      [
        "  return (\n    <section className=\"site-linen collaboration-pricing\" id=\"cenik\"",
        "  const offer = preview && language === \"cs\" ? p.terms.cs : null;\n  return (\n    <section className=\"site-linen collaboration-pricing\" id=\"cenik\" data-start={offer ? \"\" : undefined}"
      ],
      [
        "previewText, previewWhatsApp, previewMail",
        "previewText, previewWhatsApp"
      ]
    ],
    "beforeSha256": "feba0e6031ccce77608c5733b5149fc410f6c509d8987ee75beceb33e3e7fefc"
  },
  {
    "path": "src/components/collaboration-pricing.css",
    "sha": "c0cfab0ea388005d30c271546dd4e0cf64b78399f7d1eba65b07956c3eda0df6",
    "changes": [
      [
        "@media(prefers-reduced-motion:reduce){.collaboration-price-jump,.pricing-contact{transition:none}}",
        "@media(prefers-reduced-motion:reduce){.collaboration-price-jump,.pricing-contact{transition:none}}\n\n/* Czech pricing details follow the same columns and rules as the price list. */\n.collaboration-pricing[data-start] .price-row-regular :is(th > span, .price-value) {font-weight:600}\n.collaboration-pricing[data-start] .price-row-regular .price-value {color:var(--m-accent, #743627)}\n.pricing-details {\n  display:grid;\n  grid-template-columns:repeat(2,minmax(0,1fr));\n  gap:clamp(28px,5vw,76px);\n  margin:clamp(28px,3vw,46px) 0;\n}\n.collaboration-pricing .pricing-details h3,\n.collaboration-pricing .pricing-invite p {\n  margin:0;\n  font:400 clamp(22px,1.9vw,29px)/1.24 var(--ff-display);\n  text-wrap:balance;\n}\n.collaboration-pricing .pricing-details p {\n  margin:10px 0 0;\n  color:var(--text-2);\n  font:400 clamp(16px,1.2vw,18px)/1.65 var(--ff-body);\n  max-width:52ch;\n}\n.pricing-invite {\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  flex-wrap:wrap;\n  gap:12px 24px;\n  padding-top:clamp(22px,2.4vw,36px);\n  border-top:1px solid var(--rule);\n}\n.collaboration-pricing .pricing-invite .pricing-contact {\n  display:inline-flex;\n  align-items:center;\n  gap:10px;\n  min-height:48px;\n  padding:10px 0;\n  color:var(--m-accent, #743627);\n  border-bottom:1px solid currentColor;\n  font:600 16px/1.35 var(--ff-body);\n  text-transform:none;\n  letter-spacing:normal;\n}\n.collaboration-pricing .pricing-invite .pricing-contact:focus-visible {\n  outline:2px solid currentColor;\n  outline-offset:4px;\n}\n@media (max-width:899px) {\n  .tm-mobile .m-dock.m-dock-from-pricing {visibility:hidden}\n  .tm-mobile[data-mobile-version] .collaboration-pricing .pricing-invite .pricing-contact {\n    display:inline-flex;\n    margin:0;\n    font-size:1rem;\n    letter-spacing:normal;\n  }\n  .tm-mobile .pricing-details {gap:24px}\n  .tm-mobile .collaboration-pricing .pricing-details p {margin-top:7px;line-height:1.55}\n}\n@media (max-width:720px) {\n  .pricing-details {grid-template-columns:1fr}\n  .pricing-invite {flex-direction:column;align-items:flex-start}\n}\n@media (max-width:560px) and (max-height:680px) {\n  .tm-mobile[data-mobile-version] .collaboration-pricing .training-prices tbody tr {\n    padding-block:12px;\n    row-gap:3px;\n  }\n  .tm-mobile[data-mobile-version] .collaboration-pricing .pricing-heading {margin-bottom:12px}\n}"
      ]
    ],
    "beforeSha256": "5c2687f1492b97d3154c23f4f1ba397a056c4c5e8ef58a78a84ead06a9ddf9d6"
  },
  {
    "path": "src/mobile/MobileAbout.tsx",
    "sha": "0e13230ad082dd4358dbd06350a6bcbcbdf8ef6a2736ba8627472d3bab114985",
    "changes": [
      [
        "eyebrow={lang==='en'?'Professional education':'Odborné vzdělání'}",
        "eyebrow={lang==='en'?'Professional education':c(22)}"
      ],
      [
        "lang==='en'?'Want to get stronger, feel firmer and stop starting again every Monday? Start with a session in Prague or online. Get a plan tailored to you and guidance that fits your week.':'Chceš zesílit, zpevnit se a přestat začínat od pondělí? Začni prvním tréninkem v Praze nebo online. Dostaneš plán na míru a vedení, které se přizpůsobí tvému týdnu.'}</p><a className=\"m-text-link preview-story-cta\" href={routePath('spoluprace',lang)}>{lang==='en'?'Ways to work together':'Možnosti spolupráce'",
        "c(35)}</p><a className=\"m-text-link preview-story-cta\" href={routePath('spoluprace',lang)}>{c(36)"
      ],
      [
        "<p>{introduction.split(/(držet sám|sustain on their own)/).map((part,i)=>/^(držet sám|sustain on their own)$/.test(part)?<strong key={i}>{part}</strong>:part)}</p>",
        "<p><StoryIntroText lang={lang} mobile/></p>"
      ],
      [
        "<p className=\"m-return-note\"><RichText>{c(20)}</RichText></p>",
        "{storyNote && <p className=\"m-return-note\"><RichText>{storyNote}</RichText></p>}"
      ],
      [
        "  const c=(i:number)=>copy('PagePribeh',i,lang);\n",
        "  const c=(i:number)=>copy('PagePribeh',i,lang);\n  const storyNote = c(20);\n"
      ],
      [
        "<p className=\"m-return-lead\"><RichText>{c(13)}</RichText></p>",
        "{c(13).split(\"\\n\\n\").map(paragraph => (\n        <p className=\"m-return-lead\" key={paragraph}><RichText>{paragraph}</RichText></p>\n      ))}"
      ],
      [
        "  const introduction=c(1).slice(c(1).indexOf('.')+1).trimStart();\n  return <>",
        "  return <>"
      ],
      [
        "import { MobileHero } from './MobileShared';",
        "import { MobileHero } from './MobileShared';\nimport { StoryIntroText } from '../components/PreviewReading';"
      ]
    ]
  },
  {
    "path": "src/mobile/MobileStoryTimeline.tsx",
    "sha": "0a7ffd8aeec7377a12cdf6c4c4033269c783621890525f432c80622d0f51d428",
    "changes": [
      [
        "<p><RichText>{c(index+1)}</RichText></p>",
        "{c(index+1).split(\"\\n\\n\").map(paragraph => (\n        <p key={paragraph}><RichText>{paragraph}</RichText></p>\n      ))}"
      ]
    ],
    "beforeSha256": "322bc6d974208dddbddf98bfde57f6a334bdc14e3279489016134ed7817ad574"
  },
  {
    "path": "src/mobile/MobilePractice.tsx",
    "sha": "0b900b7aead7f9cd54bc01ad20528755eadd0e2757c1745c331417fef7b11341",
    "changes": [
      [
        "export function PracticeMeaningDetails(",
        "export function PracticeInvitation({lang, mobile = false}: {lang: string; mobile?: boolean}) {\n  const paragraphs = copy('PagePraxe', 35, lang).split('\\n\\n');\n  return paragraphs.map((text, index) => (\n    <p key={text} className={mobile ? undefined : 'body-txt rv d1'}\n      style={{margin:mobile ? undefined : '18px auto 0',textWrap:lang==='cs' ? 'balance' : undefined}}>\n      {index > 0 && index === paragraphs.length - 1 ? <strong>{text}</strong> : <RichText>{text}</RichText>}\n    </p>\n  ));\n}\n\nexport function PracticeMeaningDetails("
      ],
      [
        "<Chapter title={c(34)} className=\"m-offer\"><p><RichText>{c(35)}</RichText></p><MobileEditorialLink href={routePath('spoluprace',lang)}>{lang==='en'?'Ways to work together':'Možnosti spolupráce'}</MobileEditorialLink></Chapter>",
        "<Chapter title={c(34)} className=\"m-offer\">\n      <PracticeInvitation lang={lang} mobile/>\n      <MobileEditorialLink href={routePath('spoluprace',lang)}>{c(36)}</MobileEditorialLink>\n    </Chapter>"
      ],
      [
        "export function PracticeReflectionBody(",
        "export function PracticeMeaningDetails({lang, mobile = false}: {lang: string; mobile?: boolean}) {\n  const paragraphs = [30, 31].flatMap(index => copy('PagePraxe', index, lang).split('\\n\\n'));\n  const extraPhrases = ['A kde končí trénink a začíná život?'];\n  return paragraphs.map(text => (\n    <p key={text} className={mobile ? undefined : 'body-txt rv d2'} style={lang==='cs' ? {textWrap:'balance'} : undefined}>\n      {emphasizeCopy(text, {extraPhrases})}\n    </p>\n  ));\n}\n\nexport function PracticeReflectionBody("
      ],
      [
        "{[30,31].map(i=><p key={i}><RichText>{c(i)}</RichText></p>)}",
        "<PracticeMeaningDetails lang={lang} mobile/>"
      ],
      [
        "<p className=\"m-meaning-closing\">",
        "<p className=\"m-meaning-closing\" style={lang==='cs' ? {textWrap:'balance'} : undefined}>"
      ],
      [
        "export function PracticeSessionClosing(",
        "export function PracticeReflectionBody({lang}: {lang: string}) {\n  return copy('PagePraxe', 23, lang).split('\\n\\n').map((paragraph, index) => (\n    <p key={paragraph} style={lang==='cs' ? {textWrap:'balance',marginTop:index ? '0.75em' : undefined} : undefined}><RichText>{paragraph}</RichText></p>\n  ));\n}\n\nexport function PracticeSessionClosing("
      ],
      [
        "<p className=\"m-statement m7-reflection-subtitle\">{c(22)}</p>",
        "<p className=\"m-statement m7-reflection-subtitle\" style={lang==='cs' ? {textWrap:'balance'} : undefined}>{c(22)}</p>"
      ],
      [
        "<p><RichText>{c(23)}</RichText></p>",
        "<PracticeReflectionBody lang={lang}/>"
      ],
      [
        "export function PracticeSessionIntro(",
        "export function PracticeSessionClosing({lang}: {lang: string}) {\n  if (lang !== 'cs') return null;\n  return <p className=\"practice-session-closing body-txt\" style={{marginBlock:'1.5em 1em',textWrap:'balance'}}>\n    <strong className=\"copy-emphasis\" style={{display:'block'}}>Tři čistá opakování pro mě mají mnohem větší cenu než tři sta odbytých.</strong>{' '}\n    Méně je někdy víc. V silovém tréninku obzvlášť.\n  </p>;\n}\n\nexport function PracticeSessionIntro("
      ],
      [
        "<Photo asset=\"rings\" alt={c(20)} className=\"m-rings\"/></div>",
        "<Photo asset=\"rings\" alt={c(20)} className=\"m-rings\"/></div>\n      <PracticeSessionClosing lang={lang}/>"
      ],
      [
        "<RichText>{r[lang==='en'?4:2]}</RichText>",
        "<PracticeSessionText text={r[lang==='en'?4:2]}/>"
      ],
      [
        "export function PracticeDefinition",
        "export function PracticeSessionIntro({lang}: {lang: string}) {\n  return <PracticeSessionText text={copy('PagePraxe', 18, lang)}/>;\n}\n\nexport function PracticeSessionText({text}: {text: string}) {\n  const [lead, closing] = text.split('\\n\\n');\n  if (!closing) return <RichText>{lead}</RichText>;\n  return <>{lead}{' '}<strong className=\"copy-emphasis\" style={{display:'block',marginTop:'0.75em'}}>{closing}</strong></>;\n}\n\nexport function PracticeDefinition"
      ],
      [
        "<RichText>{c(18)}</RichText>",
        "<PracticeSessionIntro lang={lang}/>"
      ],
      [
        "import { TanmayCalligraphy } from '../components/FinalArtwork';",
        "import { TanmayCalligraphy } from '../components/FinalArtwork';\nimport { emphasizeCopy } from '../components/content-emphasis';"
      ],
      [
        "export default function MobilePractice({lang}:{lang:string}) {",
        "export function PracticeDefinition({lang, mobile = false}: {lang: string; mobile?: boolean}) {\n  const paragraphs = [6, 7].flatMap(index => copy('PagePraxe', index, lang).split('\\n\\n'));\n  const extraPhrases = ['Naštěstí se dá trénovat obojí.', 'I návraty chtějí praxi.'];\n  return <div className={mobile ? 'm7-definition-copy' : 'page-intro rv d1'}>\n    {paragraphs.map((text, index) => (\n      <p key={text} style={!mobile && index > 0 ? {marginTop:'1em'} : undefined}>\n        {emphasizeCopy(text, {extraPhrases})}\n      </p>\n    ))}\n  </div>;\n}\n\nexport default function MobilePractice({lang}:{lang:string}) {"
      ],
      [
        "<div className=\"m7-definition-copy\"><p><RichText>{c(6)}</RichText></p><p><RichText>{c(7)}</RichText></p></div>",
        "<PracticeDefinition lang={lang} mobile/>"
      ],
      [
        "<div className=\"m-definition-pair\">{[8,10].map(i=><div key={i}><h3>{c(i)}</h3>{' '}<span aria-hidden=\"true\">—</span>{' '}<p><RichText>{c(i+1)}</RichText></p></div>)}</div>",
        "{lang==='en' && (<div className=\"m-definition-pair\">{[8,10].map(i=><div key={i}><h3>{c(i)}</h3>{' '}<span aria-hidden=\"true\">—</span>{' '}<p><RichText>{c(i+1)}</RichText></p></div>)}</div>)}"
      ],
      [
        "<Chapter title={c(1)} id=\"mobilni-obsah\"",
        "<Chapter title={lang==='cs'?c(5):c(1)} id=\"mobilni-obsah\""
      ]
    ],
    "beforeSha256": "bfa023dc52fa05df7fce8f838a424abc19b17f523c5ab8569197696ea962cd99"
  },
  {
    "path": "src/mobile/MobilePracticeAnchors.tsx",
    "sha": "6044ba3cd934e6f397d0fd3cd0441f9dac7edd55d5360b337419766ab0c643f3",
    "changes": [
      [
        "export function PracticeAnchorText",
        "export function PracticePresence({text}: {text: string}) {\r\n  const [lead, closing] = text.split('\\n');\r\n  if (!closing) return <RichText>{text}</RichText>;\r\n  return <>{lead}{' '}<strong style={{display:'block',fontFamily:'var(--ff-body)',fontWeight:700}}>{closing}</strong></>;\r\n}\r\n\r\nexport function PracticeAnchorText"
      ],
      [
        "<RichText>{stance}</RichText>",
        "<PracticePresence text={stance}/>"
      ],
      [
        "import { RichText } from './MobileRichText';",
        "import { RichText } from './MobileRichText';\r\nimport { emphasizeCopy } from '../components/content-emphasis';"
      ],
      [
        "export default function MobilePracticeAnchors",
        "export function PracticeAnchorText({text}: {text: string}) {\r\n  const extraPhrases = ['Ať jsi kdekoliv, máš se k čemu vrátit.', 'Po tomhle mostě se chodí oběma směry.', 'A co uvidíš, když se zklidníš ty?'];\r\n  return <>{text.split('\\n\\n').map((paragraph, index) => (\r\n    <p key={paragraph} style={index > 0 ? {marginTop:'0.75em'} : undefined}>\r\n      {emphasizeCopy(paragraph, {extraPhrases})}\r\n    </p>\r\n  ))}</>;\r\n}\r\n\r\nexport default function MobilePracticeAnchors"
      ],
      [
        "<p><RichText>{rows[i][en?6:3]}</RichText></p>",
        "<PracticeAnchorText text={rows[i][en?6:3]}/>"
      ]
    ],
    "beforeSha256": "907f8a2168abd7933bba0d7cc2bdce95dc3b4cc18e06f9621439c8e6cbaa4ab7"
  }
];

// Include files unchanged in the original December 24 delta in the exact restoration checks.
export const reviewedFiles = [...movementDelta.files, ...homeOnly.filter(item => item.beforeSha256)];

export function restoreMovementIfCurrent(path, bytes) {
  bytes = restoreEnglishIfCurrent(path, bytes);
  const file = reviewedFiles.find(item => item.path === path);
  if (!file) return bytes;
  const hash = sha(bytes);
  const correction = homeOnly.find(item => item.path === path && item.sha === hash);
  if (correction) {
    let source = bytes.toString('utf8');
    for (const [before, after, count = 1] of correction.changes) {
      const parts = source.split(after);
      assert.equal(parts.length, count + 1, path);
      source = parts.join(before);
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
