/**
 * site.js · the public surface contract
 * ----------------------------------------------------------------------
 * One table that both the running app and the build read.
 *
 *   src/App.tsx          renders from it
 *   scripts/postbuild.mjs pre-renders one real HTML file per route from it,
 *                         and writes sitemap.xml and robots.txt from it
 *   tests/               asserts against it
 *
 * Plain JavaScript on purpose: Node runs it directly during the build,
 * so there is no second copy of the route map to drift.
 *
 * Language model: Czech lives at the root, English under /en/.
 * The path decides the language. A shared link always restores the
 * language it was shared in.
 */

export const ORIGIN = "https://tanmaypractice.com";

/** Client application. Never link publicly to app.tanmaypractice.com. */
export const CLIENT_APP_URL = "https://klient.tanmaypractice.com";

export const MAIL = "tanmay.in.flow@gmail.com";
export const IG_URL = "https://www.instagram.com/tanmayflow/";
/** Public WhatsApp contact, approved by Tanmay on 2026-08-24. */
export const WHATSAPP_URL = "https://wa.me/420774121475";

export const LANGS = ["cs", "en"];

/**
 * Journal entries. Titles, dates and excerpts are real authored text.
 * Nothing here is generated. Three real notes are three real notes.
 */
export const POSTS = [];

/**
 * Public routes. `nav` marks the deliberately short primary header navigation.
 * Titles and descriptions are written from the visible content of each
 * route, never from keywords.
 */
export const ROUTES = [
  {
    id: "home",
    nav: false,
    path: { cs: "/", en: "/en/" },
    label: { cs: "Domů", en: "Home" },
    title: {
      cs: "Osobní trenér v Praze | Kryštof Švec · Tanmay Practice",
      en: "Personal trainer in Prague | Kryštof Švec · Tanmay Practice",
    },
    description: {
      cs: "Osobní trénink v Praze pro sílu, pohybovou jistotu a praxi, která drží. Individuálně, v menší skupině nebo online. Jednorázově i dlouhodobě.",
      en: "I’m Kryštof, a personal trainer in Prague. Let’s find a way to move that you enjoy enough to keep going on your own. Train with me in Prague or online.",
    },
  },
  {
    id: "praxe",
    nav: true,
    num: "01",
    path: { cs: "/praxe", en: "/en/practice" },
    label: { cs: "Praxe", en: "The practice" },
    title: {
      cs: "Praxe | tanmay practice",
      en: "Practice | tanmay practice",
    },
    description: {
      cs: "Praxe, ke které se dá vracet. Tělo, praxe a divoká příroda, společná práce, reflexe a význam jména tanmay.",
      en: "Learning to do a pull-up can be easier than learning to be patient with yourself. Luckily, you can practise both. Here’s how we’ll work together.",
    },
  },
  {
    id: "pribeh",
    nav: true,
    num: "02",
    path: { cs: "/pribeh", en: "/en/story" },
    label: { cs: "O mně", en: "The story" },
    title: { cs: "O mně | Kryštof Švec · tanmay practice", en: "About me | Kryštof Švec · tanmay practice" },
    description: {
      cs: "Kryštof Švec, osobní trenér v Praze. Deset let vlastní pohybové praxe, zkušenost s 100+ klienty a odborné zázemí v tréninku, józe a psychologii.",
      en: "I’m Kryštof Švec. I love standing on my hands. After a year in a wheelchair, I appreciate standing on my own two feet even more. Here’s how that shaped the way I coach.",
    },
  },
  {
    id: "spoluprace",
    nav: true,
    num: "03",
    path: { cs: "/spoluprace", en: "/en/work-with-me" },
    label: { cs: "Spolupráce", en: "Work with me" },
    title: {
      cs: "Spolupráce | Trénink v Praze a online · tanmay practice",
      en: "Work with me | Training in Prague and online · tanmay practice",
    },
    description: {
      cs: "Jednorázový trénink nebo delší vedení individuálně, v menší skupině či online. Síla, dovednost, volnost v pohybu a praxe, která se dá držet.",
      en: "Try one session or start with four weeks of coaching, a plan in my app and support between sessions. In Prague or online. Our first 20-minute call is free.",
    },
  },
  {
    id: "denik",
    public: false,
    nav: false,
    num: "04",
    path: { cs: "/denik", en: "/en/journal" },
    label: { cs: "Deník praxe", en: "Practice log" },
    /* Kratší popisek do navigace. Název místnosti zůstává celý. */
    navLabel: { cs: "Deník", en: "Practice log" },
    title: { cs: "Deník praxe · tanmay", en: "Practice log · tanmay" },
    description: {
      cs: "Praxe, jaká byla, včetně dní, kdy nefungovala. Zápisy o pohybu, sezení a návratech na stejná místa.",
      en: "The practice as it was, including the days it did not work. Notes on movement, sitting and returning to the same places.",
    },
  },
  {
    id: "soukromi",
    nav: false,
    path: { cs: "/soukromi", en: "/en/privacy" },
    label: { cs: "Soukromí", en: "Privacy" },
    title: { cs: "Soukromí | tanmay practice", en: "Privacy | tanmay practice" },
    description: {
      cs: "Jak tanmay practice nakládá s údaji při návštěvě webu, osobním kontaktu a přechodu do klientské aplikace.",
      en: "How tanmay practice handles data when you visit the site, make personal contact or move into the client application.",
    },
  },
  ...[ ['home-preview','home','/nahled','/en/preview'], ['spoluprace-preview','spoluprace','/nahled/spoluprace','/en/preview/work-with-me'] ].map(([id,original,cs,en]) => ({
    id, original, preview: true, nav: false, num: undefined, path: {cs,en},
    label: {cs:'Náhled',en:'Preview'},
    title: original === 'home' ? {cs:'Osobní trenér Praha | Kryštof Švec · tanmay practice',en:'Personal trainer Prague | Kryštof Švec · tanmay practice'} : {cs:'Start 4 týdny · osobní trénink Praha | tanmay practice',en:'4-Week Start · personal training Prague | tanmay practice'},
    description: original === 'home' ? {cs:'Zesílíš, zhubneš a tentokrát vydržíš. Síla s vlastní vahou a plán, který unese i těžký týden. Prvních 20 minut zdarma.',en:'Personal training in Prague and online. Get to know your body and find a way of moving you enjoy. Book a free 20-minute call.'} : {cs:'Za 4 týdny zesílíš, zpevníš se a přestaneš začínat od pondělí. Bez hodin v posilovně a bez drastických diet. 3 200 Kč. Začni 20 minutami zdarma.',en:'Four one-hour sessions, a plan in my app and support between sessions for CZK 3,200. Book a free 20-minute call.'},
  })),
];

