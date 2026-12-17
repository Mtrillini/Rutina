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
  raiz.classList.add("sec-" + seccion);

  const svg = (d) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const ICONOS = {
    inicio: "M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
    rutina: "M3 7l4-4 4 4-4 4ZM13 17l4-4 4 4-4 4ZM9 9l6 6M2 5l3-3m14 20 3-3",
    dieta: "M3 12h18a9 9 0 0 1-18 0ZM7 21h10M12 12Q10 4 3 5q0 6 9 7Zm0 0Q12 3 21 3q0 9-9 9Z",
    finanzas: "M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12q0 2 2 2h15V8M21 12h-5v4h5Z",
    luna: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
    sol: "M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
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
    arriba.innerHTML = `<a class="r-brand" href="${base}index.html" aria-label="Ritmo, ir al inicio"><img src="${base}logo.svg" alt="">ritmo</a>${botonTema()}`;
    document.body.prepend(arriba);

    const nav = document.createElement("nav");
    nav.className = "r-nav";
    nav.setAttribute("aria-label", "Secciones");
    nav.innerHTML = SECCIONES.map(([id, nombre, url]) =>
      `<a class="sec-${id}" href="${base}${url}"${id === seccion ? ' aria-current="page"' : ""}><span>${svg(ICONOS[id])}</span>${nombre}</a>`
    ).join("");
    document.body.appendChild(nav);

    arriba.addEventListener("click", (e) => {
      if (!e.target.closest("#r-tema")) return;
      const oscuro = !raiz.classList.contains("dark");
      raiz.classList.toggle("dark", oscuro);
      try { localStorage.setItem(CLAVE, oscuro ? "oscuro" : "claro"); } catch (err) {}
      arriba.querySelector("#r-tema").outerHTML = botonTema();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", armar);
  else armar();
})();
