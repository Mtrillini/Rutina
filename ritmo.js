// Ritmo: arma la barra de arriba (isotipo, nombre y modo oscuro) y la navegación inferior.
// Uso: <script src="../ritmo.js" data-base="../" data-seccion="rutina"></script> dentro de <head>.
// No toca datos de las solapas: solo guarda la preferencia de modo oscuro en este dispositivo.
(function () {
  const yo = document.currentScript;
  const base = (yo && yo.dataset.base) || "";
  const seccion = (yo && yo.dataset.seccion) || "inicio";
  const CLAVE = "ritmo-tema";
  const raiz = document.documentElement;

  // Aplica el modo antes de pintar, para que no parpadee.
  let tema = null;
  try { tema = localStorage.getItem(CLAVE); } catch (e) {}
  if (!tema) tema = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  raiz.classList.toggle("dark", tema === "oscuro");
  // La barra del navegador del celular acompaña el fondo de la app.
  function pintarBarra() {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = raiz.classList.contains("dark") ? "#0E1110" : "#F5F6F6";
  }
  pintarBarra();

  const svg = (d) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const ICONOS = {
    inicio: "M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1Z",
    rutina: "M7 6v12M17 6v12M3.5 9v6M20.5 9v6M7 12h10",
    dieta: "M4 3v6a3 3 0 0 0 6 0V3M7 3v18M19 14V3c-2.5 1-4 4-4 8v3h4Zm0 0v7",
    finanzas: "M4 6v11.5A2.5 2.5 0 0 0 6.5 20H20V8.5H6A2 2 0 0 1 6 4h12v4.5M16 14.25h.01",
    luna: "M20 14.5A8.5 8.5 0 1 1 9.5 4 6.8 6.8 0 0 0 20 14.5Z",
    sol: "M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1",
  };
  const SECCIONES = [
    ["inicio", "Inicio", "index.html"],
    ["rutina", "Rutina", "rutina/index.html"],
    ["dieta", "Dieta", "dieta/index.html"],
    ["finanzas", "Finanzas", "finanzas/index.html"],
  ];

  function botonTema() {
    const oscuro = raiz.classList.contains("dark");
    return `<button type="button" class="r-round" id="r-tema" aria-label="${oscuro ? "Pasar a modo claro" : "Pasar a modo oscuro"}">${svg(oscuro ? ICONOS.sol : ICONOS.luna)}</button>`;
  }

  function armar() {
    const arriba = document.createElement("div");
    arriba.className = "r-top";
    arriba.innerHTML = `<a class="r-brand" href="${base}index.html" aria-label="Ritmo, ir al inicio"><img src="${base}logo.svg?v=3" alt="">Ritmo</a><div class="r-acciones">${botonTema()}</div>`;
    document.body.prepend(arriba);
    // El botón de sesión lo crea db.js; si llegó antes que esta barra, se acomoda acá.
    const sesion = document.getElementById("rdb");
    if (sesion) arriba.querySelector(".r-acciones").prepend(sesion);

    const nav = document.createElement("nav");
    nav.className = "r-nav";
    nav.setAttribute("aria-label", "Secciones");
    nav.innerHTML = SECCIONES.map(([id, nombre, url]) =>
      `<a href="${base}${url}"${id === seccion ? ' aria-current="page"' : ""}>${svg(ICONOS[id])}${nombre}</a>`
    ).join("");
    document.body.appendChild(nav);

    arriba.addEventListener("click", (e) => {
      if (!e.target.closest("#r-tema")) return;
      const oscuro = !raiz.classList.contains("dark");
      raiz.classList.toggle("dark", oscuro);
      pintarBarra();
      try { localStorage.setItem(CLAVE, oscuro ? "oscuro" : "claro"); } catch (err) {}
      arriba.querySelector("#r-tema").outerHTML = botonTema();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", armar);
  else armar();
})();
