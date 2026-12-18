// Transición continua entre páginas: la imagen y el título de la tarjeta pulsada se
// transforman en la portada y el título del proyecto, y al volver atrás, al revés.
// Solo se nombra lo que se pulsó, para que ningún nombre se repita en la página.
// Sin soporte del navegador (o con movimiento reducido) estos eventos no hacen nada.
const COVER = "ficha-cover";
const TITLE = "ficha-title";
const slugOf = (url: string) => new URL(url, location.href).pathname.match(/\/proyectos\/([^/]+)\/?$|\/projects\/([^/]+)\/?$/)?.slice(1).find(Boolean) ?? "";
const homeOf = (url: string) => !slugOf(url);

function name(img: Element | null | undefined, title: Element | null | undefined) {
  const set = (el: Element | null | undefined, value: string) => {
    if (el instanceof HTMLElement) el.style.viewTransitionName = value;
  };
  set(img, COVER);
  set(title, TITLE);
}
function clear() {
  document.querySelectorAll<HTMLElement>("[style*='view-transition-name']").forEach((el) => (el.style.viewTransitionName = ""));
}

/** La imagen y el título de una tarjeta (pila, "Más proyectos" o ficha) a partir de su enlace. */
function partsOf(link: Element) {
  const box = link.closest(".deck-item, .more li, .sheet");
  if (!box) return null;
  if (box.matches(".deck-item")) return { img: box.querySelector(".deck-card img"), title: box.querySelector("h3") };
  if (box.matches(".sheet")) return { img: box.querySelector(".sheet-print img"), title: box.querySelector(".sheet-intro h2") };
  return { img: box.querySelector("img"), title: box.querySelector("h3") };
}

let clicked: { slug: string; img: Element | null; title: Element | null } | null = null;
document.addEventListener("click", (e) => {
  const link = (e.target as Element).closest?.("a[href]");
  const slug = link ? slugOf(link.getAttribute("href")!) : "";
  const parts = link && slug ? partsOf(link) : null;
  clicked = parts ? { slug, img: parts.img ?? null, title: parts.title ?? null } : null;
});

window.addEventListener("pageswap", (e: any) => {
  if (!e.viewTransition || !e.activation?.entry) return;
  const to = e.activation.entry.url;
  if (!homeOf(to) && clicked) name(clicked.img, clicked.title); // inicio / lista → proyecto
  else if (homeOf(to) || !slugOf(to)) name(document.querySelector(".hero-img"), document.querySelector(".hero-title")); // proyecto → atrás
});

window.addEventListener("pagereveal", (e: any) => {
  const vt = e.viewTransition;
  if (!vt) return;
  const from = (window as any).navigation?.activation?.from?.url as string | undefined;
  const here = slugOf(location.href);
  if (here) {
    name(document.querySelector(".hero-img"), document.querySelector(".hero-title"));
  } else if (from && slugOf(from)) {
    // Volver: solo si la tarjeta de ese proyecto está a la vista; si no, queda el fundido.
    const slug = slugOf(from);
    const link = [...document.querySelectorAll<HTMLAnchorElement>(".more li a, .deck-card")].find((a) => slugOf(a.getAttribute("href")!) === slug);
    const parts = link && partsOf(link);
    const r = parts?.img?.getBoundingClientRect();
    if (parts && r && r.bottom > 0 && r.top < innerHeight && r.width > 0) name(parts.img, parts.title);
  }
  vt.ready?.catch(() => {});
  vt.finished.catch(() => {}).then(clear);
});

// Al volver desde la caché del navegador no debe quedar ningún nombre asignado.
window.addEventListener("pageshow", (e) => e.persisted && clear());
