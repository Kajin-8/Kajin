
const VERSION = '20261208-215259';
const CACHE = 'kajin-' + VERSION;
const LOCAL = ["./", "./.git/COMMIT_EDITMSG", "./.git/FETCH_HEAD", "./.git/HEAD", "./.git/ORIG_HEAD", "./.git/config", "./.git/description", "./.git/hooks/applypatch-msg.sample", "./.git/hooks/commit-msg.sample", "./.git/hooks/fsmonitor-watchman.sample", "./.git/hooks/post-update.sample", "./.git/hooks/pre-applypatch.sample", "./.git/hooks/pre-commit.sample", "./.git/hooks/pre-merge-commit.sample", "./.git/hooks/pre-push.sample", "./.git/hooks/pre-rebase.sample", "./.git/hooks/pre-receive.sample", "./.git/hooks/prepare-commit-msg.sample", "./.git/hooks/push-to-checkout.sample", "./.git/hooks/sendemail-validate.sample", "./.git/hooks/update.sample", "./.git/index", "./.git/info/exclude", "./.git/logs/HEAD", "./.git/logs/refs/heads/main", "./.git/logs/refs/remotes/origin/main", "./.git/objects/02/ab48999d683775c092fda0585b336910b42e3a", "./.git/objects/07/ef8a3039da27702d4dd48820e9ed4d8d3ce19a", "./.git/objects/09/ffde041e72310e2a8bdef97087f79f228428ac", "./.git/objects/0b/39502f71f095e6efff27a3b20c4ffbc59feeec", "./.git/objects/0e/b165032df22a8a177c8f30d1f66c446c399ee1", "./.git/objects/12/f2f7210b4f5baeba18e3d7769865f69045ae01", "./.git/objects/20/b56689606f8e8d31795eedf33f35729e39269c", "./.git/objects/21/8d26af55d7d3c06bf46ccf16ae8e458f542948", "./.git/objects/25/b940b80fc98b9a30e5f7dd4a123189a5c8a54c", "./.git/objects/27/d114a2ae670d7c5a328c77db3cce409cae9f4e", "./.git/objects/3d/09737fc78d7c8c7f707e017201b7ea33377a9d", "./.git/objects/3d/7e716341e09a170c4964394107ce20d5a3b62b", "./.git/objects/3e/5dc9c129843de159930ecc5e4d9df785478737", "./.git/objects/40/0c326ee6b4b41c5b70c5cd0882549a154b3bb9", "./.git/objects/44/dfe919e4f8ac8ad252803bde87fa4c33aabf3c", "./.git/objects/54/01298b3dea12515eb90d33ba26f411da41d220", "./.git/objects/55/fc243857c0bdf2e1cbaea65c62bfd201468fa1", "./.git/objects/5d/d22dee712fcb40b7969f3bbe07063a539d2b32", "./.git/objects/67/b04e7bd3564b0d00cf8664236f4d158e2da12a", "./.git/objects/76/b34dc792163851bcd9f2356055f4ecff7db435", "./.git/objects/77/af8c5dc458dcab71c7ee7ed3c56782b3fe6c4c", "./.git/objects/78/0f1abd47f0547b173b1e6adaedd92b9c7ca7a3", "./.git/objects/7b/4d50f298e0fa5db997102fc7f8538fba86705d", "./.git/objects/7e/387ded4d52e6964a497db4a8ed443b3d889d79", "./.git/objects/80/ab25747751e484c15cfc6a43281ed182f66a9d", "./.git/objects/91/76725367452e897a82e46be4d43d0e4c5f8d22", "./.git/objects/93/94325f2736948e4b61b284f035ed605ae04b75", "./.git/objects/94/1232f48b23f6ba9b96ddc57d6bb64b9b28e462", "./.git/objects/95/44ee3c3b9fdf42478c8e3b30d5bc93f9ce7002", "./.git/objects/a1/5722ac1b52768b8f3f8ca0e69ca370933f67de", "./.git/objects/a2/1e0283a13277d554714f255debb2a46a15ae8f", "./.git/objects/a7/2d7cc85113f89975bfcb3b6d26a4698af19e44", "./.git/objects/b5/2137c695d0561e21aacfd556df297b6c22c173", "./.git/objects/b7/ce9c35b4e32a0b08f10fb9f9e74f742768b616", "./.git/objects/bc/e3c2d9b165d7db108e934686b7617dd0178831", "./.git/objects/c3/db69444465ebbf2d4bfa7b20ee99eb0bec19af", "./.git/objects/c9/506b6fa2d6bb123470bcdf0c6ead01a452cb85", "./.git/objects/cc/6dac5d9da258bccdc5cab57fdc75f961674725", "./.git/objects/cc/7edf647f0b2f83e27fb2d5a53747f94a4a788c", "./.git/objects/cd/55a9153c6723f73ef12ac69c2df2797b8bf16e", "./.git/objects/d4/1654b2cdc3e5d537d2cc44fddb0909867a0a7b", "./.git/objects/d6/041625fb73caa1e95022f2d04ea78eb6def35f", "./.git/objects/d9/09eab7cd8f6f495f32f7e50bb3c1835101351f", "./.git/objects/db/f5d7229f0a4e8d82a683ecfd233bb62c04af0b", "./.git/objects/dc/c3d476801990b897d18de5e8b89a52d214f34f", "./.git/objects/dd/7ea1899fc8e18a13ab6b8070b490bd44dc640b", "./.git/objects/df/b5af5efe7fdbf1a72a7ca0da4794d2f2fdef89", "./.git/objects/e6/8029c4ee8c7b7107d1526eb8897a735a059bd5", "./.git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391", "./.git/objects/e6/af972db4f57eb02acd3fd7a3b65e5a22e598d9", "./.git/objects/e7/b3947a73515e18aa0be808a7b3669bc1e85d1f", "./.git/objects/ee/b5aa74aeede5f82e8cfc77abde8307fb269057", "./.git/objects/f4/ce9310af068a4bfae60a04397037a8a72e1d67", "./.git/objects/fe/902f06c6a2616af748ae0f87abc32dc7a97d7b", "./.git/refs/heads/main", "./.git/refs/remotes/origin/main", "./ashes_web.apk", "./ashes_web.tar.gz", "./favicon.png", "./icone-192.png", "./icone-512.png", "./index.html", "./manifest.webmanifest"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(LOCAL.map((u) => c.add(new Request(u, {cache: 'reload'})).catch(() => {})))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('kajin-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function stocker(req, rep) {
  if (rep && (rep.ok || rep.type === 'opaque')) { const c = await caches.open(CACHE); await c.put(req, rep.clone()); }
  return rep;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const meme_origine = new URL(req.url).origin === self.location.origin;
  if (meme_origine) {
    // fichiers du jeu : réseau d'abord (les mises à jour arrivent), sinon la copie gardée
    e.respondWith(fetch(req).then((r) => stocker(req, r)).catch(() => caches.match(req, {ignoreSearch: true}).then((r) => r || caches.match('./index.html'))));
  } else {
    // moteur pygbag (CDN) : copie gardée d'abord, sinon réseau
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((rep) => stocker(req, rep))));
  }
});

// la page envoie la liste de tout ce qu'elle a chargé (moteur Python compris) pour le garder hors ligne
self.addEventListener('message', (e) => {
  if (!e.data || e.data.type !== 'garder') return;
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(e.data.urls.map(async (u) => {
    try {
      if (await c.match(u)) return;
      let r;
      try { r = await fetch(u); } catch (err) { r = await fetch(new Request(u, {mode: 'no-cors'})); }
      if (r && (r.ok || r.type === 'opaque')) await c.put(u, r);
    } catch (err) {}
  }))));
});
