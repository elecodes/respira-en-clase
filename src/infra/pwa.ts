/** Registra el service worker (solo en producción y si el navegador lo permite). Un fallo nunca rompe la app. */
export function registerServiceWorker(): void {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => undefined); });
}
