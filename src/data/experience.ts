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
