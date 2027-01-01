// Inicio: resume lo que ya hay en Rutina, Dieta, Finanzas y Bienestar. Solo lee: nunca guarda ni cambia datos.
// Usa lo copiado en este dispositivo y, si hay sesión, lo último de la base (db.js).
(function () {
  const CLAVES = { rutina: "gymtrack_v1", dieta: "dieta-registro-v1", finanzas: "finanzas-datos-v1", bienestar: "bienestar-v1" };
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dos = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
  const pesos = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const plata = (n) => (Ritmo.oculto() ? "$ ***" : pesos.format(Math.round(n || 0)));

  const datos = {};
  for (const [solapa, clave] of Object.entries(CLAVES)) {
    try { datos[solapa] = JSON.parse(localStorage.getItem(clave)); } catch (e) { datos[solapa] = null; }
  }

  // ---------- Rutina ----------
  // El día lo elige rutina/plan.js, igual que al abrir Rutina.
  function entrenamiento() {
    const s = datos.rutina || {};
    const hechas = s.done || {};
    const id = diaQueToca(s);
    const { nombre, titulo, ejercicios } = RUTINA[id];
    let total = 0, listas = 0;
    ejercicios.forEach((x, i) => { for (let k = 0; k < x.s; k++) { total++; if (hechas[`${id}-${i}-${k}`]) listas++; } });
    return { nombre, dia: titulo.split(" · ")[0], ejercicios: ejercicios.length, total, listas };
  }

  // ---------- Dieta ----------
  function comidas() {
    const w = semanaVigente(); // igual que al abrir Dieta
    const personas = w.personas || [0, 1];
    const guardada = (datos.dieta || {}).persona;
    const p = personas.includes(guardada) ? guardada : personas[0];
    const id = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"][new Date().getDay()];
    const reg = ((datos.dieta || {}).semanas || {})[w.id] || {};
    const marcas = (((reg[p] || {})[id] || {}).m) || [];
    const anotadas = TOMAS.filter((_, i) => (marcas[i] || {}).s).length;
    const sig = TOMAS.findIndex((_, i) => !(marcas[i] || {}).s);
    return { anotadas, sig };
  }

  // ---------- Bienestar ----------
  function bienestar() {
    const b = datos.bienestar, hoy = iso(new Date());
    if (!b || !b.plan || !b.config) return `<p>Tocá «Entrar» para ver tu plan</p>`;
    const n = Bienestar.numeroDia(b, hoy), largo = Bienestar.largo(b);
    if (n < 1) return `<p>Empieza el ${Bienestar.fecha(b.config.inicio).toLocaleDateString("es-AR", { day: "numeric", month: "long" })}</p>`;
    if (n > largo) return `<p>Plan terminado</p><p class="det">Mirá tu informe</p>`;
    const a = Bienestar.avance(b, hoy);
    return `<p>Día ${n} de ${largo}</p><p class="det">${a.hechas} de ${a.total} tareas</p>`;
  }

  // ---------- pantalla ----------
  const modulo = (mod, nombre, cuerpo) => `<section class="modulo m-${mod}">
      <div class="txt"><h2>${Ritmo.icono(mod)}<a href="${mod}/index.html">${nombre}</a></h2>${cuerpo}</div>
      <img src="img/${mod}.webp?v=2" alt=""><span class="flecha"></span></section>`;

  function pintar() {
    const ahora = new Date();
    const hora = ahora.getHours();
    $("saludo").textContent = (hora >= 6 && hora < 13 ? "Buen día" : hora >= 13 && hora < 20 ? "Buenas tardes" : "Buenas noches") + ", Martu";
    $("fecha").textContent = ahora.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
    const e = entrenamiento();
    const c = comidas();
    const f = datos.finanzas;
    const r = f && Array.isArray(f.sueldo) ? Finanzas.resumenMes(f, iso(ahora).slice(0, 7)) : null;

    $("modulos").innerHTML =
      modulo("rutina", "Rutina", `<p>${esc(e.nombre)}</p><p class="det">${e.listas ? `${e.listas} de ${e.total} series` : `${e.dia} · ${e.ejercicios} ejercicios`}</p>`) +
      modulo("dieta", "Dieta", `<p>${c.sig < 0 ? "Comidas del día completas" : "Sigue: " + esc(TOMAS[c.sig]).toLowerCase()}</p><p class="det">${c.anotadas} de ${TOMAS.length} comidas</p>`) +
      modulo("finanzas", "Finanzas", r
        ? `<p>Te queda para gastar</p><p class="saldo num${r.queda < 0 ? " neg" : ""}">${plata(r.queda)}${Ritmo.botonImportes()}</p>`
        : `<p>Tocá «Entrar» para ver tu saldo</p>`) +
      modulo("bienestar", "Bienestar", bienestar());
  }

  async function leerBase() {
    await RutinaDB.listo;
    if (!RutinaDB.conectada()) {
      if (window.supabase && datos.bienestar) { datos.bienestar = null; try { localStorage.removeItem(CLAVES.bienestar); } catch (e) {} pintar(); } // sin sesión no queda a la vista
      return;
    }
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
