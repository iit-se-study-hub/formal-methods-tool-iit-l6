/* Offline copy of the site. Bump VERSION on every deploy: that is what makes the "new version available" banner appear. */
const VERSION = "fm-v151";
const SHELL = ["/index.html", "/sim/tournament.html", "/decoder/index.html", "/decoder/app.js", "/decoder/data.js", "/decoder/data2.js", "/decoder/srcv2.js", "/decoder/img.js", "/decoder/img2.js", "/decoder/viva.js", "/viva.js", "/learn/animation.html", "/learn/lab.html", "/app.js", "/search.js", "/code.js", "/data-code.js", "/data-code2.js", "/report.js", "/zoom.js", "/imgview.js", "/mobile.css", "/topicnav.js", "/navtoggle.js", "/data-cw.js", "/data-anim-img.js", "/data-anim-mch.js", "/anim.js", "/data-anim-si.js", "/data-drill.js", "/data-drill-mcq.js", "/data-ict.js", "/data-lessons.js", "/data-machines.js", "/data-si.js", "/data-words.js", "/img/composition.webp", "/img/cheat/functions.webp", "/img/cheat/equivalence.webp", "/img/cheat/sat.webp", "/img/cheat/sets.webp", "/img/cheat/machine.webp", "/img/cheat/relations.webp", "/img/cheat/logic.webp", "/img/cheat/quantifiers.webp", "/img/cheat/sequences.webp", "/img/cheat/structuring.webp", "/img/cheat/writing.webp", "/img/drill/q29-sibling.webp", "/img/drill/q30-lawyers.webp", "/img/cw/cw-step-0.webp", "/img/cw/cw-step-1.webp", "/img/cw/cw-step-2.webp", "/img/cw/cw-step-3.webp", "/img/cw/cw-step-4.webp", "/img/cw/cw-step-5.webp", "/img/cw/cw-step-6.webp", "/img/cw/cw-step-7.webp", "/img/cw/cw-step-8.webp", "/img/cw/cw-step-9.webp", "/img/cw/cw-step-schedule.webp", "/img/equivalence.webp", "/img/family.webp", "/img/favourites.webp", "/img/funcalg.webp", "/img/function.webp", "/img/injective.webp", "/img/invariant.webp", "/img/kinds.webp", "/img/logic.webp", "/img/machine.webp", "/img/noughts.webp", "/img/operations.webp", "/img/order.webp", "/img/override.webp", "/img/paperround.webp", "/img/points/p01.webp", "/img/points/p02.webp", "/img/points/p03.webp", "/img/points/p04.webp", "/img/points/p05.webp", "/img/points/p06.webp", "/img/points/p07.webp", "/img/points/p08.webp", "/img/points/p09.webp", "/img/points/p10.webp", "/img/points/p11.webp", "/img/points/p12.webp", "/img/points/p13.webp", "/img/points/p14.webp", "/img/points/p15.webp", "/img/points/p16.webp", "/img/points/p17.webp", "/img/points/p18.webp", "/img/points/p19.webp", "/img/points/p20.webp", "/img/points/p21.png", "/img/points/p22.webp", "/img/points/p22b.webp", "/img/points/p22c.webp", "/img/points/p22d.webp", "/img/points/p44b.webp", "/img/points/p119.webp", "/img/points/p120.webp", "/img/points/p121.webp", "/img/points/p122.webp", "/img/points/p123.webp", "/img/points/p124.webp", "/img/points/p125.webp", "/img/points/p126.webp", "/img/points/p127.webp", "/img/points/p128.webp", "/img/points/p129.webp", "/img/points/p130.webp", "/img/points/p131.webp", "/img/points/p132.webp", "/img/points/p133.webp", "/img/points/p118.webp", "/img/points/p117.webp", "/img/points/p116.webp", "/img/points/p115.webp", "/img/points/p114b.webp", "/img/points/p113.webp", "/img/points/p112.webp", "/img/points/p111.webp", "/img/points/p110.webp", "/img/points/p109.webp", "/img/points/p108.webp", "/img/points/p107.webp", "/img/points/p106.webp", "/img/points/p105.webp", "/img/points/p104.webp", "/img/points/p103.webp", "/img/points/p102.webp", "/img/points/p101.webp", "/img/points/p100.webp", "/img/points/p99.webp", "/img/points/p98.webp", "/img/points/p97.webp", "/img/points/p96.webp", "/img/points/p95.webp", "/img/points/p94.webp", "/img/points/p93.webp", "/img/points/p92.webp", "/img/points/p91.webp", "/img/points/p90.webp", "/img/points/p89.webp", "/img/points/p88.webp", "/img/points/p87.webp", "/img/points/p86.webp", "/img/points/p85.webp", "/img/points/p84.webp", "/img/points/p83.webp", "/img/points/p82.webp", "/img/points/p81.webp", "/img/points/p80.webp", "/img/points/p79.webp", "/img/points/p78.webp", "/img/points/p77.webp", "/img/points/p76.webp", "/img/points/p75.webp", "/img/points/p74.webp", "/img/points/p73.webp", "/img/points/p72.webp", "/img/points/p71.webp", "/img/points/p70.webp", "/img/points/p69.webp", "/img/points/p68.webp", "/img/points/p67.webp", "/img/points/p66.webp", "/img/points/p65.webp", "/img/points/p64.webp", "/img/points/p63.webp", "/img/points/p62.webp", "/img/points/p61.webp", "/img/points/p60.webp", "/img/points/p59.webp", "/img/points/p58.webp", "/img/points/p57.webp", "/img/points/p56.webp", "/img/points/p55.webp", "/img/points/p54.webp", "/img/points/p53.webp", "/img/points/p52.webp", "/img/points/p51.webp", "/img/points/p50.webp", "/img/points/p45.webp", "/img/points/p46.webp", "/img/points/p47.webp", "/img/points/p48.webp", "/img/points/p49.webp", "/img/points/p23.webp", "/img/points/p24.webp", "/img/points/p25.webp", "/img/points/p26.webp", "/img/points/p27.webp", "/img/points/p28b.webp", "/img/points/p29.webp", "/img/points/p30.webp", "/img/points/p31.webp", "/img/points/p32.webp", "/img/points/p33.webp", "/img/points/p34.webp", "/img/points/p35.webp", "/img/points/p36.webp", "/img/points/p37.webp", "/img/points/p38.webp", "/img/points/p39.webp", "/img/points/p40.webp", "/img/points/p41.webp", "/img/points/p42.webp", "/img/points/p43.webp", "/img/quantifier.webp", "/img/relation.webp", "/img/relationsmch.webp", "/img/restrict.webp", "/img/sat.webp", "/img/seqmore.webp", "/img/sequence.webp", "/img/setdefs.webp", "/img/setops.webp", "/img/sets.webp", "/img/setsmch.webp", "/img/stack.webp", "/img/student.webp", "/img/variables.webp", "/img/why.webp", "/i18n.js", "/fullscreen.js", "/focus.js", "/topbar.js", "/ink.js", "/prompt.js", "/prompt.md", "/prompt/pieces.json", "/pwa.js", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png", "/icon-maskable-512.png", "/apple-touch-icon.png"];
const RUNTIME = VERSION + "-runtime";   /* slides and pictures, cached the first time each is opened */
const FONTS = "fm-fonts";       /* Google Fonts, kept across versions */

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION + "-shell").then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION) && k !== FONTS).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* The page sends this when the reader taps Refresh on the banner. */
self.addEventListener("message", (e) => { if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting(); });

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (url.pathname.startsWith("/_vercel/") || url.pathname === "/sw.js") return;   /* analytics and the worker itself: always network */
    if (url.pathname.endsWith(".pdf")) return;   /* the cheat-sheet PDF ("Download all"): straight from the network, never swapped for the app page */
    /* Pages that are not the app shell (the simulator, the animation lesson and the decoder, in their iframes or full screen) are served as themselves. */
    if (req.mode === "navigate" && !url.pathname.startsWith("/sim/") && !url.pathname.startsWith("/learn/") && !url.pathname.startsWith("/decoder/")) {
      e.respondWith(caches.match("/index.html").then((r) => r || fetch(req)));
      return;
    }
    e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok && /^\/(slides|img)\//.test(url.pathname)) {
        const copy = res.clone();
        caches.open(RUNTIME).then((c) => c.put(req, copy));
      }
      return res;
    })));
    return;
  }

  /* Fonts: answer from the cache at once, refresh it in the background. Everything else (Umami) goes straight to the network. */
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONTS).then((c) => c.match(req).then((hit) => {
      const net = fetch(req).then((res) => { if (res.ok || res.type === "opaque") c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