/** Journal index route, used to build the article paths. */
const DENIK = ROUTES.find((r) => r.id === "denik");

/** One entry per article, in both editions. */
export const POST_ROUTES = DENIK.public === false ? [] : POSTS.flatMap((p) =>
  LANGS.map((lang) => ({
    id: "post:" + p.id,
    postId: p.id,
    lang,
    path: DENIK.path[lang] + "/" + p.slug[lang],
    title: p.title[lang] + " · " + (lang === "cs" ? "Deník praxe" : "Practice log") + " · tanmay",
    description: p.excerpt[lang],
    ogSlug: "post-" + p.id,
  }))
);

/** Every real URL the site answers on, for the sitemap and the tests. */
export function allPages() {
  const out = [];
  for (const r of ROUTES) {
    if (r.public === false) continue;
    for (const lang of LANGS) {
      out.push({
        routeId: r.id,
        ...(r.preview ? {preview:true} : {}),
        lang,
        path: r.path[lang],
        title: r.title[lang],
        description: r.description[lang],
        alternates: Object.fromEntries(LANGS.map((l) => [l, r.path[l]])),
        ogSlug: r.preview ? (r.original === "home" ? "home-20261001" : r.original) : r.id === "home" ? "home-20261001" : r.id,
      });
    }
  }
  for (const p of POST_ROUTES) {
    const post = POSTS.find((x) => x.id === p.postId);
    out.push({
      routeId: "post",
      postId: p.postId,
      lang: p.lang,
      path: p.path,
      title: p.title,
      description: p.description,
      alternates: Object.fromEntries(
        LANGS.map((l) => [l, DENIK.path[l] + "/" + post.slug[l]])
      ),
      ogSlug: p.ogSlug,
      published: post.date,
    });
  }
  return out;
}

/**
 * Old hash routes, kept alive because the site is already public and
 * shared links must not break. The app rewrites them to the clean path
 * on load; `public/_redirects` handles the old bare paths server side.
 */
export const HASH_ALIASES = {
  "": "home",
  praxe: "praxe",
  pribeh: "pribeh",
  spoluprace: "spoluprace",
  udalosti: "spoluprace",
  kontakt: "spoluprace",
  poezie: "pribeh",
};

/** Resolve a pathname to { routeId, lang, postId }. Null when unknown. */
export function matchPath(pathname) {
  let p = pathname.replace(/\/+$/, "");
  if (p === "") p = "/";
  if (p === "/en") p = "/en/";
  for (const r of ROUTES) {
    if (r.public === false) continue;
    for (const lang of LANGS) {
      if (r.path[lang].replace(/\/+$/, "") === p.replace(/\/+$/, "")) {
        return { routeId: r.id, lang, postId: null };
      }
      if (r.path[lang] === p) return { routeId: r.id, lang, postId: null };
    }
  }
  for (const pr of POST_ROUTES) {
    if (pr.path === p) return { routeId: "post", lang: pr.lang, postId: pr.postId };
  }
  return null;
}

/** The counterpart URL in the other language, for the toggle and hreflang. */
export function otherLangPath(routeId, lang, postId) {
  const other = lang === "cs" ? "en" : "cs";
  if (routeId === "post") {
    const post = POSTS.find((p) => p.id === postId);
    return DENIK.path[other] + "/" + post.slug[other];
  }
  const r = ROUTES.find((x) => x.id === routeId);
  return r ? r.path[other] : ROUTES[0].path[other];
}

export function routePath(routeId, lang) {
  const r = ROUTES.find((x) => x.id === routeId);
  return r ? r.path[lang] : ROUTES[0].path[lang];
}

export function postPath(postId, lang) {
  const post = POSTS.find((p) => p.id === postId);
  return DENIK.path[lang] + "/" + post.slug[lang];
}
