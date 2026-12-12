const CACHE = "caderno330-v342";
const ASSETS = [
  "assets/processual-penal-fechamento-20261212.js?v=1",
  "assets/administrativo-fechamento-20261212.js?v=1",
  "assets/administrativo-ajustes-lote4.js?v=1",
  "assets/administrativo-ajustes-lote3.js?v=1",
  "assets/administrativo-ajustes-lote2.js?v=1",
  "assets/administrativo-ajustes-lote1.js?v=1",
  "assets/penal-ajustes-lote5.js?v=1",
  "assets/penal-ajustes-lote4.js?v=1",
  "assets/penal-ajustes-lote3.js?v=1",
  "assets/penal-ajustes-lote2.js?v=1",
  "assets/penal-ajustes-lote1.js?v=1",
  "assets/constitucional-ajustes-lote1.js?v=1",
  "assets/constitucional-dirigidos-lote3.js?v=1",
  "assets/constitucional-dirigidos-lote4.js?v=1",
  "assets/constitucional-dirigidos-lote5.js?v=1",
  "assets/constitucional-fechamento-pontual.js?v=1",
  "assets/constitucional-ajustes-lote2.js?v=1",
  "assets/constitucional-correcao-normativa-l2.js?v=1",
  "assets/constitucional-correcao-normativa-l1.js?v=1",
  "assets/ingles-ajustes-lote6.js?v=1",
  "assets/ingles-fechamento-final.js?v=1",
  "assets/ingles-ajustes-lote5.js?v=1",
  "assets/ingles-ajustes-lote4.js?v=1",
  "assets/ingles-ajustes-lote3.js?v=1",
  "assets/ingles-ajustes-lote2.js?v=1",
  "assets/ingles-ajustes-lote1.js?v=1",
  "assets/medicina-legal-ajustes-lote7.js?v=1",
  "assets/medicina-legal-ajustes-lote6.js?v=1",
  "assets/medicina-legal-ajustes-lote5.js?v=1",
  "assets/medicina-legal-ajustes-lote4.js?v=1",
  "assets/medicina-legal-ajustes-lote3.js?v=1",
  "assets/medicina-legal-ajustes-lote2.js?v=1",
  "assets/medicina-legal-ajustes-lote1.js?v=1",
  "assets/portugues-fechamento-final.js?v=1",
  "assets/portugues-retoques-lote8.js?v=1",
  "assets/portugues-retoques-lote7.js?v=1",
  "assets/portugues-retoques-lote6.js?v=1",
  "assets/portugues-retoques-lote5.js?v=1",
  "assets/portugues-retoques-lote4.js?v=1",
  "assets/portugues-retoques-lote3.js?v=1",
  "assets/portugues-retoques-lote2.js?v=1",
  "assets/portugues-retoques-lote1.js?v=1",
  "./",
  "index.html",
  "manifest.webmanifest",
  "assets/icon.svg",
  "assets/all-might-brand.png",
  "assets/all-might-footer.png",
  "assets/all-might-hair-a.png?v=1",
  "assets/all-might-chest.svg?v=2",
  "assets/styles.css?v=25",
  "assets/app.js?v=325",
  "assets/questions.js?v=318",
  "assets/processual-penal-ajustes-lote1.js?v=1",
  "assets/processual-penal-ajustes-lote2.js?v=1",
  "assets/processual-penal-ajustes-lote3.js?v=1",
  "assets/processual-penal-ajustes-lote4.js?v=1",
  "assets/processual-penal-ajustes-lote5.js?v=1",
  "assets/farmacia-reforma-lote1.js?v=1",
  "assets/farmacia-reforma-lote2.js?v=2",
  "assets/farmacia-reforma-lote3.js?v=1",
  "assets/farmacia-reforma-lote4.js?v=1",
  "assets/farmacia-reforma-lote5.js?v=1",
  "assets/farmacia-reforma-lote6.js?v=1",
  "assets/farmacia-reforma-lote7.js?v=1",
  "assets/farmacia-reforma-lote8.js?v=1",
  "assets/farmacia-complemento-344-lote1.js?v=1",
  "assets/farmacia-complemento-344-lote2.js?v=2",
  "assets/farmacia-complemento-344-lote3.js?v=1",
  "assets/farmacia-reparos-listas-20261130.js?v=1",
  "assets/criminalistica-reforma-lote1.js?v=1",
  "assets/criminalistica-reforma-lote2.js?v=1",
  "assets/criminalistica-reforma-lote3.js?v=1",
  "assets/criminalistica-reforma-lote4.js?v=1",
  "assets/criminalistica-reforma-lote5.js?v=1",
  "assets/criminalistica-reforma-final.js?v=1",
  "assets/criminalistica-organizacao-final.js?v=1",
  "assets/progress-identity.js?v=1",
  "assets/matematica-ordem-alternativas.js?v=1",
  "assets/matematica-951-1000.js?v=2",
  "assets/matematica-901-950.js?v=3",
  "assets/matematica-851-900.js?v=3",
  "assets/matematica-801-850.js?v=4",
  "assets/matematica-751-800.js?v=2",
  "assets/matematica-701-750.js?v=3",
  "assets/matematica-651-700.js?v=1",
  "assets/matematica-601-650.js?v=2",
  "assets/matematica-551-600.js?v=2",
  "assets/matematica-501-550.js?v=2",
  "assets/matematica-451-500.js?v=1",
  "assets/matematica-401-450.js?v=2",
  "assets/matematica-351-400.js?v=2",
  "assets/matematica-251-300.js?v=1",
  "assets/matematica-201-250.js?v=1",
  "assets/matematica-151-200.js?v=1",
  "assets/matematica-101-150.js?v=1",
  "assets/matematica-51-100.js?v=1"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request).then(cached => cached || caches.match("index.html")))
  );
});
