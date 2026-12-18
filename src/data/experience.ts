// Datos del hero de la experiencia. El contenido de cada proyecto sigue en projects.ts.
import { projects, type Project } from "./projects";

/** Las cinco tarjetas, en orden, con su posición (% del escenario) y profundidad del parallax. */
const cards = [
  // Acentos del brief del rediseño (no son los `color` de projects.ts, que usa el diseño clásico).
  { slug: "dissonance", accent: "#6D4FE0", tint: "#EEE9FA", x: 16, y: 20, depth: 1.0, tilt: -2 },
  { slug: "muse", accent: "#8C2F52", tint: "#F7E4EC", x: 80, y: 15, depth: 0.6, tilt: 1.5 },
  { slug: "orquesta-corporal", accent: "#0E8074", tint: "#E3F3F0", x: 90, y: 54, depth: 1.2, tilt: -1 },
  { slug: "pasos-de-tradicion", accent: "#B5651D", tint: "#F2E4D3", x: 70, y: 88, depth: 0.8, tilt: 1.5 },
  { slug: "cosmos", accent: "#4B3A9E", tint: "#EEE9FA", x: 20, y: 76, depth: 0.7, tilt: 2 },
];

export const heroCards = cards.map((card) => {
  const project = projects.find((p) => p.slug === card.slug) as Project;
  return { ...card, project };
});

/** Atmósfera de cada proyecto: solo CSS y, en dos casos, un canvas ligero. Sin colores nuevos. */
export type AtmosphereKind = "stars" | "warm" | "beams" | "paper" | "orbit" | "mist" | "rings" | "flow" | "sparks";
const atmospheres: Record<string, { kind: AtmosphereKind; dark: boolean }> = {
  dissonance: { kind: "stars", dark: true },
  muse: { kind: "warm", dark: false },
  "orquesta-corporal": { kind: "beams", dark: false },
  "pasos-de-tradicion": { kind: "paper", dark: false },
  cosmos: { kind: "orbit", dark: true },
  // Fase 3: versiones sobrias, sin canvas, con el `color` que cada proyecto ya tiene en projects.ts.
  "jardin-de-bruma": { kind: "mist", dark: false },
  "contemplar-lo-infinito": { kind: "rings", dark: false },
  cauce: { kind: "flow", dark: false },
  encantar: { kind: "sparks", dark: false },
};
export function atmosphereOf(slug: string) {
  const a = atmospheres[slug];
  if (!a) return null;
  // Los casos principales usan el acento de su tarjeta; los demás, el de su proyecto.
  const card = heroCards.find((c) => c.slug === slug);
  const accent = card?.accent ?? projects.find((p) => p.slug === slug)?.color;
  return accent ? { ...a, accent } : null;
}
