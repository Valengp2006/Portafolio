// Qué proyectos respaldan cada herramienta y cada servicio. Sale de lo que ya dice cada ficha
// en `projects.ts`. [PENDIENTE: confirmar este mapa con Valentina].
const repos = ["dissonance", "orquesta-corporal", "pasos-de-tradicion", "cosmos", "contemplar-lo-infinito", "cauce", "encantar"];
const withAI = ["dissonance", "orquesta-corporal", "pasos-de-tradicion", "cosmos", "contemplar-lo-infinito", "cauce", "encantar"];

/** La clave es el nombre en español de la herramienta en `about.skillGroups`. */
export const toolProjects: Record<string, string[]> = {
  "Figma": ["muse", "pasos-de-tradicion"],
  "FigJam": ["muse"],
  "Investigación UX": ["muse", "dissonance"],
  "Pruebas con usuarios": ["muse", "dissonance"],
  "UI kit": ["muse"],
  "Arquitectura de información": ["muse", "pasos-de-tradicion"],
  "Gamificación": ["jardin-de-bruma"],
  "Diseño de experiencia para VR y AR (proyectos académicos)": ["dissonance", "pasos-de-tradicion"],
  "Diseño de interacción": ["dissonance", "orquesta-corporal", "cosmos"],
  "Unity": ["pasos-de-tradicion"],
  "TouchDesigner": ["cosmos"],
  "p5.js y ml5.js": ["orquesta-corporal", "cauce"],
  "Prototipado y programación asistidos por IA": withAI,
  "Producción de video con Luma AI": ["pasos-de-tradicion"],
  "Notion": ["muse", "orquesta-corporal"],
  "Google Forms": ["muse"],
  "GitHub": repos,
  "CapCut": ["pasos-de-tradicion"],
};

/** La clave es el título en español del servicio en `services.items`. */
export const serviceProjects: Record<string, string[]> = {
  "Experiencias interactivas para eventos e instalaciones": ["orquesta-corporal", "cosmos", "dissonance"],
  "Investigación UX y diseño UI de producto": ["muse"],
  "Patrimonio cultural e impacto social": ["pasos-de-tradicion"],
  "Gamificación y fidelización para emprendimientos": ["jardin-de-bruma"],
};
