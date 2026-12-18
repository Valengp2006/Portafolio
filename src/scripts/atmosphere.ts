// Canvas ligeros de las atmósferas (estrellas y órbitas) y pausa de todas fuera de pantalla.
// Sin cursor; ~30 fps; con movimiento reducido se dibuja un solo cuadro.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const small = matchMedia("(max-width: 719px)");
const TAU = Math.PI * 2;

function init(el: HTMLElement) {
  const canvas = el.querySelector("canvas");
  const kind = el.dataset.kind;
  let visible = false;
  let raf = 0;
  let last = 0;

  if (canvas) {
    const ctx = canvas.getContext("2d")!;
    const css = getComputedStyle(el);
    const accent = css.getPropertyValue("--accent").trim() || "#ffffff";
    const paper = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim() || "#FAF7F2";
    let w = 0, h = 0;
    let stars: { x: number; y: number; r: number; p: number; s: number; a: boolean }[] = [];

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = el.clientWidth; h = el.clientHeight;
      if (!w || !h) return;
      canvas!.width = Math.round(w * dpr); canvas!.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(24, Math.min(small.matches ? 38 : 90, Math.round((w * h) / 9000)));
      stars = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 0.5 + Math.random() * 0.9, p: Math.random() * TAU, s: 0.25 + Math.random() * 0.45, a: Math.random() < 0.18 }));
      draw(performance.now() / 1000);
    }

    function draw(t: number) {
      ctx.clearRect(0, 0, w, h);
      if (kind === "stars") {
        for (const s of stars) {
          ctx.globalAlpha = reduced.matches ? 0.55 : 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * s.s + s.p));
          ctx.fillStyle = s.a ? accent : paper;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill();
        }
      } else {
        // Órbitas elípticas inclinadas alrededor de un punto a la derecha; los puntos giran muy despacio.
        const cx = w * 0.74, cy = h * 0.52, tilt = -0.32;
        const rings = small.matches ? 4 : 6;
        ctx.lineWidth = 1;
        for (let i = 0; i < rings; i++) {
          const rx = Math.min(w, h * 2.2) * (0.14 + i * 0.085), ry = rx * 0.34;
          ctx.globalAlpha = 0.2;
          ctx.strokeStyle = paper;
          ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, tilt, 0, TAU); ctx.stroke();
          const dots = 1 + (i % 2);
          for (let k = 0; k < dots; k++) {
            const a = (reduced.matches ? 0 : t) * (0.1 / (1 + i * 0.35)) * (i % 2 ? -1 : 1) + i * 1.7 + (k * TAU) / dots;
            const x = cx + rx * Math.cos(a) * Math.cos(tilt) - ry * Math.sin(a) * Math.sin(tilt);
            const y = cy + rx * Math.cos(a) * Math.sin(tilt) + ry * Math.sin(a) * Math.cos(tilt);
            ctx.globalAlpha = 0.8;
            ctx.fillStyle = k ? paper : accent;
            ctx.beginPath(); ctx.arc(x, y, 1.6 + (i % 3) * 0.5, 0, TAU); ctx.fill();
          }
        }
        ctx.globalAlpha = 0.9; ctx.fillStyle = paper;
        ctx.beginPath(); ctx.arc(cx, cy, 2.4, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return;
      last = now;
      draw(now / 1000);
    }
    const start = () => { if (!raf && !reduced.matches && !document.hidden) raf = requestAnimationFrame(frame); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    new ResizeObserver(resize).observe(el);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : visible && start()));
    reduced.addEventListener("change", () => (reduced.matches ? stop() : visible && start()));
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      el.classList.toggle("is-off", !visible);
      visible ? start() : stop();
    }).observe(el);
  } else {
    new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting)).observe(el);
  }
}

document.querySelectorAll<HTMLElement>(".atmo").forEach(init);
