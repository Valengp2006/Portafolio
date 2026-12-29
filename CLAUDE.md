# Portafolio de Valentina Garzón — guía para agentes

Portafolio UX/UI y de producto (experiencias interactivas), bilingüe es/en, hecho con Astro y publicado en GitHub Pages bajo `base: '/Portafolio'`. Lee `README.md` para la estructura completa.

## Desarrollo

Para iniciar el servidor de desarrollo usa el modo background:

```
astro dev --background
```

Se gestiona con `astro dev stop`, `astro dev status` y `astro dev logs`. Antes de dar algo por terminado corre `npm run build`.

## Reglas del proyecto

- **Contenido de proyectos:** solo en `src/data/projects.ts`. No hardcodear slugs en páginas.
- **Textos generales y de interfaz:** en `src/i18n/copy.ts`.
- **Bilingüe:** todo texto visible lleva `es` y `en`. Nunca dejar un idioma vacío.
- **Rutas e imágenes:** siempre con `url()`, `asset()` o `pagePath()` de `src/i18n/index.ts` (respetan `base`). Nunca `href="/..."` ni `src="/images/..."`.
- **Páginas nuevas:** la lógica va en `src/views/`; los archivos de `src/pages/es` y `src/pages/en` solo llaman a la vista con su `lang`.
- **Imágenes:** `public/images/projects/<slug>/`, WebP preferido, con `alt` en ambos idiomas. Un proyecto sin `cover` usa su color.
- **Datos personales:** correo, GitHub, LinkedIn y CV viven en `src/data/site.ts`.

## Tono del texto

- Primera persona, concreto y sin frases genéricas.
- Posicionamiento: diseñadora UX/UI y de producto con enfoque en experiencias interactivas, para marcas, patrimonio cultural y problemáticas sociales.
- Cada caso de estudio muestra el problema, la investigación, las decisiones de diseño y el resultado; no afirmar nada que no esté en la documentación del proyecto.
- Marcas de terceros: el título de Encantar no usa la marca original, pero el texto del proyecto sí aclara que es un ejercicio académico para esa marca, sin vínculo ni respaldo oficial (decisión de Valentina). En otros proyectos, no usar marcas de terceros sin esa aclaración.
- Disponibilidad vigente: busca prácticas 2027-2 y está abierta a freelance.

## Mantener este archivo al día (regla obligatoria)

Cada vez que un agente cambie contenido, estructura, textos o tome una decisión de diseño/posicionamiento, debe **actualizar en el mismo cambio** las secciones "Decisiones tomadas", "Estado actual" y "Pendientes" de abajo (y `README.md` si cambia la estructura o cómo se agregan proyectos). CLAUDE.md es copia idéntica de este archivo: editar uno y copiarlo al otro.

## Flujo de publicación

- Trabajar en `main` (decisión de Valentina, reafirmada el 27-nov-2026: sin ramas secundarias salvo que ella la pida).
- **No hacer commit ni push sin que Valentina haya revisado y aprobado los cambios** (revisión con `npm run dev`). Al aprobar, el agente hace el commit y el push a `origin/main`; el push dispara el despliegue a GitHub Pages.
- Mensajes de commit en español, descriptivos, con la línea de coautoría que indique el entorno.

## Decisiones tomadas

