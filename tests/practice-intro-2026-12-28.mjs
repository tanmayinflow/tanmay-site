import { createHash } from 'node:crypto';

// Exact Czech copy and presentation changes since the English release.
export const introChanges = {
  "src/mobile/approved-content.ts": {
    "edits": [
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
      }
    ],
    "sha": "000539388ba8e3677bc8a736f0ad2efb7c5c07e9f12ac557c2c831f78f4ff26d"
  },
  "src/App.tsx": {
    "edits": [
      {
        "before": "<p className=\"page-intro rv d1\">{E(...approved.PagePraxe[14])}</p>",
        "after": "<div className=\"page-intro rv d1\"><PracticeAnchorText text={L(...approved.PagePraxe[14])}/></div>"
      }
    ],
    "sha": "0577787b760df43190f908d2c6b97006d930d203aed1cbb68388fc05c2936143"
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
        "after": "const blocks = lang === 'en' ? [6, 7] : [6];\n  const paragraphs = blocks.flatMap(index => copy('PagePraxe', index, lang).split('\\n\\n'));"
      },
      {
        "before": "['Naštěstí se dá trénovat obojí.', 'I návraty chtějí praxi.']",
        "after": "['Naštěstí se dá trénovat obojí.']"
      }
    ],
    "sha": "dfb6d9bcb96727153d1d3ab175cae3df9e86dc1e23d667e096bc5d413c5af0e1"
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
      }
    ],
    "sha": "25b18d5660b00284f3c503e40831fec0113c20866d7eb84d6a2a6e1762e398b2"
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
      }
    ],
    "sha": "53e56f64257a66970e0519585b400c03f6d55671e182b23858706b2f97687098"
  }
};

export function restoreIntroIfCurrent(path, bytes) {
  const change = introChanges[path];
  if (!change || createHash('sha256').update(bytes).digest('hex') !== change.sha) return bytes;
  let restored = bytes.toString('utf8');
  for (const { before, after } of change.edits) restored = restored.replace(after, before);
  return Buffer.from(restored);
}
