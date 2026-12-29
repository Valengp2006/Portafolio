// Titulares de las escenas: cada línea sube desde detrás de una máscara al entrar en vista.
// Solo se preparan los que aún están por debajo de la pantalla; sin movimiento reducido no hace nada.
if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  document.fonts.ready.then(() => {
    const titles = [...document.querySelectorAll<HTMLElement>(".xp section.scene h2")].filter(
      (h) => h.getBoundingClientRect().top > innerHeight
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          const h = e.target as HTMLElement;
          h.classList.add("go");
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    for (const h of titles) {
      const words = h.textContent!.trim().split(/\s+/);
      h.textContent = "";
      const spans = words.map((w, i) => {
        const mask = document.createElement("span");
        mask.className = "kw";
        const inner = document.createElement("span");
        inner.textContent = w;
        mask.append(inner);
        h.append(mask, i < words.length - 1 ? " " : "");
        return mask;
      });
      let line = -1, last = -1;
      for (const s of spans) {
        if (s.offsetTop !== last) { last = s.offsetTop; line++; }
        s.style.setProperty("--line-n", String(line));
      }
      h.classList.add("kinetic");
      io.observe(h);
    }
  });
}
