/** Reloj de sesión. El tiempo sale siempre de performance.now(), no de los fotogramas dibujados:
 *  los segundos son exactos aunque el navegador limite la animación (como en el prototipo). */
export interface Ticker { start(): void; stop(): void }

export function createTicker(onTick: (nowMs: number) => void): Ticker {
  let raf = 0, timer: ReturnType<typeof setInterval> | undefined, on = false;
  const loop = () => { if (!on) return; onTick(performance.now()); raf = requestAnimationFrame(loop); };
  return {
    start() { if (on) return; on = true; raf = requestAnimationFrame(loop); timer = setInterval(() => on && onTick(performance.now()), 100); },
    stop() { on = false; cancelAnimationFrame(raf); if (timer !== undefined) clearInterval(timer); timer = undefined; },
  };
}

/** Mantiene la pantalla encendida durante la sesión si el navegador lo permite. Es opcional: si falla, no pasa nada. */
export function keepAwake(): { release(): void } {
  let lock: WakeLockSentinel | null = null; let released = false;
  try {
    void navigator.wakeLock?.request("screen").then((l) => { if (released) void l.release(); else lock = l; }).catch(() => undefined);
  } catch { /* sin soporte */ }
  return { release() { released = true; void lock?.release().catch(() => undefined); lock = null; } };
}
