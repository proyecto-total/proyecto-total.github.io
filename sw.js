/* Guarda la página para abrirla sin internet. La versión cambia en cada armado (scripts/telefono.mjs). */
const V = "58d43073c3ea8cda", LISTA = ["./","_next/static/DJ29AWmYAf2SN0ziDBWxK/_buildManifest.js","_next/static/DJ29AWmYAf2SN0ziDBWxK/_clientMiddlewareManifest.js","_next/static/DJ29AWmYAf2SN0ziDBWxK/_ssgManifest.js","_next/static/chunks/02ev1f3jnrj7k.js","_next/static/chunks/07ncjwt6mwhuo.js","_next/static/chunks/0b8-4qz674q34.js","_next/static/chunks/0cz1d0mv5g_q7.js","_next/static/chunks/0p_3ibf1a9qfg.js","_next/static/chunks/0rv3z29efv-iz.js","_next/static/chunks/0yqdxqiidp7wp.js","_next/static/chunks/0yx4df-8t8xx8.js","_next/static/chunks/12zzghlqdi8c5.js","_next/static/chunks/1btxdnddyz5zo.css","_next/static/chunks/1wcdsk_iqv-c6.css","_next/static/chunks/1yvetzhqssbss.js","_next/static/chunks/2g_e-n6l7ikqe.js","_next/static/chunks/2ttrotcmkj3w1.js","_next/static/chunks/2wicr6bdumg8p.js","_next/static/chunks/3-6kmql97wova.js","_next/static/chunks/3287jbyjekw9b.js","_next/static/chunks/3ecm-scriiqld.js","_next/static/chunks/3epndlwkvfl03.js","_next/static/chunks/3khvpsmd4vqkd.js","_next/static/chunks/4310y1s-vdgpu.js","_next/static/chunks/turbopack-2lihmh2pdnr2x.js","_next/static/chunks/turbopack-3w89rwaxqanzs.js","_next/static/chunks/turbopack-worker-1hrsqshz0gfey.js","_next/static/media/12d4e8c1f08b4a66-s.0e__wj8580tc5.woff2","_next/static/media/237858b39a32779d-s.p.2cyn07wtgehh0.woff2","_next/static/media/5c5bef65b50d46b5-s.24z3xhdtefne-.woff2","_next/static/media/604f3468f3aca351-s.p.0zb6_9j98fvm-.woff2","_next/static/media/7274a653206caeca-s.26afxfjuoa9fw.woff2","_next/static/media/89b61c968bcb128d-s.0cu0ymttrfic-.woff2","_next/static/media/92b6de9cb55945e2-s.2eksvhm1z0jwa.woff2","_next/static/media/9f5a2b9f13a4ecbb-s.35a5cae5tspm2.woff2","_next/static/media/ac7f8c1f4d6555e4-s.0ip40b8wahlg_.woff2","_next/static/media/bfb4a1ca3c7f5395-s.19z0m3vc7o74g.woff2","_next/static/media/cabb10e1d7cbc7c1-s.10u7vx61f1ie7.woff2","_next/static/media/d8aeca813a9ab546-s.p.18rizl4rsrl42.woff2","_next/static/media/edb5f85793adc1bb-s.1gepa_7fcx9fm.woff2","_next/static/media/fedb2de3d7241a62-s.0g2162x3jbg9n.woff2","_next/static/media/sqlite3-opfs-async-proxy.1ereklx__7j7e.js","_next/static/media/sqlite3.0u3rp5kgg1rze.wasm","icono-180.png","icono-192.png","icono-512.png","manifest.webmanifest"], BIBLIA = "biblia-1909";
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(LISTA.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k !== V && k !== BIBLIA).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  // La Biblia pesa: se guarda la primera vez que se abre, y no cambia con las versiones
  if (u.pathname.endsWith("/biblia.db")) { e.respondWith(caches.open(BIBLIA).then(async (c) => (await c.match("biblia.db")) ?? fetch(e.request).then((r) => { if (r.ok) c.put("biblia.db", r.clone()); return r; }))); return; }
  e.respondWith((async () => {
    const c = await caches.open(V);
    if (e.request.mode === "navigate") {
      // Con internet, la última versión; sin él (o muy lento), la guardada
      try { const r = await fetch(e.request, { signal: AbortSignal.timeout(3500) }); if (r.ok) return r; } catch { /* sin internet */ }
      return (await c.match("./")) ?? Response.error();
    }
    return (await c.match(e.request, { ignoreSearch: true })) ?? fetch(e.request);
  })());
});
