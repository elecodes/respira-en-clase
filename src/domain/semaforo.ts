export type Light = "green" | "yellow" | "red";
export interface Turn { light: Light; pose: number | null }

/** Siguiente luz: nunca repite la anterior, y en rojo elige una postura distinta a la última roja. `rand` devuelve [0,1). */
export function nextTurn(prev: Turn | null, lastPose: number, rand: () => number, poses: number): Turn {
  const lights: Light[] = ["green", "yellow", "red"].filter((l) => l !== prev?.light) as Light[];
  const light = lights[Math.min(lights.length - 1, Math.floor(rand() * lights.length))]!;
  if (light !== "red") return { light, pose: null };
  let pose = Math.min(poses - 1, Math.floor(rand() * poses));
  if (poses > 1 && pose === lastPose) pose = (pose + 1) % poses;
  return { light, pose };
}
