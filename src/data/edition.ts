import type { Edition } from "../domain/entitlements";
import { SUGGESTED_WEEK } from "./activities";

/** Actividades gratuitas de la edición de prueba: una por día, las del primer MVP. */
export const FREE_IDS: readonly string[] = ["mon:star", "tue:nube", "wed:piedra", "thu:semilla", "fri:yogui"];

export const TRIAL_WEEK: Readonly<Record<number, readonly string[]>> = { 1: ["mon:star"], 2: ["tue:nube"], 3: ["wed:piedra"], 4: ["thu:semilla"], 5: ["fri:yogui"] };

export const suggestedWeek = (edition: Edition): Readonly<Record<number, readonly string[]>> => (edition === "trial" ? TRIAL_WEEK : SUGGESTED_WEEK);
