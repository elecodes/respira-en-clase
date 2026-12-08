/* Si la app sigue en «Cargando…» a los 5 s (p. ej. por un service worker o caché antiguos), los borra y recarga una sola vez. */
(function () {
  setTimeout(function () {
    var app = document.getElementById("app");
    if (!app || app.children.length !== 1 || app.firstElementChild.tagName !== "P") return;
    try { if (sessionStorage.getItem("healed")) return; sessionStorage.setItem("healed", "1"); } catch (e) { return; }
    var jobs = [];
    if (navigator.serviceWorker) jobs.push(navigator.serviceWorker.getRegistrations().then(function (rs) { return Promise.all(rs.map(function (r) { return r.unregister(); })); }));
    if (window.caches) jobs.push(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }));
    Promise.all(jobs).catch(function () {}).then(function () { location.reload(); });
  }, 5000);
})();
