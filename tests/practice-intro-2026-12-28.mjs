import { createHash } from 'node:crypto';

// Exact Czech and English changes since the 27 December release.
export const introChanges = {
  "src/mobile/MobileShared.tsx": {
    "edits": [
      {
        "before": "CLIENT_APP_URL, routePath, IG_URL",
        "after": "CLIENT_APP_URL, routePath"
      },
      {
        "before": "{c(7)}</a></div>{preview&&collaboration&&<a className=\"m-text-link\" href={IG_URL} target=\"_blank\" rel=\"noopener noreferrer\">Instagram</a>}</div>",
        "after": "{c(7)}</a></div></div>"
      },
      {
        "before": "  return <section className=\"m-chapter m-contact\"",
        "after": "  const separateClients = collaboration && preview;\n  const clients = <ClientAccess lang={lang}/>;\n  return <>\n    <section className=\"m-chapter m-contact\""
      },
      {
        "before": "</div><ClientAccess lang={lang}/></div></section>;\r",
        "after": "</div>\n      {!separateClients && clients}\n    </div></section>\n    {separateClients && <div className=\"m-chapter m-client-band\">\n      <div className=\"m-inner\">{clients}</div>\n    </div>}\n  </>;"
      }
    ],
    "sha": "2f975a4a1bbf20a96936d89e2213dc4fd47bd4f4e5633dfa0bf5923a26aee35c"
  },
  "src/mobile/approved-content.ts": {
    "edits": [
      {
        "before": "A přitom jsem se znovu seznamoval sám se sebou.",
        "after": "A přitom jsem znovu nalézal sám sebe."
      },
      {
        "before": "Along the way, I got to know myself all over again.",
        "after": "And along the way, I found myself again."
      },
      {
        "before": "Tělo mě učí vnímat, co se děje. Praxe mi pomáhá rozhodnout se, co s tím. A divoká příroda mi pravidelně připomíná, že poslední slovo mít nemusím.",
        "after": "Jak poznám, že v životě jdu svým směrem?\\n\\nVšímám si, jak se mi žije ve vlastním těle. Jak se se mnou žije druhým. A co po mně zůstává na místech, kterými procházím."
      },
      {
        "before": "Schválně, o co se teď opíráš? Ještě před chvílí sis o svém těle četla. Teď ho vnímáš.\\n\\nSvůj dech i teplo vlastního těla máš pořád s sebou. Ať jsi kdekoliv, máš se k čemu vrátit.",
        "after": "Skrze tělo poznávám svět a skrze svět poznávám sám sebe.\\n\\nUčím se mu důvěřovat a vnímat, co se skutečně děje.\\n\\nSvůj dech i teplo vlastního těla máš pořád s sebou. Ať jsi kdekoliv, máš se k čemu vrátit.\\n\\nNa čem jiném chceš stavět než na tom, co je ti nejblíž?"
      },
      {
        "before": "Mezi „vím, co mi prospívá“ a „dělám to“ bývá někdy pěkný kus cesty.\\n\\nCo se naučíš na tréninku, si odnášíš do života. A co tě naučí život, přinášíš na další trénink.\\n\\nPo tomhle mostě se chodí oběma směry.",
        "after": "Záměr své duše si můžu snadno splést s představou o tom, kým bych měl být.\\n\\nUčím se naslouchat moudrosti svého těla a vnímat, co je právě potřeba. Všímám si, jak se můj vnitřní svět odráží ve vztazích s druhými lidmi i s přírodou.\\n\\nPrávě tam se setkávám i s tím, co na sobě nevidím. Nebo vidět nechci.\\n\\nPraxe je pro mě vědomé rozhodnutí žít v souladu s tím, co postupně poznávám, a stát tak pevněji ve svém středu.\\n\\nKdybych se podíval na to, jak prožívám své obyčejné dny, poznal bych v nich život, po kterém v hloubi duše toužím?"
      },
      {
        "before": "Tělo, praxe a divoká příroda mají společný střed.\\nPřítomnost. A v ní můžeš najít i ten svůj.",
        "after": "Tělo, praxe a divoká příroda mají společný střed.\\nPřítomnost. Jedině tam můžeš poznat sám sebe."
      },
      {
        "before": "Divoká příroda je pro mě tím nejstarším a nejčistším zrcadlem. Nic od tebe neočekává. O to jasněji v ní můžeš vidět, co všechno od sebe očekáváš ty.\\n\\nMožná právě proto se tak daleko od všeho dostaneš tak blízko k sobě.\\n\\nKdyž se zklidní hladina horského jezera, uvidíš v ní svou tvář.\\n\\nA co uvidíš, když se zklidníš ty?",
        "after": "Říkám, že jdu do přírody. Jako bych z ní někdy odešel.\\n\\nKdyž se dívám na strom, ani mě nenapadne, že by ve svém věku měl být už o kus dál. U sebe mě to občas napadá.\\n\\nV divoké přírodě znovu poznávám něco, na co ve vlastním životě snadno zapomínám.\\n\\nŽe všechno má svůj čas. Růst, dozrávání, odpočinek i umírání.\\n\\nŽe nic netrvá věčně a nic nevzniká samo o sobě. I v půdě, ze které ten strom vyrůstá, je kus lesa, který tu byl dávno před ním.\\n\\nA když se takhle podívám sám na sebe, napadá mě…\\n\\nDíky komu a čemu všemu tady jsem? A čemu můžu dnes pomoct růst já?"
      },
      {
        "before": "Naučit se stát na rukou chce praxi. Lehnout si na záda a chvíli odpočívat bez výčitek? Někdy ještě větší.",
        "after": "Naučit se stát na rukou chce praxi. Občas jen tak odpočívat? Někdy ještě větší."
      },
      {
        "before": "Možná už jsme spolu začali.",
        "after": "Začněme jedním tréninkem."
      },
      {
        "before": "Všimla sis při čtení svého dechu? Zkusila jsi zvednout nohu?\\n\\nPříště se můžeme potkat v Praze nebo online. Už po prvním tréninku budeš vědět, co cvičit, jak a proč.\\n\\nPak se sama rozhodneš, jestli chceš pokračovat se mnou, nebo po svém.",
        "after": "Ukážu ti, co cvičit, jak a proč.\\n\\nPak se sama rozhodneš, jestli chceš pokračovat se mnou, nebo po svém."
      },
      {
        "before": "mít hlavu tam, kde máš tělo.",
        "after": "mít mysl tam, kde máš tělo."
      },
      {
        "before": "\"Learning to stand on your hands takes practice. Lying on your back for a rest without feeling guilty? Sometimes that takes even more.\"",
        "after": "\"Learning to stand on your hands takes practice. Just letting yourself rest now and then? Sometimes that takes even more.\""
      },
      {
        "before": "\"My body teaches me to notice what’s happening. Practice helps me decide what to do about it. And out in the wild, I’m regularly reminded that I don’t always get the last word.\"",
        "after": "\"How do I know I’m following my own path in life?\\n\\nI notice what it’s like to live in my own body. What it’s like for others to live with me. And what I leave behind in the places I pass through.\""
      },
      {
        "before": "\"At the centre of all three is presence.\\nIt’s where you can find your own centre, too.\"",
        "after": "\"Body, practice and wild nature share the same centre.\\nPresence. Only here can you come to know yourself.\""
      },
      {
        "before": "\"Maybe we’ve already started.\"",
        "after": "\"Let’s start with one session.\""
      },
      {
        "before": "\"Did you notice your breath as you read? Did you try lifting your leg?\\n\\nNext time, we can meet in Prague or online. By the end of our first session, you’ll know what to practise, how and why.\\n\\nThen it’s up to you whether to carry on with me or on your own.\"",
        "after": "\"I’ll show you what to practise, how and why.\\n\\nThen you decide whether to keep training with me or on your own.\""
      },
      {
        "before": "\"What’s supporting your weight right now? A moment ago, you were reading about your body. Now you can feel it.\\n\\nYour breath and the warmth of your body are always with you. Wherever you are, you have something to come back to.\"",
        "after": "\"Through my body I get to know the world. Through the world I get to know myself.\\n\\nI’m learning to trust my body and notice what’s actually happening.\\n\\nYour breath and the warmth of your own body are always with you. Wherever you are, you have something to come back to.\\n\\nWhat better place to start than with what’s closest to you?\""
      },
      {
        "before": "\"It can be quite a walk from “I know what’s good for me” to “I do it.”\\n\\nYou take what you learn in training into everyday life. And you bring what life teaches you to our next session.\\n\\nYou can cross this bridge both ways.\"",
        "after": "\"I can easily confuse what my soul is asking of me with who I think I ought to be.\\n\\nI’m learning to listen to the wisdom of my body and sense what’s needed right now. I see my inner world reflected in the way I relate to other people and to nature.\\n\\nThat’s where I come face to face with the things I can’t see in myself. Or would rather not see.\\n\\nFor me, practice means choosing, again and again, to live by what I’m learning. Each time I do, I feel a little more centred.\\n\\nIf I looked at how I spend my ordinary days, would I recognise the life I long for deep down?\""
      },
      {
        "before": "\"For me, nature is the oldest, clearest mirror. It expects nothing of you. That makes it easier to see just how much you expect of yourself.\\n\\nMaybe that’s why you can get so close to yourself when you’re so far from everything else.\\n\\nWhen a mountain lake grows still, you can see your face in it.\\n\\nWhat do you see when you grow still?\"",
        "after": "\"I say I’m going out into nature. As if I’d ever left.\\n\\nI’ve never looked at a tree and thought, “At your age, you should be further along by now.” I sometimes think that about myself.\\n\\nOut in the wild, I remember a few things I’m quick to forget in my own life.\\n\\nThat there’s a time for everything. For growing, ripening, resting and dying.\\n\\nThat nothing lasts forever and nothing comes into being on its own. Even the soil that tree grows in holds a little of the forest that was there long before it.\\n\\nAnd when I look at myself that way, I wonder…\\n\\nWho and what do I have to thank for being here? And what can I help grow today?\""
      }
    ],
    "sha": "83d5b68ac40624aea8c81d6b169c5340076286de4283d4720b633ca4223aced6"
  },
  "src/App.tsx": {
    "edits": [
      {
        "before": "{c(p.closingEmailCta)}</a></div>{collaboration&&<a href={IG_URL} target=\"_blank\" rel=\"noopener noreferrer\">Instagram</a>}</div></div></section>;",
        "after": "{c(p.closingEmailCta)}</a></div></div></div></section>;"
      },
      {
        "before": "<HomeBookingPreview lang={lang} collaboration/></div>;",
        "after": "<HomeBookingPreview lang={lang} collaboration/>\n    <ClientStrip lang={lang} />\n  </div>;"
      },
      {
        "before": "<p className=\"page-intro rv d1\">{E(...approved.PagePraxe[14])}</p>",
        "after": "<div className=\"page-intro rv d1\"><PracticeAnchorText text={L(...approved.PagePraxe[14])}/></div>"
      }
    ],
    "sha": "440a42eba01ec05be7f3ebec4428a0b67523e6f2d0ed6cd4932e8b0b295d9ac5"
  },
  "src/mobile/MobilePractice.tsx": {
    "edits": [
      {
        "before": "import MobilePracticeAnchors from './MobilePracticeAnchors';",
        "after": "import MobilePracticeAnchors, { PracticeAnchorText } from './MobilePracticeAnchors';"
      },
      {
        "before": "<p className=\"m-page-lead\"><RichText>{c(14)}</RichText></p>",
        "after": "<div className=\"m-page-lead\"><PracticeAnchorText text={c(14)}/></div>"
      },
      {
        "before": "const paragraphs = [6, 7].flatMap(index => copy('PagePraxe', index, lang).split('\\n\\n'));",
        "after": "const paragraphs = copy('PagePraxe', 6, lang).split('\\n\\n');"
      },
      {
        "before": "['Naštěstí se dá trénovat obojí.', 'I návraty chtějí praxi.']",
        "after": "['Naštěstí se dá trénovat obojí.']"
      },
      {
        "before": "['Luckily, you can practise both.', 'Coming back takes practice too.']",
        "after": "['Luckily, you can practise both.']"
      }
    ],
    "sha": "48f825508bd64e928ddf3ce62df8d13335b2c4e5b3380df81fc6008cb2f792ab"
  },
  "src/mobile/MobilePracticeAnchors.tsx": {
    "edits": [
      {
        "before": "'Ať jsi kdekoliv, máš se k čemu vrátit.', ",
        "after": "'Ať jsi kdekoliv, máš se k čemu vrátit.', 'Na čem jiném chceš stavět než na tom, co je ti nejblíž?',\r\n    "
      },
      {
        "before": "'Po tomhle mostě se chodí oběma směry.', ",
        "after": "'Kdybych se podíval na to, jak prožívám své obyčejné dny, poznal bych v nich život, po kterém v hloubi duše toužím?',\r\n    "
      },
      {
        "before": "A co uvidíš, když se zklidníš ty?",
        "after": "Díky komu a čemu všemu tady jsem? A čemu můžu dnes pomoct růst já?"
      },
      {
        "before": "'Wherever you are, you have something to come back to.', 'You can cross this bridge both ways.', 'What do you see when you grow still?',",
        "after": "'Wherever you are, you have something to come back to.',\r\n    'What better place to start than with what’s closest to you?',\r\n    'If I looked at how I spend my ordinary days, would I recognise the life I long for deep down?',\r\n    'Who and what do I have to thank for being here? And what can I help grow today?',"
      }
    ],
    "sha": "0720a866f8dcfecaee50ddd88bccbc38a908f9252d56284bf789b6188d4f5e4b"
  },
  "src/preview-copy.ts": {
    "edits": [
      {
        "before": "Přestat začínat od pondělí.",
        "after": "Mít z pohybu radost."
      },
      {
        "before": "Zhubnout, zesílit a líbit se sobě.",
        "after": "Zhubneš, zesílíš a budeš se líbit sama sobě."
      },
      {
        "before": "Cítit se dobře ve svém těle. V oblečení i bez něj.",
        "after": "Cítíš se dobře ve svém těle. V oblečení i bez něj."
      },
      {
        "before": "Silné tělo, na které je spoleh.",
        "after": "Máš silné tělo, na které je spoleh."
      },
      {
        "before": "Víc energie na celý den.",
        "after": "Máš víc energie na celý den."
      },
      {
        "before": "Hýbat se lehce i v sedmdesáti.",
        "after": "Hýbeš se lehce i v sedmdesáti."
      },
      {
        "before": "Chodit po horách, tančit, hrát si s vnoučaty a pořád objevovat, co všechno tvoje tělo dokáže.",
        "after": "Chodíš po horách, tančíš, hraješ si s vnoučaty a pořád objevuješ, co všechno tvoje tělo dokáže."
      },
      {
        "before": "Cítit se svobodně ve svém těle.",
        "after": "Cítíš se svobodně ve svém těle."
      },
      {
        "before": "Méně přemýšlet nad tím, jak u pohybu vypadáš, a víc si užívat, jak se při něm cítíš.",
        "after": "Méně přemýšlíš nad tím, jak u pohybu vypadáš, a víc si užíváš, jak se při něm cítíš."
      },
      {
        "before": "\"Done with starting over every Monday.\"",
        "after": "\"Moving for the sheer joy of it.\""
      },
      {
        "before": "\"How do you know it’s working?\"",
        "after": "\"How can you tell your training is working?\""
      },
      {
        "before": "\"Lose weight, get stronger and like what you see.\"",
        "after": "\"You lose weight, get stronger and like what you see.\""
      },
      {
        "before": "\"Feel good in your body. With or without clothes on.\"",
        "after": "\"You feel good in your body. With or without clothes on.\""
      },
      {
        "before": "\"A body you can count on.\"",
        "after": "\"You’ve got a strong body you can count on.\""
      },
      {
        "before": "\"You run for the bus, carry the shopping up five flights without getting out of breath and pick up your child without worrying about your back.\"",
        "after": "\"You run for the bus and catch it. You carry the shopping up five flights of stairs without getting out of breath and scoop up your child without worrying about your back.\""
      },
      {
        "before": "\"Energy that lasts all day.\"",
        "after": "\"You have more energy throughout the day.\""
      },
      {
        "before": "\"Still moving easily at seventy.\"",
        "after": "\"At seventy, you still move with ease.\""
      },
      {
        "before": "\"Hiking, dancing, playing with the grandkids and still discovering what your body can do.\"",
        "after": "\"You hike in the mountains, dance, play with your grandchildren and keep discovering what else your body can do.\""
      },
      {
        "before": "\"Feel free in your own skin.\"",
        "after": "\"You feel free in your own skin.\""
      },
      {
        "before": "\"Spend less time wondering how you look when you move and more time enjoying how it feels.\"",
        "after": "\"You spend less time wondering how you look when you move and more time enjoying how it feels.\""
      }
    ],
    "sha": "c26fc37ba063fe4d36440308a136871a7d9f2bfd5d74339efde9fadb4dc51c04"
  },
  "src/mobile/MobileCollaborationPreview.tsx": {
    "edits": [
      {
        "before": "className=\"m-boundaries preview-work-about\"",
        "after": "className=\"m-boundaries preview-work-about m-dark\""
      }
    ],
    "sha": "cc7c128c210a32ca68e31d6f5fbe88c40b2a4e468da20365455fd3013e2eff99"
  },
  "src/preview-v3.css": {
    "edits": [
      {
        "before": "/* Minimum adaptations for longer approved copy, scoped exclusively to previews. */",
        "after": "@import './collaboration-surfaces.css';\n\n/* Minimum adaptations for longer approved copy, scoped exclusively to previews. */"
      }
    ],
    "sha": "33c6d327e99b978f92cb5df06398d4288acebad4f5cf8e335df5560b57d7c8b4"
  }
};

export function restoreIntroIfCurrent(path, bytes) {
  const change = introChanges[path];
  if (!change || createHash('sha256').update(bytes).digest('hex') !== change.sha) return bytes;
  let restored = bytes.toString('utf8');
  for (const { before, after } of change.edits) restored = restored.replace(after, before);
  return Buffer.from(restored);
}
