import type { Activity } from "../domain/types";

/** Catálogo de actividades. Añadir una actividad = añadir una entrada (ADR-0004). */
export const ACTIVITIES: readonly Activity[] = [
  ...(["star", "square", "flower", "balloon", "lion", "rainbow", "fingers", "wings", "count", "bell", "mantra"] as const).map(
    (kind): Activity => ({ id: `mon:${kind}`, day: 1, kind: "breath", variant: kind })
  ),
  { id: "tue:nube", day: 2, kind: "relax", variant: "nube" },
  { id: "tue:tensa", day: 2, kind: "relax", variant: "tensa" },
  { id: "tue:tesoro", day: 2, kind: "relax", variant: "tesoro" },
  { id: "tue:estrella", day: 2, kind: "relax", variant: "estrella" },
  { id: "tue:globo", day: 2, kind: "relax", variant: "globo" },
  { id: "tue:ciclo", day: 2, kind: "relax", variant: "ciclo" },
  { id: "tue:casa", day: 2, kind: "relax", variant: "casa" },
  { id: "wed:piedra", day: 3, kind: "create", variant: "piedra" },
  { id: "wed:escucha", day: 3, kind: "create", variant: "escucha" },
  { id: "wed:palma", day: 3, kind: "create", variant: "palma" },
  { id: "wed:sentidos", day: 3, kind: "create", variant: "sentidos" },
  { id: "wed:felices", day: 3, kind: "create", variant: "felices" },
  { id: "wed:botella", day: 3, kind: "create", variant: "botella" },
  { id: "wed:gratitud", day: 3, kind: "create", variant: "gratitud" },
  { id: "thu:lluvia", day: 4, kind: "move", variant: "lluvia" },
  { id: "thu:saludoluna", day: 4, kind: "move", variant: "saludoluna" },
  { id: "thu:sabor", day: 4, kind: "move", variant: "sabor" },
  { id: "thu:semilla", day: 4, kind: "move", variant: "semilla" },
  { id: "thu:mariposa", day: 4, kind: "move", variant: "mariposa" },
  { id: "thu:barco", day: 4, kind: "move", variant: "barco" },
  { id: "fri:poderes", day: 5, kind: "play", variant: "poderes" },
  { id: "fri:pelota", day: 5, kind: "play", variant: "pelota" },
  { id: "fri:compra", day: 5, kind: "play", variant: "compra" },
  { id: "fri:obstaculos", day: 5, kind: "play", variant: "obstaculos" },
  { id: "fri:stop", day: 5, kind: "play", variant: "stop" },
  { id: "fri:yogui", day: 5, kind: "play", variant: "yogui" },
  { id: "fri:semaforo", day: 5, kind: "play", variant: "semaforo" },
  { id: "fri:nombre", day: 5, kind: "play", variant: "nombre" },
  { id: "fri:drum", day: 5, kind: "play", variant: "drum" },
  { id: "fri:viento", day: 5, kind: "play", variant: "viento" },
];

export const SUGGESTED_WEEK: Readonly<Record<number, readonly string[]>> = {
  1: ["mon:flower", "mon:mantra"], 2: ["tue:nube"], 3: ["wed:piedra"], 4: ["thu:semilla"], 5: ["fri:yogui"],
};
