// Inicio: resume lo que ya hay en Rutina, Dieta y Finanzas. Solo lee: nunca guarda ni cambia datos.
// Usa lo copiado en este dispositivo y, si hay sesión, lo último de la base (db.js).
(function () {
  const CLAVES = { rutina: "gymtrack_v1", dieta: "dieta-registro-v1", finanzas: "finanzas-datos-v1" };
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dos = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
  const pesos = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const plata = (n) => (Ritmo.oculto() ? "$ ••••••" : pesos.format(Math.round(n || 0)));

  const datos = {};
  for (const [solapa, clave] of Object.entries(CLAVES)) {
    try { datos[solapa] = JSON.parse(localStorage.getItem(clave)); } catch (e) { datos[solapa] = null; }
  }

  // ---------- Rutina ----------
  // Si hay un día empezado, sigue ese. Si no, el que toca según las sesiones de esta semana.
  function entrenamiento() {
    const s = datos.rutina || {};
    const hechas = s.done || {};
    const dias = Object.keys(RUTINA).map((id) => {
      const ej = RUTINA[id].ejercicios;
      let total = 0, listas = 0;
      ej.forEach((x, i) => { for (let k = 0; k < x.s; k++) { total++; if (hechas[`${id}-${i}-${k}`]) listas++; } });
      return { ...RUTINA[id], ejercicios: ej.length, total, listas };
    });
    const lunes = new Date();
    lunes.setDate(lunes.getDate() - ((lunes.getDay() + 6) % 7));
    const sesiones = (s.history || []).filter((f) => f >= iso(lunes)).length;
    return dias.find((d) => d.listas) || dias[sesiones % dias.length];
  }

  // ---------- Dieta ----------
  function comidas() {
    const w = SEMANAS[0]; // la más nueva, igual que al abrir Dieta
    const personas = w.personas || [0, 1];
    const guardada = (datos.dieta || {}).persona;
    const p = personas.includes(guardada) ? guardada : personas[0];
    const id = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"][new Date().getDay()];
    const reg = ((datos.dieta || {}).semanas || {})[w.id] || {};
    const marcas = (((reg[p] || {})[id] || {}).m) || [];
    const anotadas = TOMAS.filter((_, i) => (marcas[i] || {}).s).length;
    const sig = TOMAS.findIndex((_, i) => !(marcas[i] || {}).s);
    const lista = reg.super || {};
    const productos = [
      ...(w.compras || []).flatMap((g) => g.items.map(([x]) => x)),
      ...Object.keys(lista).filter((k) => lista[k].n && !lista[k].x),
    ];
    return { anotadas, sig, productos: productos.length, comprados: productos.filter((k) => (lista[k] || {}).ok).length };
  }

  // ---------- pantalla ----------
  const modulo = (mod, nombre, cuerpo) => `<section class="modulo m-${mod}">${Ritmo.icono(mod)}
      <div class="txt"><h2><a href="${mod}/index.html">${nombre}</a></h2>${cuerpo}</div>
      <img src="img/${mod}.webp" alt=""><span class="flecha"></span></section>`;

  function pintar() {
    const ahora = new Date();
    const hora = ahora.getHours();
    $("saludo").textContent = (hora >= 6 && hora < 13 ? "Buen día" : hora >= 13 && hora < 20 ? "Buenas tardes" : "Buenas noches") + ", Martu";
    $("fecha").textContent = ahora.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
    const e = entrenamiento();
    const c = comidas();
    const f = datos.finanzas;
    const r = f && Array.isArray(f.sueldo) ? Finanzas.resumenMes(f, iso(ahora).slice(0, 7)) : null;
    // La sesión se guarda con la fecha UTC (rutina/index.html): de noche puede figurar como mañana.
    const entreno = ((datos.rutina || {}).history || []).some((x) => x === iso(ahora) || x === ahora.toISOString().slice(0, 10));

    $("modulos").innerHTML =
      modulo("rutina", "Rutina", `<p>${esc(e.nombre)}</p><p class="det">${e.listas ? `${e.listas} de ${e.total} series` : `${e.ejercicios} ejercicios`}</p>`) +
      modulo("dieta", "Dieta", `<p>${c.sig < 0 ? "Comidas del día completas" : "Sigue: " + esc(TOMAS[c.sig]).toLowerCase()}</p><p class="det">${c.anotadas} de ${TOMAS.length} comidas</p>`) +
      modulo("finanzas", "Finanzas", r
        ? `<p>Te queda para gastar</p><p class="saldo num${r.queda < 0 ? " neg" : ""}">${plata(r.queda)}${Ritmo.botonImportes()}</p>`
        : `<p>Tocá «Entrar» para ver tu saldo</p>`);

    const productos = c.productos;
    const filas = [
      ["rutina", "Entrenar", entreno && !e.listas, e.listas ? `${e.listas}/${e.total} series` : "", "rutina/index.html"],
      ["dieta", "Anotar las comidas", c.anotadas === TOMAS.length, `${c.anotadas}/${TOMAS.length}`, "dieta/index.html"],
      ...(productos ? [["dieta", "Lista del súper", c.comprados === productos, `${c.comprados}/${productos}`, "dieta/index.html#super"]] : []),
    ];
    $("pendientes").innerHTML = `<h2>Hoy en tu ritmo</h2><ul>${filas.map(([mod, texto, ok, cuenta, url]) =>
      `<li class="m-${mod}${ok ? " ok" : ""}"><a href="${url}"><i role="img" aria-label="${ok ? "Hecho" : "Pendiente"}"></i><span class="q">${texto}</span><span class="c">${cuenta}</span></a></li>`).join("")}</ul>`;
  }

  async function leerBase() {
    await RutinaDB.listo;
    if (!RutinaDB.conectada()) return;
    await Promise.all(Object.keys(CLAVES).map(async (solapa) => {
      try { datos[solapa] = (await RutinaDB.leer(solapa)) || datos[solapa]; } catch (e) { /* sin conexión: queda lo del dispositivo */ }
    }));
    pintar();
  }

  pintar();
  leerBase();
  window.addEventListener("rutinadb:sesion", leerBase);
  window.addEventListener("ritmo:importes", pintar);
  window.addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); }); // al volver con "atrás", datos al día
})();
