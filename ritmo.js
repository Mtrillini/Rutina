// Ritmo: arma la barra de arriba (logo, nombre, sesión y modo oscuro) y la navegación inferior.
// Uso: <script src="../ritmo.js" data-base="../" data-seccion="rutina"></script> dentro de <head>.
// No toca datos de los módulos: solo guarda en este dispositivo el modo oscuro y, mientras la pestaña está abierta, si se muestran los importes.
(function () {
  const yo = document.currentScript;
  const base = (yo && yo.dataset.base) || "";
  const seccion = (yo && yo.dataset.seccion) || "inicio";
  const CLAVE = "ritmo-tema";
  const CLAVE_IMPORTES = "ritmo-mostrar-importes";
  const raiz = document.documentElement;
  const recordar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const recordado = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  // Aplica el modo antes de pintar, para que no parpadee.
  const tema = recordado(CLAVE) || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro");
  raiz.classList.toggle("dark", tema === "oscuro");
  raiz.classList.add("m-" + seccion); // color del módulo, ver ritmo.css

  // La barra del navegador del celular acompaña el fondo de la app.
  function pintarBarra() {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = raiz.classList.contains("dark") ? "#191B1E" : "#F8F5F0";
  }
  pintarBarra();

  // Trazos de Lucide (https://lucide.dev, licencia ISC).
  const ICONOS = {
    inicio: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    rutina: '<g transform="rotate(-45 12 12)"><path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/></g>',
    dieta: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    finanzas: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    bienestar: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    luna: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    ver: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    ocultar: '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    carrito: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    receta: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    volver: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    resumen: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    reiniciar: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    pausa: '<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',
    seguir: '<polygon points="6 3 20 12 6 21 6 3"/>',
    saltar: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" x2="19" y1="5" y2="19"/>',
    casa: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    internet: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
    luz: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    gas: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    agua: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    celular: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    auto: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    estudio: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    salud: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
    tele: '<rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>',
    recibo: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
  };
  const icono = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[n]}</svg>`;

  // Logo: tres arcos y la palabra "ritmo", en el color del texto.
  const LOGO = '<svg class="r-logo" viewBox="0 0 1910 407" aria-hidden="true"><path d="M38 353V254a92 92 0 0 1 184 0v99m0-99a92 92 0 0 1 184 0v99m0-99a92 92 0 0 1 184 0v99" fill="none" stroke="currentColor" stroke-width="78"/><path transform="translate(688)" fill="currentColor" fill-rule="evenodd" d="M 231.2 12.5 C 196.6 20.0, 182.1 63.7, 205.5 89.8 C 231.8 119.1, 282.3 104.7, 289.1 66.0 C 295.0 32.6, 265.2 5.1, 231.2 12.5 M 328.6 59.6 C 328.3 60.0, 328 74.3, 328 91.5 C 328 108.7, 327.7 123.5, 327.3 124.4 C 326.8 125.7, 324.6 126, 313.0 126 C 299.5 126, 299.2 126.0, 298.6 128.2 C 297.8 131.2, 297.8 172.6, 298.6 187.8 L 299.3 200 312.5 200 L 325.8 200 326.2 265.7 L 326.5 331.5 329.1 341.1 C 337.1 370.4, 357.2 387.7, 390.0 393.5 C 411.2 397.2, 443.8 392.9, 462.2 383.9 L 469 380.6 469 347.3 C 469 329.0, 468.8 314, 468.5 314 C 468.3 314, 464.6 314.6, 460.3 315.5 C 451.3 317.2, 434.2 317.4, 428.8 315.9 C 426.8 315.4, 422.9 312.9, 420.2 310.5 C 411.9 303.0, 412 303.4, 412 247.8 L 412 200 440 200 L 468 200 468 163 L 468 126 440.6 126 L 413.2 126 412.6 123.7 C 412.2 122.5, 412.0 107.4, 412.0 90.2 L 412 59 370.6 59 C 347.9 59, 329.0 59.3, 328.6 59.6 M 1046.5 120.4 C 980.4 130.2, 931.8 176.8, 922.4 239.2 C 909.6 324.4, 969.8 394.9, 1057.7 397.7 C 1164.2 401.0, 1236.4 304.9, 1200.4 208 C 1178.2 148.4, 1111.8 110.6, 1046.5 120.4 M 628 121.4 C 605.0 126.6, 582.8 140.8, 570.2 158.5 L 568.1 161.5 568.0 146 C 568.0 137.4, 567.7 129.4, 567.3 128.2 L 566.7 126 527.8 126 L 489 126 488.8 255.5 C 488.7 326.7, 488.6 385.5, 488.6 386.2 C 488.5 387.2, 497.4 387.5, 529.6 387.7 L 570.7 388.0 570.8 316.9 C 570.9 238.7, 570.9 238.4, 577.1 226.8 C 591.4 200.1, 628.6 198.9, 641.8 224.6 C 647.6 236.0, 647.5 233.9, 647.3 314.7 L 647.1 389 690.5 389 L 733.8 389 734.1 317.2 L 734.5 245.5 736.8 239 C 744.7 216.8, 758.4 206.5, 780 206.5 C 796.6 206.5, 806.2 212.4, 812.8 226.7 C 817.7 237.3, 817.9 241.8, 817.9 318.2 L 818 389 862.5 389 L 907 389 906.9 299.7 C 906.9 194.5, 907.1 196.7, 895.8 172.1 C 874.8 126.2, 818.5 107.3, 770.4 129.9 C 755.1 137.1, 743.6 146.3, 730.3 162.4 L 726.2 167.4 722.6 161.7 C 705.8 135.4, 680.4 121.5, 647.5 120.4 C 638.3 120.1, 632.5 120.4, 628 121.4 M 143.4 123.3 C 124.1 127.0, 105.1 140.8, 96.9 157.0 C 92.4 166.0, 92 165.0, 92 144.5 L 92 126 50.5 126 L 9 126 9 257 L 9 388 50.4 388 L 91.8 388 92.2 318.2 C 92.6 238.9, 92.4 241.4, 101.3 229.2 C 114.9 210.8, 132.9 205.6, 169.2 209.6 L 175 210.2 175 167.1 C 175 134.4, 174.7 123.9, 173.7 123.3 C 171.5 122.0, 150.7 122.0, 143.4 123.3 M 196.9 126.2 C 196.8 126.3, 196.6 185.3, 196.3 257.2 L 195.8 388 237.9 388 L 280 388 280 257 L 280 126 238.5 126 C 215.6 126, 196.9 126.1, 196.9 126.2 M 1049.0 200.5 C 999.4 214.3, 991.8 288.1, 1037.3 313.4 C 1079.7 336.9, 1128.2 295.5, 1117.6 245 C 1110.8 212.7, 1079.0 192.1, 1049.0 200.5"/></svg>';

  // ---------- ocultar importes ----------
  // Quien muestra plata pregunta Ritmo.oculto() y vuelve a pintar con el evento "ritmo:importes".
  // Siempre arranca tapado. Si los mostrás, sigue así hasta cerrar la pestaña.
  let oculto = true;
  try { oculto = sessionStorage.getItem(CLAVE_IMPORTES) !== "si"; } catch (e) {}
  const botonImportes = () =>
    `<button type="button" class="r-round" data-importes aria-pressed="${oculto}" aria-label="${oculto ? "Mostrar importes" : "Ocultar importes"}">${icono(oculto ? "ocultar" : "ver")}</button>`;
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-importes]")) return;
    oculto = !oculto;
    try { sessionStorage.setItem(CLAVE_IMPORTES, oculto ? "no" : "si"); } catch (e) {}
    window.dispatchEvent(new Event("ritmo:importes"));
    const b = document.querySelector("[data-importes]"); // se volvió a pintar: conserva el foco
    if (b) b.focus({ preventScroll: true });
  });

  window.Ritmo = { icono, botonImportes, oculto: () => oculto };

  const SECCIONES = [
    ["inicio", "Inicio", "index.html"],
    ["rutina", "Rutina", "rutina/index.html"],
    ["dieta", "Dieta", "dieta/index.html"],
    ["finanzas", "Finanzas", "finanzas/index.html"],
    ["bienestar", "Bienestar", "bienestar/index.html"],
  ];

  function botonTema() {
    const oscuro = raiz.classList.contains("dark");
    return `<button type="button" class="r-round" id="r-tema" aria-label="${oscuro ? "Pasar a modo claro" : "Pasar a modo oscuro"}">${icono(oscuro ? "sol" : "luna")}</button>`;
  }

  function armar() {
    const arriba = document.createElement("div");
    arriba.className = "r-top";
    arriba.innerHTML = `<a class="r-brand" href="${base}index.html" aria-label="Ritmo, ir al inicio">${LOGO}</a><div class="r-acciones">${botonTema()}</div>`;
    document.body.prepend(arriba);
    // El botón de sesión lo crea db.js; si llegó antes que esta barra, se acomoda acá.
    const sesion = document.getElementById("rdb");
    if (sesion) arriba.querySelector(".r-acciones").prepend(sesion);

    const nav = document.createElement("nav");
    nav.className = "r-nav";
    nav.setAttribute("aria-label", "Secciones");
    nav.innerHTML = SECCIONES.map(([id, nombre, url]) =>
      `<a href="${base}${url}"${id === seccion ? ' aria-current="page"' : ""}><span>${icono(id)}</span>${nombre}</a>`
    ).join("");
    document.body.appendChild(nav);

    arriba.addEventListener("click", (e) => {
      if (!e.target.closest("#r-tema")) return;
      const oscuro = !raiz.classList.contains("dark");
      raiz.classList.toggle("dark", oscuro);
      pintarBarra();
      recordar(CLAVE, oscuro ? "oscuro" : "claro");
      arriba.querySelector("#r-tema").outerHTML = botonTema();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", armar);
  else armar();
})();
