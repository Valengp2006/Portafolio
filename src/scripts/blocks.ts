// Comportamiento de los bloques de una ficha: estado activo de las secuencias, conteo de las
// cifras, aparición de las imágenes y visor ampliado. Todo el contenido ya está en el HTML.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

/* Secuencias: el paso señalado queda activo. */
const activate = (e: Event) => {
  const step = (e.target as Element).closest?.(".seq > li");
  if (!step) return;
  step.parentElement!.querySelectorAll(":scope > li").forEach((li) => li.classList.toggle("is-active", li === step));
};
["click", "focusin", "pointerover"].forEach((type) => document.addEventListener(type, activate));

/* Cifras: cuentan una vez al entrar y terminan en el texto original. */
function count(el: HTMLElement) {
  const final = el.textContent!;
  const match = final.match(/\d+(?:[.,]\d+)?/);
  if (!match || reduced.matches) return;
  const decimals = match[0].split(/[.,]/)[1]?.length ?? 0;
  const sep = match[0].includes(",") ? "," : ".";
  const target = Number(match[0].replace(",", "."));
  el.setAttribute("aria-label", final);
  const start = performance.now();
  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / 700);
    el.textContent = t === 1 ? final : final.replace(match[0], (target * (1 - (1 - t) ** 3)).toFixed(decimals).replace(".", sep));
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { seen.unobserve(e.target); count(e.target as HTMLElement); }
}, { threshold: 0.6 });

/* Imágenes: aparecen al terminar de cargar; si ya están, no se tocan. */
function fade(img: HTMLImageElement) {
  if (reduced.matches || img.complete) return;
  img.style.opacity = "0";
  const show = () => { img.style.transition = "opacity 0.4s ease"; img.style.opacity = ""; };
  img.addEventListener("load", show, { once: true });
  img.addEventListener("error", show, { once: true });
}

function init(root: ParentNode) {
  root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => seen.observe(el));
  root.querySelectorAll<HTMLImageElement>(".gallery-grid img, .award-img").forEach(fade);
}
init(document);
document.addEventListener("vb:ready", (e) => init((e as CustomEvent<HTMLElement>).detail));

/* Visor: un diálogo modal (el navegador retiene el foco y cierra con Esc). */
let box: HTMLDialogElement | null = null;
let list: HTMLAnchorElement[] = [];
let index = 0;

function show(i: number) {
  index = (i + list.length) % list.length;
  const link = list[index];
  const img = box!.querySelector("img")!;
  img.src = link.href;
  img.alt = link.querySelector("img")!.alt;
  box!.querySelector("figcaption")!.textContent = img.alt;
  box!.querySelector(".lb-count")!.textContent = `${index + 1} / ${list.length}`;
  box!.querySelectorAll<HTMLElement>(".lb-prev, .lb-next").forEach((b) => (b.hidden = list.length < 2));
}

function build(labels: DOMStringMap) {
  box?.remove();
  box = document.createElement("dialog");
  box.className = "lb";
  box.setAttribute("aria-label", labels.viewer!);
  box.innerHTML = `<p class="lb-count" aria-live="polite"></p><button type="button" class="lb-close">✕</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-prev">←</button><button type="button" class="lb-next">→</button>`;
  const set = (sel: string, label: string) => box!.querySelector(sel)!.setAttribute("aria-label", label);
  set(".lb-close", labels.close!);
  set(".lb-prev", labels.prev!);
  set(".lb-next", labels.next!);
  box.addEventListener("click", (e) => {
    const t = e.target as Element;
    if (t === box || t.closest(".lb-close")) box!.close();
    else if (t.closest(".lb-prev")) show(index - 1);
    else if (t.closest(".lb-next")) show(index + 1);
  });
  box.addEventListener("keydown", (e) => {
    // La ficha que está detrás también escucha Esc: aquí solo se cierra el visor.
    if (e.key === "Escape") e.stopPropagation();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  box.addEventListener("close", () => { list[index]?.focus(); document.documentElement.classList.remove("lb-on"); });
  document.body.append(box);
}

document.addEventListener("click", (e) => {
  const link = (e.target as Element).closest?.<HTMLAnchorElement>("a.lb-open");
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  // El visor recorre todas las imágenes de la ficha, en orden.
  list = [...link.closest(".vb-root")!.querySelectorAll<HTMLAnchorElement>("a.lb-open")];
  build(link.dataset);
  box!.showModal();
  document.documentElement.classList.add("lb-on");
  show(list.indexOf(link));
});