- **CV en español y en inglés (12-dic-2026):** `public/cv/CV-Valentina-Garzon-Perez.pdf` (ES) y `…-EN.pdf` (EN), hechos en Canva, con título y autor propios en los metadatos. `site.cv` tiene una ruta por idioma y el botón de Contacto descarga el que corresponde. Listan Dissonance, MUSE, Orquesta Corporal y Pasos de Tradición. Coinciden con el portafolio en la realidad aumentada de Pasos y en las fechas de Orquesta.
- **Hero de Inicio (1-dic-2026):** dos niveles de texto: título grande "Diseño de experiencias interactivas e inmersivas" / "Interactive and Immersive Experience Design" y, debajo, la frase de apoyo "Narrativa, UX/UI e investigación de usuarios: del concepto al prototipo" / "Narrative, UX/UI and user research: from concept to prototype" (`home.h1` y `home.tagline` en `copy.ts`), sin línea intermedia. El `<title>` y la meta description de Inicio (`meta` en `copy.ts`) usan el mismo posicionamiento. Otras frases del sitio que aún dicen "producto" no se cambiaron: ver la lista entregada a Valentina.
- **Orden y niveles (27-nov-2026):** el inicio destaca solo tres (`featured`): Dissonance, MUSE y Orquesta Corporal. Casos principales (`tier: 1`, página completa): Dissonance, MUSE, Orquesta Corporal, Pasos de Tradición y Cosmos. "También" (`tier: 2`, versión corta): Jardín de Bruma y Contemplar lo infinito. "Laboratorio" (`tier: 3`, versión corta): Cauce y Encantar. Astrozoa queda fuera. El orden del arreglo es el de prev/siguiente. La home ya no tiene la fila extra de proyectos de nivel 2.
- **Estructura de caso principal (27-nov-2026):** nueve secciones numeradas (constante `CH` en `projects.ts`): 1 Resumen (materia y año) · 2 Rol y equipo (dos columnas: Mi parte / En equipo; lo que hicieron otras personas va como crédito en la última línea de En equipo, y en los individuales como crédito a terceros. No volver a crear la tarjeta "No fue mío") · 3 Reto · 4 Investigación y concepto · 5 Diseño y proceso · 6 Evidencias · 7 Pruebas o resultados (en Dissonance, "Pruebas de usabilidad": grupo pequeño de participantes, hallazgo → cambio) · 8 Aprendizajes · 9 Enlaces. Las versiones cortas usan solo resumen, idea, evidencias y enlaces.
- **Todo el contenido de un proyecto son `blocks`** (`VisualBlocks.astro`): chapter, text, facts, statement, quote, steps, cards, columns, pairs, flow, chips, metrics, gallery, videos (con `vertical` para videos de móvil), awards y links. `Project.astro` solo pinta banner, aviso, bloques y navegación. Ya no existen los campos sections/decisions/system/stack/outcome. Colores neutros del sitio, el color del proyecto solo en detalles y sin cajas oscuras para resaltar (decisión de Valentina).
- **Tarjetas (27-nov-2026):** título, año, etiquetas, "Proyecto académico", marcador "Individual" o "En equipo", texto de 2-3 líneas y "Mi rol" en una línea. La tarjeta grande pone la imagen arriba y el texto debajo. Dissonance lleva "★ 4 distinciones DEX 2026" y aclara que la portada es ATLAS-NET, "la web ficticia de la misión" (no usar "Dissonance-1" en títulos ni pies).
- **Filtros en /proyectos:** Todos · Experiencia inmersiva · UX/UI · Visión artificial · Audiovisual (`immersive`, `ux`, `vision`, `av`; un proyecto puede tener varias). La barra solo aparece con JavaScript, recuerda el filtro en el hash y anuncia el conteo.
- **Pendientes ocultos en el sitio (27-nov-2026):** lo no confirmado se escribe como "[PENDIENTE: …]" en `projects.ts`. No se muestra en ningún lado, tampoco en `astro dev` (pedido de Valentina, 17-dic-2026; `src/data/pending.ts` quita la marca, los elementos que quedan vacíos y las secciones sin contenido; los capítulos se renumeran). Reemplazar cada uno cuando llegue el dato; nunca inventarlo.
- **Primera persona solo para lo propio;** lo del equipo, en plural. No se nombran integrantes. Niveles reales: Figma intermedio-avanzado, Unity básico, TouchDesigner básico-intermedio, programación con apoyo de IA.
- **Dissonance (ajuste 27-nov-2026):** parte de Valentina: dirección creativa, diseño de experiencia, redacción e implementación del sitio público (con apoyo de Claude Code), diseño inicial del sitio ficticio ATLAS-NET y organización de la documentación (con apoyo de IA). ATLAS-NET se desarrolló entre un compañero y ella, con varias versiones; él implementó el sitio. En equipo: los tres actos y la traducción de la investigación. El desarrollo en VR no es suyo. No atribuirle la implementación de ATLAS-NET ni la VR. Las pruebas se describen como "un grupo pequeño de participantes" (sin cifra).
- **Pasos de Tradición (confirmado por Valentina, 12-dic-2026):** implementó la realidad aumentada en Unity (Vuforia) con apoyo de IA, tutoriales y aportes de un compañero (nunca presentarla como trabajo exclusivo); produjo las secuencias audiovisuales con IA y las integró con chroma key, hizo 4 entrevistas con el equipo, escribió el guion del Códice, diseñó la arquitectura de información e implementó el sitio web (Astro, HTML, CSS y JavaScript) con apoyo de IA. Cúpula de Legados y El Rastro de los Gestos se acreditan a compañeros del equipo. La página de Equipo del sitio de Pasos acredita la programación de la RA a otra persona: no modificarla sin que ella lo pida.
- **Cosmos es un proyecto individual** (según el caso documentado en Notion, exportado en julio de 2026, y el repositorio); antes figuraba como proyecto en equipo.
- **MUSE:** investigación en números (27 respuestas, 5 entrevistas) en la sección 4 y 5 pruebas de usabilidad en la 7. Video del prototipo: YouTube R69ZPx201gw (vertical).
- **Orquesta Corporal (27-nov-2026):** la experiencia en vivo es https://valengp2006.github.io/orquesta-corporal/ (reemplaza el enlace del editor de p5.js), con repo https://github.com/Valengp2006/orquesta-corporal, documentación en Notion y video en YouTube (PO6iQugyyH8). Portada: gran final (`orquesta/cover.jpg`); galería de 12 capturas de la experiencia en orden + 3 diagramas de diseño. Las capturas originales (1920×1080 PNG) vienen de `fotos-orquesta-corporal.zip` y se guardan como JPG a 1600 px.

