import { parseBuyUrl, type Edition } from "../domain/entitlements";

/** Se fija al compilar: `vite build --mode trial` (ver `.env.trial`). Sin configurar, edición completa. */
export const EDITION: Edition = import.meta.env.VITE_EDITION === "trial" ? "trial" : "full";
/** Enlace de compra del pack completo (https). Sin configurar, la pantalla dice que llegará pronto. */
export const BUY_URL: string | null = parseBuyUrl(import.meta.env.VITE_BUY_URL);
/** Las «notas para revisar» (de dónde sale cada texto, qué es propuesto) son para quien edita el contenido:
 *  se ven con `npm run dev` y desaparecen en las compilaciones publicadas, salvo `VITE_REVIEW_NOTES=1`. */
export const SHOW_REVIEW_NOTES: boolean = import.meta.env.DEV || import.meta.env.VITE_REVIEW_NOTES === "1";
/** Enlace (https) a un formulario para recoger comentarios de educadores y familias. Sin configurar, no se muestra nada. */
export const FEEDBACK_URL: string | null = parseBuyUrl(import.meta.env.VITE_FEEDBACK_URL);
