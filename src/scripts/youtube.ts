// Los videos de YouTube se cargan solo al hacer clic. Delegado, para que funcione
// también con el contenido de las fichas, que se inserta al abrirlas.
document.addEventListener("click", (e) => {
  const box = (e.target as Element).closest<HTMLElement>(".yt-frame");
  if (!box || !box.querySelector("button")) return;
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&rel=0`;
  f.title = box.dataset.title || "Video";
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  box.replaceChildren(f);
});