- **MUSE como trabajo en equipo (CV, nov 2026):** los textos dicen que Valentina participó en la investigación UX y en el diseño de wireframes, flujos, UI kit y prototipo, con el trabajo repartido entre el equipo; sus aportes destacados son el flujo de eventos, «Artista de la Semana», el UI Kit y la navegación. La identidad gráfica se atribuye al equipo ("Con el equipo construimos…"). Evitar frases que presenten MUSE como trabajo individual.


- **Atribución en Dissonance (CV actualizado):** los textos distinguen lo del equipo de lo propio. "Con el equipo traducimos la investigación en seis intenciones…"; la dirección creativa y la coherencia sí son de Valentina; ella diseñó e implementó el sitio web (con apoyo de IA) y organizó la documentación del proceso. Rol: Dirección creativa · Diseño de experiencia · Diseño del sitio web · Documentación del proceso.
- **Orquesta Corporal:** la materia se llama "Visión Artificial" (ES; en inglés se deja "Computer Vision", que es el término equivalente) y el 60 FPS se describe como "estables durante casi todas las pruebas".

- **PRINCIPIO DE TRANSPARENCIA (CV, nov 2026):** el aporte de Valentina es la investigación, el diseño de interacción y de experiencia; la programación (p5.js, ml5.js, JavaScript, HTML/CSS) la hace con apoyo de IA y debe decirse con claridad, sin esconderlo ni inflarlo. Unity y TouchDesigner son nivel básico / básico-intermedio. Por eso los roles de Cosmos, Contemplar y Orquesta dicen "Prototipado con apoyo de IA" (no "Programación creativa" ni "Visión por computador"), Orquesta aclara en "Implementación" quién diseñó y quién programó, y Servicios dice que la implementación se hace con apoyo de IA. No agregar texto que atribuya programación propia.
- **Sobre mí (habilidades y herramientas):** cinco grupos con nivel en palabras (Diseño e investigación; Experiencias interactivas; Desarrollo web; IA generativa; Producción y documentación sin nivel), más Idiomas ("Inglés: intermedio-alto, B2") y "Formación en curso" (Especialización de diseño UX/UI de Domestika y Basics: Unity de Domestika). Tone.js, Strudel, Open Stage Control, WebGPU, Node.js, Socket.io y Vuforia NO van ahí; solo como stack de cada proyecto. "Gamificación (propuesta de diseño)" se conserva por coherencia con Servicios y Bruma. Hay un párrafo de transparencia en el texto de Sobre mí.

- **Posicionamiento (nov 2026):** diseñadora UX/UI y de producto con enfoque en experiencias interactivas; busca prácticas 2027-2 y acepta freelance. Ingeniería en Diseño de Entretenimiento Digital, UPB, Medellín. Semestre: "séptimo semestre" (Sobre mí) y "7.º semestre" (hero de Inicio), solo con el número, sin periodo ni año; hay comentarios TODO en `copy.ts` para actualizarlo al pasar a octavo. Ya no se escribe "graduación prevista 2028".
- **Bilingüe es/en** con rutas `/es/` y `/en/` (nombres de sección traducidos). La raíz redirige según el idioma del navegador.
- **Luna y las Estrellas Perdidas se retiró** del portafolio (no es su enfoque actual).
- **Dissonance** lleva los 4 reconocimientos DEX 2026 (certificados del 10-nov-2026) con la imagen de cada certificado: Mejor Producto: Experiencias Interactivas; Mejor Interacción Jugador-Entorno; Estilo Visual Más Original; Mención de Honor Taller 6. Su rol: dirección creativa. Los certificados se recortaron para quitar la marca de agua de CamScanner (originales en Downloads/ de Valentina).
- **Hechizos pasó a llamarse "Encantar"** (slug `encantar`): el nombre original usaba una marca de terceros y ningún texto la menciona. Viene del verbo central del proyecto.
- **Jardín de Bruma** ya está publicado: es un proyecto real para la marca Bruma (emprendimiento de Medellín), en equipo de 3 (Miranda López Gómez, Nikki Ortiz Ospina y Valentina), octubre 2026. El contenido sale de su presentación "BRUMA X GAMIFICACIÓN"; su rol (confirmado por ella): planteamiento de la idea y presentación de la propuesta, en conjunto con sus compañeras. La portada es una captura de la diapositiva de portada y se queda así por ahora.
- **Fechas:** Dissonance, julio a noviembre 2026; Contemplar lo infinito, septiembre 2026; Orquesta Corporal, octubre – noviembre 2026; Cauce, Encantar y Jardín de Bruma, octubre 2026.
- **Pasos de Tradición** (taller 5): reconocimiento «Mejor proyecto del Taller 5: Experiencias Interactivas» (nombre exacto dado por Valentina; sin imagen de certificado por ahora); sitio https://valengp2006.github.io/pasos-de-tradicion/; portada: la página del Códice (cover.webp, aportada por Valentina); galería con imágenes de su propio sitio.
- **MUSE** se amplió con el contenido de su deck de Figma (https://www.figma.com/deck/D16IOQE3BsvhIg70jK0tMP/Portafolio-UX-UI): rol, problema, investigación, usuario objetivo, UI Kit, wireframes, prototipo y reflexión. La galería y la portada salen de diapositivas exportadas en 2000×1299 aportadas por Valentina (wireframes, UI Kit y prototipo; la portada es un recorte de los teléfonos sobre fondo negro). La diapositiva del usuario objetivo (persona "Oscar") sí se publicó tal cual por decisión de Valentina, aunque su foto es de stock con una marca de agua tenue (Vecteezy): si se consigue una imagen con licencia o generada, reemplazar `muse/persona.webp`. Enlace a la presentación completa: https://www.figma.com/deck/D16IOQE3BsvhIg70jK0tMP.
- **Videos centrados:** una sola columna centrada si hay 1 video; 2 columnas si hay varios, y el último queda centrado si son impares.
- **Servicios (4 bloques, nov 2026):** 1) Investigación UX y diseño UI de producto; 2) Gamificación y fidelización para emprendimientos (nuevo, basado en Jardín de Bruma); 3) Experiencias interactivas para eventos e instalaciones; 4) Patrimonio cultural e impacto social (texto sin cambios). Textos en `copy.ts` (`services`), con la intro dada por Valentina. Ilustraciones en `public/images/servicios/`: `ux-ui` (violeta), `gamificacion` (verde isométrica: progreso y niveles), `experiencias-interactivas` (dorada) y `patrimonio-cultural` (verde de navegador con código). Son decorativas (`alt=""`). Sobra la ilustración violeta de audio, por si se quiere usar en otro lugar. Las preguntas se muestran abiertas (no colapsables).
- **Redacción académica:** Sobre mí dice "He desarrollado proyectos académicos para marcas, patrimonio cultural y problemáticas sociales"; evitar frases que suenen a experiencia profesional. En Sobre mí, la mención se muestra como "Mención de Honor, Taller 6: Experiencias Interactivas" (campo `kind` del premio).
- **Íconos ↗ solo en enlaces externos** (correo, LinkedIn, GitHub, sitios, repos). Los internos (tarjetas, "Ver proyecto", "Escríbeme", "Sobre mí", "Ver todos", reconocimientos) no llevan ícono; la tarjeta grande de la home usa →, y "Descargar CV" usa ↓.
- La gamificación ya se refleja en Inicio (área «Marcas y producto digital», que ahora menciona gamificación y fidelización para emprendimientos) y en Contacto («Enfoque» suma «Gamificación»).
- La portada de Jardín de Bruma es la diapositiva de portada recortada para que no se vean los nombres de las integrantes (`public/images/projects/jardin-de-bruma/cover.jpg`, sin la fila inferior).
- **Sobre mí, herramientas y habilidades:** se actualizaron según los proyectos publicados (`toolGroups` y `skills` en `copy.ts`, agrupadas por propósito; se quitaron Reaper y Canva, que ya no aparecen en ningún proyecto). Si cambian los proyectos, revisar estas listas.
- **Pie de página:** solo "Medellín, Colombia — 2026" (Valentina pidió quitar la frase de prácticas 2027-2 del footer; la disponibilidad se sigue mostrando en la home y en Contacto).
- **Navegación:** al final de cada proyecto hay una barra compacta de una sola fila: [← miniatura · Proyecto anterior + nombre] · [Todos los proyectos] · [Siguiente proyecto + nombre · miniatura →] (`rel="prev"`/`rel="next"`). Sin tarjetas grandes, para que no resulte confusa. El orden es circular; en móvil se apila.
- **Orquesta Corporal** se amplió con la implementación técnica y las decisiones de diseño; documentación completa en Notion y versión funcionando en el navegador (p5.js Web Editor, requiere cámara); ambos enlaces están en el proyecto.
- **Dissonance** tiene su video "Recorrido completo (versión acelerada)" en YouTube (5wiIbKju99w).
- **Jardín de Bruma** es un proyecto solo conceptual: no tiene videos ni prototipo funcional y no se prevé agregarlos.
- **Cosmos** corrige su stack: público desde el teléfono (Node.js + Socket.io), performer en iPad (Open Stage Control), Strudel y TouchDesigner.
- **Enlaces a repositorios** (`links` con "Repositorio en GitHub"): Dissonance, Contemplar lo infinito, Cauce (why-bother), Encantar, Cosmos (Proyecto_Cosmos) y Pasos de Tradición. MUSE y Jardín de Bruma no tienen repo enlazado.
- **Repo de Hechizos → `encantar`:** el enlace del sitio ya apunta a `Valengp2006/encantar`. Ya está renombrado (nov 2026) y su sitio vive en valengp2006.github.io/encantar/. La carpeta local y su remoto siguen con el nombre viejo.
- **Videos:** cada proyecto puede tener `videos` en `projects.ts`: `youtube` (ID; se carga solo al hacer clic, vía youtube-nocookie) o `src` (MP4 en `public/videos/`, con `poster`). Todos los videos actuales están en YouTube: Cosmos, Pasos de Tradición (4: Making of, Códice, Rastro de los Gestos y Cúpula de Legados), Cauce (mbFWkJXmFDI), Contemplar lo infinito (ki0KPbzuUF4) y Encantar (CHbMVxdAO8U). No se guardan videos pesados en el repo (límite de GitHub y peso en el historial); `public/videos/` quedó sin uso.
- **Cauce:** su portada y galería salen de fotogramas de su grabación (los de la captura en vivo se descartaron por oscuros). Contemplar sumó dos fotogramas del ensayo.
- **Favicon:** reemplazado el de Astro por un monograma "V" (fondo tinta #1F1B16, letra papel #FAF7F2): `public/favicon.svg`, `favicon.ico` y `apple-touch-icon.png`, enlazados en `Layout.astro`. Valentina confirmó que funciona bien (nov 2026).
- **node_modules** salió del repositorio (se agregó `.gitignore`).
- **Retrato:** `public/images/valentina.jpg` (foto nueva de Valentina). La portada de Dissonance es la terminal de ATLAS-NET (aportada por Valentina); las de Contemplar lo infinito y Orquesta Corporal siguen siendo provisionales (salen de su propio material).

## Rediseño "experiencia" (inicio publicado)

- Pedido de Valentina (12-dic-2026), por fases: 1 hero + vía rápida + movimiento reducido (aprobada) · 2 pila 3D de proyectos (aprobada) · 3 detalle (aprobada) · 4 pulido, móvil, Lighthouse y ES/EN (hecha, por revisar). Valentina aprobó publicarlo en `main` el 16-dic-2026.
- `/es/` y `/en/` muestran `src/views/Experience.astro`; el diseño actual pasa a `/es/clasico/` y `/en/classic/` (`src/views/Home.astro`), sin botón en la barra (pedido de Valentina, 16-dic-2026).
- Los acentos de las tarjetas (`src/data/experience.ts`) son los del brief y difieren de `color` en `projects.ts` para Dissonance, Orquesta Corporal y Cosmos (por confirmar).
- Pila 3D (`src/components/ProjectDeck.astro`): pin con ScrollTrigger solo con ancho ≥ 900 px, alto ≥ 560 px y sin movimiento reducido; en el resto es una lista vertical. 
- Fichas (`src/components/ProjectSheets.astro`): un `<dialog>` por proyecto que usa los mismos `blocks` que la página (no duplicar textos ni créditos). No es modal para que la barra siga usable. Diseño editorial a pantalla completa (pedido de Valentina: menos tradicional): portada de color con número y copia impresa, índice de capítulos y bloques como hojas sobre una mesa. Los estilos usan `dialog.sheet` para ganarle a los de `VisualBlocks`; las páginas de proyecto no cambian. Dirección `#ficha-<slug>`; sin JavaScript, los enlaces abren la página del proyecto.
- El inicio termina con Sobre mí, Servicios y Contacto (`src/components/HomeSections.astro`), con los mismos textos de `copy.ts` que sus páginas.
- Móvil: las tarjetas del hero son una tira horizontal y la lista de proyectos no fija el scroll. Las fuentes se cargan sin bloquear solo en la experiencia. Lighthouse local (14-dic-2026): 100 en rendimiento y accesibilidad, ES y EN, móvil y escritorio.
- Movimiento: GSAP, cargado solo con puntero fino, ancho ≥ 720 px y sin `prefers-reduced-motion`. Todo el contenido está en HTML.

## Ajustes de la auditoría (16-dic-2026)

- Barra única en todo el sitio (`QuickBar.astro`): Proyectos, Sobre mí, Servicios, Contacto, CV y ES/EN, con anclas al inicio. `Nav.astro` queda solo para la versión clásica. Un solo `header` y un solo `nav` por página.
- Las fichas del inicio traen su contenido de `/proyectos/<slug>/` al abrirse; no volver a renderizar los `blocks` en el HTML del inicio.
- Los estilos de los bloques viven en `src/styles/blocks.css` (no en el componente) porque las fichas del inicio insertan el HTML al abrirse; lo importan `VisualBlocks.astro` y `ProjectSheets.astro` (arreglo del 17-dic-2026).
- Bajo la pila hay "Más proyectos" (`MoreProjects.astro`): los proyectos con `tier` distinto de 1, con miniatura en `public/images/experiencia/<slug>.webp`.
- Filtros nuevos: `gamification` y `generative`.
- Imágenes para compartir (1200×630) en `public/images/og/`, una por proyecto (`<slug>.jpg`) e `inicio-es|en.jpg` (la del inicio está por confirmar).
- Portada de cada proyecto: campos opcionales `banner`, `bannerRatio` y `bannerMax` en `projects.ts`.
- CV: los enlaces apuntan a `cv/CV-Valentina-Garzon-Perez.pdf` y `…-EN.pdf` (los PDF del 12-dic renombrados, 17-dic-2026; no hay versiones nuevas).
- Habilidades: ya no hay grupo "Desarrollo web" ni "Basics: Unity" en formación (reemplaza lo dicho más arriba sobre esos dos).
- Texto de etiquetas y pies a 13 px o más; toques de 44 px en móvil; no usar `--ink-muted` como color de texto (no alcanza AA).

## Atmósferas (publicadas el 17-dic-2026)

- Pedido de Valentina (17-dic-2026), por fases; Se trabajó en la rama `experiencia-atmosferas` y Valentina aprobó publicarlo. Principios: elegante y contenido, 400–700 ms, solo transform/opacity/color/background, un solo fondo animado por pantalla, sin colores nuevos, AA, `prefers-reduced-motion` sin animaciones, Lighthouse ≥ 90, móvil sin efectos de cursor.
- **Fase 1 (aprobada):** (A) la pila 3D tiñe su fondo con el acento del proyecto al frente (`--ambient`, registrada con `@property` en `global.css`, transición de 600 ms; degradado radial en `.deck-pin::before`, solo con la pila fija y fuera de movimiento reducido). (B) transición continua tarjeta → ficha: en el inicio, `document.startViewTransition` con nombres `ficha-cover` y `ficha-title` puestos solo en la tarjeta pulsada y luego en la ficha (`ProjectSheets.astro`); entre páginas (Más proyectos → proyecto, "Abrir como página", volver), View Transitions nativas entre documentos con `src/scripts/transitions.ts` (eventos `pageswap`/`pagereveal`). No se usa el router cliente de Astro para no romper los scripts de la pila y las fichas. Sin soporte o con movimiento reducido, navegación normal.
- **Fase 2 (aprobada):** atmósfera propia en la franja de la portada de las páginas de los cinco casos principales y en la cabecera de sus fichas del inicio (`src/components/Atmosphere.astro`, `src/scripts/atmosphere.ts`; mapa en `atmosphereOf()` de `src/data/experience.ts`). Dissonance: estrellas en canvas con parpadeo lento sobre fondo oscuro. MUSE: degradado cálido con tres luces que derivan. Orquesta Corporal: haces de escenario que se mecen. Pasos de Tradición: tono cálido con textura de papel estática muy leve. Cosmos: fondo profundo con órbitas y puntos que giran despacio. Todo sale de `--accent`, `--ink` y `--paper` (sin colores nuevos). Se pausa fuera de pantalla (IntersectionObserver) y con movimiento reducido queda quieto. Las páginas de estos cinco usan el acento de `experience.ts` (no `color` de `projects.ts`) en números de capítulo, líneas, chips, notas y citas; el texto de acento se mezcla con tinta para cumplir AA. La fase 3 extiende esto a los otros cuatro.
- **Fase 3 (aprobada):** versiones sobrias, sin canvas y con el `color` de cada proyecto: Jardín de Bruma (bancos de niebla), Contemplar lo infinito (anillos concéntricos que respiran), Cauce (líneas de corriente) y Encantar (destellos). QA: ES/EN a 390, 768 y 1440 sin desbordes ni errores, teclado (en portadas oscuras el anillo de foco es color papel), movimiento reducido sin animaciones y Lighthouse de accesibilidad 100. Los subtítulos `.section-label` y `.eyebrow` pasan de `--ink-muted` a `--ink-soft` (no cumplían AA).

## Fichas: sistema de componentes (publicado el 28-dic-2026)

- Pedido de Valentina (17-dic-2026), por fases: 1 sistema de componentes (aprobada) · 2 interactividad en fichas (aprobada) · 3 resto del portafolio (aprobada) · 4 QA (aprobada). Publicado en `main` el 28-dic-2026 con su aprobación. No hacer merge ni deploy sin su aprobación. No cambiar textos ni atribuciones.
- Estilos de los bloques en `src/styles/blocks.css` (no en el componente): lo importan `VisualBlocks.astro` y `ProjectSheets.astro`. Antes las fichas del inicio cargaban sin esos estilos (fallo publicado desde la auditoría).
- Columnas según cantidad (`.row[data-n]`, con consultas de contenedor): sin huérfanos; la última fila queda centrada.
- Variantes en `projects.ts`: `steps` `variant: "pipeline"` (Entrada → Procesamiento → Salida); `cards` `variant: "tagged"` (la primera frase es el tipo y va como chip); `chips` `variant: "numbered"` (decisiones). `steps` y `flow` son secuencias con conector y paso activo; `pairs` es antes → después con filas alineadas (subgrid).
- `src/scripts/blocks.ts`: paso activo, conteo de cifras, aparición de imágenes y visor (diálogo modal con flechas y Esc).
- Fichas cortas (`tier` 2 y 3): `light`, galería más ancha y etiquetas con el acento. Galería de Orquesta en grupos: Inicio, Tutorial de gestos, Dirección, Final y Diagramas de diseño (este último nombre, por confirmar).
- Bajo 900 px la barra es una sola fila con botón "Menú"; sin JavaScript quedan las dos filas.
- Encantar, "Herramientas": "(con apoyo de IA)" tras JavaScript y Vite.
- Fase 2: "Resumen en 30 segundos" plegable (sale de `summary`, `roleLine`, año, modo y distinción); franja de capítulos bajo el menú y barra de progreso (`ReadingNav.astro`; Valentina descartó el índice lateral porque se veía extraño); `cards` `variant: "eggs"` (easter eggs con su gesto y botón Revelar/Ocultar), `"agents"` (diagrama de Cosmos) y `"gestures"` (dibujos de `Gesture.astro`, provisionales: confirmar si hay material gráfico propio). Los `@keyframes` van fuera del bloque anidado de `blocks.css`.
- Fase 3: las herramientas (Sobre mí e inicio) abren los proyectos donde se usaron y cada servicio enlaza los que lo respaldan, con su captura; el mapa está en `src/data/connections.ts` y **falta que Valentina lo confirme**. Las preguntas de Servicios ahora son acordeones (reemplaza "se muestran abiertas"). "Más proyectos" tiene filtros y vista previa al pasar el cursor; Contacto, "Copiar correo"; la barra marca la sección del inicio en la que vas.
- Anterior y siguiente siempre a mano: en las páginas de proyecto, en la franja bajo el menú (ya no se oculta); en las fichas del inicio, flechas entre las cinco.
- Aprendizajes de las 4 fichas cortas: no hay texto visible; hay un comentario en `projects.ts` que dice cómo añadirlos. No inventarlos.
- Ilustraciones de Servicios: se conservan; se puede proponer cambiarlas por capturas de los proyectos.
- Fase 4 (28-dic-2026): QA en Chrome automatizado (ES/EN, 320 a 1440, teclado, movimiento reducido, sin JavaScript, enlaces) y Lighthouse de main contra la rama: sin regresiones. Se corrigió el orden de títulos en Sobre mí y Contacto. La transición entre páginas a veces se omite en la primera visita, igual que en main.

## Mundo interactivo (publicado el 28-dic-2026)

- Pedido de Valentina (28-dic-2026), por fases: 1 firma y escenas (aprobada) · 2 cosas que se manipulan (aprobada) · 3 pulido (aprobada). Publicado en `main` con su aprobación. No hacer merge ni deploy sin su aprobación. No inventar nombres, cifras ni textos; sin formularios ni datos personales nuevos. Cada fase se entrega con diff y capturas a 1440/768/390.
- Fase 1: firma del nombre en el hero (`Signature.astro`); escenas de color por sección (sin motivo de marca: Valentina vio demasiadas ondas y se quitaron todas; no volver a ponerlas), y barra en píldora, todo en `src/styles/scenes.css` y solo en el inicio.
- Animaciones pequeñas (pedido del 28-dic): entrada de las tarjetas, latido de disponibilidad y respuestas al cursor. Valentina descartó el cursor propio y la onda (no volver a ponerlos). Ninguna con `prefers-reduced-motion`.
- El minificador funde `animation` + `animation-timeline: view()` en un atajo inválido: usar `animation-timeline: var(--tl, view())`. Las animaciones de scroll de la pila en móvil y de las fichas no funcionaban en lo publicado.

- Fase 2: orden del inicio: hero, pila 3D (Valentina la conserva), `MoreProjects` (pila de cartas), `AllProjects` (carrusel con filtros de los 9, además de la pila, a pedido suyo), `HowIWork` (pasos de `home.steps` con hilo), `Marquee` (disciplinas de Contacto › Enfoque), Sobre mí (fondo claro: Valentina lo vio saturado y descartó las herramientas que caen; no volver a ponerlos; personalidad solo con la frase destacada y su trazo), Servicios (sus acordeones son las preguntas frecuentes) y Contacto (tarjeta clara centrada; el fondo vino no le gustó). Titulares por línea en `src/scripts/headlines.ts`. `MiniCard.astro` es la tarjeta de las dos listas nuevas (`ProjectCard.astro` sigue siendo la de la versión clásica y /proyectos).

- Ajustes de Valentina a la fase 2: sin ondas; Contacto en tarjeta clara centrada; `MoreProjects` es la continuación oscura de la pila 3D, a todo el ancho; Sobre mí en el inicio lleva retrato, frase destacada y herramientas por grupos con `ToolTile.astro` (nivel en palabras y rayas, portadas de los proyectos según `connections.ts`). `ToolChip.astro` queda para la página Sobre mí.

- Fase 3: sin contadores ni cifras nuevas; Contacto solo con los enlaces que ya existían. Las tarjetas claras sobre escena oscura usan anillo de foco claro; la banda no se mueve sin JavaScript ni con movimiento reducido; objetivos táctiles de 44 px.

- Arreglos tras publicar (publicados el 28-dic-2026): las fichas de herramientas abiertas crecen sin desbordarse y todas tienen el mismo ancho; en las fichas de proyecto, número y título del capítulo van en una línea y la pregunta va alineada a la izquierda, sin comilla gigante.

## Estado actual

- 31 páginas generadas (es/en); build sin errores, sin enlaces ni imágenes rotas y con la misma estructura en ambos idiomas.
- Reestructura de los 9 proyectos publicada en `main` (27-nov-2026), por pedido de Valentina; las marcas [PENDIENTE] no se muestran en el sitio. Para subir cambios sin desplegar, usar `[skip ci]` en el mensaje del commit. El workflow usa el grupo de concurrencia `pages-2`.
- Capturas de la web ficticia y del sitio de Dissonance en `public/images/projects/dissonance/` (tomadas de las versiones publicadas).

## Pendientes

- Confirmar que los cuatro pasos de `home.steps` describen su proceso, y si quiere preguntas frecuentes generales (hoy solo están las de Servicios).
- Datos [PENDIENTE] (ocultos en el sitio): Dissonance (fecha y perfil de las pruebas, cuáles dos puzzles quedaron, cambios en VR, aprendizaje como directora creativa); MUSE (materia, qué no fue suyo, cambios tras las pruebas); Orquesta (pruebas con personas, aprendizajes); Pasos (pruebas con personas); Cosmos (materia, resultados medidos).
- Hablar con el equipo sobre los créditos publicados en el sitio de Dissonance (página de Equipo).
- Portadas finales de los proyectos, fotos de Cosmos en mejor calidad, remoto local de `hechizos-disney` al repo `encantar`, actualizar CV y LinkedIn.
- Actualizar el semestre al pasar a octavo (TODO en `copy.ts`).
- Probar la rama en Safari y en un celular real; con lector de pantalla.
- Confirmar el mapa de `src/data/connections.ts`, el nombre "Diagramas de diseño" y los dibujos de los gestos.
- La versión clásica (sin enlace) se desborda 18 px a 320 px de ancho; ya pasaba en main.

## Documentación de Astro

Documentación completa: https://docs.astro.build

- [Rutas, páginas dinámicas y middleware](https://docs.astro.build/en/guides/routing/)
- [Componentes Astro](https://docs.astro.build/en/basics/astro-components/)
- [Contenido y colecciones](https://docs.astro.build/en/guides/content-collections/)
- [Estilos](https://docs.astro.build/en/guides/styling/)
- [Internacionalización](https://docs.astro.build/en/guides/internationalization/)
