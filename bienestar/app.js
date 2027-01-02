// Bienestar: plan de 30 días con tareas, registro diario, guía, evolución y turnos.
// Este repo es público: acá solo va la mecánica. El plan, las tareas, los campos del registro y todo lo personal
// están en Supabase (tabla datos, solapa "bienestar"), y cada usuaria ve solo su fila:
//   plan          lo carga Claude: { duracion, tareas[], campos[], fases[], periodos[], metricas[], guias[], consultas[], alarmas[] }
//   config        horarios y días (se editan en Hoy); porTipo.oficina pisa los horarios esos días
//   dias          { "AAAA-MM-DD": { tipo, entreno, t:{tarea:estado}, pausas:["10:00"], r:{campo:valor}, alarma } }
//   consultas     { id: { estado, fecha } }
//   evaluaciones  [{ dia, texto }], las escribe Claude
// La app guarda de a cambios sueltos sobre lo último de la base: así no pisa lo que escribió otro dispositivo o Claude.
(function () {
  const CLAVE = "bienestar-v1", COLA = "bienestar-cola-v1";
  const B = Bienestar;
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const local = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch (e) { return def; } };
  const anotar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const sirve = (x) => !!(x && x.plan && x.config);

  let d = null, cola = local(COLA, []), vista = "hoy", f = null, guardando = false, aviso = "";
  const hoy = () => B.iso(new Date());

  // ---------- guardar ----------
  function poner(obj, ruta, valor) {
    const r = [...ruta], ult = r.pop();
    let o = obj;
    for (const k of r) o = o[k] = o[k] && typeof o[k] === "object" ? o[k] : {};
    if (valor === null) delete o[ult]; else o[ult] = valor;
  }
  function cambiar(ruta, valor, pintarYa = true) {
    poner(d, ruta, valor);
    cola.push([ruta, valor]);
    anotar(CLAVE, d); anotar(COLA, cola);
    if (pintarYa) pintar();
    subir();
  }
  async function subir() {
    if (guardando || !cola.length || !window.RutinaDB || !RutinaDB.conectada()) return pintarEstado();
    guardando = true;
    let ok = true;
    while (cola.length && ok) {
      const tanda = cola.slice();
      try {
        const base = await RutinaDB.leer("bienestar");
        if (!sirve(base)) throw new Error("sin plan en la base"); // no crea ni pisa una fila que no reconoce
        tanda.forEach(([r, v]) => poner(base, r, v));
        await RutinaDB.guardar("bienestar", base);
        cola = cola.slice(tanda.length);
        anotar(COLA, cola);
      } catch (e) { ok = false; }
    }
    guardando = false;
    pintarEstado();
  }
  async function sincronizar() {
    await RutinaDB.listo;
    if (!RutinaDB.conectada()) {
      if (window.supabase) { try { localStorage.removeItem(CLAVE); } catch (e) {} d = null; } // sin sesión, los datos no quedan a la vista
      return pintar();
    }
    try {
      const base = await RutinaDB.leer("bienestar");
      if (sirve(base)) {
        cola.forEach(([r, v]) => poner(base, r, v)); // lo anotado sin conexión
        d = base; anotar(CLAVE, d);
      } else { d = null; aviso = "Todavía no hay un plan cargado."; }
    } catch (e) { if (!d) aviso = "No pude leer tus datos. Revisá la conexión y recargá."; }
    pintar(); subir();
  }
  function pintarEstado() {
    $("estado").textContent = !d ? "" : cola.length ? "Hay cambios sin subir. Se guardan en este dispositivo y suben cuando haya conexión." : "";
  }

  // ---------- piezas ----------
  const elegir = (k, valor, opciones, nombre) => `<select data-k="${k}" aria-label="${esc(nombre)}">${opciones.map(([v, t]) =>
    `<option value="${esc(v)}"${String(valor ?? "") === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  const ESCALA = [["", "Sin anotar"], ...Array.from({ length: 11 }, (_, i) => [i, i])];

  function campo(c, valor, k) {
    const rot = `<span>${esc(c.nombre)}${c.ayuda ? `<small>${esc(c.ayuda)}</small>` : ""}</span>`;
    if (c.tipo === "escala") return `<label class="campo">${rot}${elegir(k, valor, ESCALA, c.nombre)}</label>`;
    if (c.tipo === "opciones") return `<label class="campo">${rot}${elegir(k, valor, [["", "Sin anotar"], ...c.opciones.map((o) => (Array.isArray(o) ? o : [o, o]))], c.nombre)}</label>`;
    if (c.tipo === "hora") return `<label class="campo">${rot}<input type="time" data-k="${k}" value="${esc(valor)}"></label>`;
    return `<label class="campo ancho">${rot}<textarea rows="2" data-k="${k}">${esc(valor)}</textarea></label>`;
  }
  function cabecera() {
    const n = B.numeroDia(d, f), tope = ultimoDia();
    return `<div class="dia"><button type="button" class="r-round ant" data-ir="-1" aria-label="Día anterior"${f <= d.config.inicio ? " disabled" : ""}>${Ritmo.icono("volver")}</button>
      <div><strong>${f > hoy() ? "Mañana · " : ""}Día ${n} de ${B.largo(d)}</strong><span>${B.fecha(f).toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })}</span></div>
      <button type="button" class="r-round sig" data-ir="1" aria-label="Día siguiente"${f >= tope ? " disabled" : ""}>${Ritmo.icono("volver")}</button></div>`;
  }
  const alarmas = () => `<ul>${d.plan.alarmas.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>`;
  const avisoAlarma = () => (B.dia(d, f).alarma
    ? `<section class="card alarma" role="alert"><h2>Anotaste una señal de alarma</h2><p>Dejá la rutina de hoy y buscá atención médica ahora. No esperes a la revisión semanal.</p>${alarmas()}
       <button type="button" class="btn" data-alarma="no" style="margin-top:12px">Ya lo resolví o fue un error</button></section>` : "");

  // Paso a paso de un ejercicio: se usa igual en Hoy y en Guía.
  const guiaDe = (id) => [...EJERCICIOS, ...d.plan.guias].find((g) => g.id === id);
  const pasos = (g) => `<ol>${g.pasos.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>${g.cuidado ? `<p class="cuidado">${esc(g.cuidado)}</p>` : ""}
      ${g.min ? `<button type="button" class="btn line" data-min="${g.min}" data-de="${g.id}">${textoTimer(g)}</button>` : ""}`;
  // guia de una tarea: un id o una lista de ids
  const comoSeHace = (guia, donde) => [].concat(guia || []).map(guiaDe).filter(Boolean).map((g, i, todas) =>
    `<details class="guia pasos" data-d="${donde}-${g.id}"><summary>${todas.length > 1 ? `Cómo se hace: ${esc(g.nombre).toLowerCase()}` : "Cómo se hace"}</summary>${pasos(g)}</details>`).join("");

  // ---------- Hoy ----------
  function verHoy() {
    const n = B.numeroDia(d, f), tipo = B.tipoDe(d, f), x = B.dia(d, f), a = B.avance(d, f);
    const fase = d.plan.fases.find((q) => n >= q.desde && n <= q.hasta);
    const ps = B.pausas(d, f), hechas = x.pausas || [], falta = f > hoy() ? " disabled" : ""; // lo de mañana se mira, no se marca
    return cabecera() + avisoAlarma() + `
      <section class="card"><div class="seg" role="group" aria-label="Tipo de día">${Object.entries(B.TIPOS).map(([k, t]) =>
        `<button type="button" data-tipo="${k}" aria-pressed="${k === tipo}">${t}</button>`).join("")}</div>
        <label class="entreno"><input type="checkbox" class="chk" data-entreno ${B.entrena(d, f) ? "checked" : ""}>Hoy entreno</label>
        <div class="linea"><span>Tareas hechas</span><span class="num">${a.hechas} de ${a.total}</span></div>
        <div class="bar"><i style="width:${a.total ? (a.hechas / a.total) * 100 : 0}%"></i></div></section>
      ${fase ? `<section class="card fase"><h3>${esc(fase.nombre)}</h3><p>${esc(fase.texto)}</p></section>` : ""}
      ${ps.length ? `<section class="card"><div class="linea"><h2>Pausas activas</h2><span class="num">${hechas.length} de ${ps.length}</span></div>
        <p class="sub">${tipo === "oficina" ? "Versión breve: caminá 2 o 3 minutos cuando puedas, o hacela sentada." : "De 3 a 5 minutos. Tocá la hora cuando la hagas."}</p>
        <div class="horas">${[...new Set([...ps, ...hechas])].sort().map((h) => `<button type="button" data-pausa="${h}" aria-pressed="${hechas.includes(h)}"${falta}>${h}</button>`).join("")}</div>
        ${comoSeHace(["pausa-pie", "pausa-sentada"], "p")}</section>` : ""}
      <section class="card"><h2>Tareas del día</h2>${B.tareas(d, f).map((t) => `
        <div class="tarea${t.estado === "hecho" ? " lista" : ""}">
          <input type="checkbox" class="chk" data-hecho="${t.id}" aria-label="${esc(t.nombre)}, hecho" ${t.estado === "hecho" ? "checked" : ""}${falta}>
          <div><span class="cuando">${esc(t.cuando)}${t.opcional ? " · opcional" : ""}</span><h3>${esc(t.nombre)}</h3>${t.detalle ? `<p>${esc(t.detalle)}</p>` : ""}
          <div class="pie">${falta ? "" : elegir(`t.${t.id}`, t.estado, Object.entries(B.ESTADOS), `Estado de ${t.nombre}`)}
          ${t.registro ? `<button type="button" class="link" data-vista="registro">Ir al registro</button>` : ""}</div>${comoSeHace(t.guia, `t-${t.id}`)}</div></div>`).join("")}</section>
      <details class="card plegable" data-d="horarios"><summary>Mis horarios y recordatorios</summary>${verHorarios()}</details>`;
  }
  const SEMANA = [[1, "Lu"], [2, "Ma"], [3, "Mi"], [4, "Ju"], [5, "Vi"], [6, "Sá"], [0, "Do"]];
  function verHorarios() {
    const c = d.config, ofi = { ...c, ...((c.porTipo || {}).oficina || {}) };
    const bloque = (de, pre) => [["despertar", "Me despierto"], ["trabajo_desde", "Empiezo a trabajar"], ["almuerzo", "Almuerzo"], ["trabajo_hasta", "Termino de trabajar"], ["dormir", "Empiezo la rutina de la noche"]]
      .map(([k, t]) => `<label class="campo"><span>${t}</span><input type="time" required data-k="config.${pre}${k}" value="${de[k]}"></label>`).join("") +
      `<label class="campo"><span>Una pausa cada</span>${elegir(`config.${pre}cada`, de.cada, [[45, "45 minutos"], [60, "60 minutos"], [90, "90 minutos"]], "Una pausa cada")}</label>`;
    const dias = (k, t) => `<div class="campo ancho"><span>${t}</span><div class="semana" role="group" aria-label="${t}">${SEMANA.map(([n, s]) =>
      `<button type="button" data-sem="${k}.${n}" aria-pressed="${c[k].includes(n)}">${s}</button>`).join("")}</div></div>`;
    return `<label class="campo"><span>Primer día del plan</span><input type="date" required data-k="config.inicio" value="${c.inicio}"></label>
      <h3 class="bloque">Los demás días</h3>${bloque(c, "")}
      <h3 class="bloque">Cuando voy a la oficina</h3>${bloque(ofi, "porTipo.oficina.")}
      <h3 class="bloque">Mi semana</h3>
      ${dias("oficina", "Días de oficina")}${dias("home", "Días de home office")}${dias("entreno", "Días de entrenamiento")}
      <button type="button" class="btn line wide" data-ics style="margin-top:12px">Descargar para mi calendario</button>
      <p class="nota">Ritmo no puede mandar notificaciones por su cuenta. Este archivo agrega las pausas y los avisos a tu calendario. En iPhone o Mac se abre y se agrega. Google Calendar lo importa desde la compu. Si después cambiás horarios, borrá los avisos viejos y volvé a agregarlo.</p>`;
  }

  // ---------- Registro ----------
  function verRegistro() {
    const r = B.dia(d, f).r || {};
    const grupos = [...new Set(d.plan.campos.map((c) => c.grupo))];
    return cabecera() + avisoAlarma() + `<p class="nota" style="margin-bottom:12px">En las escalas, 0 es nada y 10 es lo máximo. Lo que no anotes queda vacío, no como cero.</p>` +
      grupos.map((g) => `<section class="card"><h2>${esc(g)}</h2>${d.plan.campos.filter((c) => c.grupo === g).map((c) => {
        if (c.tipo !== "lista") return campo(c, r[c.id], `r.${c.id}`);
        const items = r[c.id] || [];
        return items.map((it, i) => `<div class="item"><div class="linea"><h3>${esc(c.item)} ${i + 1}</h3><button type="button" class="link danger" data-quitar="${c.id}.${i}">Quitar</button></div>
          ${c.campos.map((s) => campo(s, it[s.id], `l.${c.id}.${i}.${s.id}`)).join("")}</div>`).join("") +
          `<button type="button" class="btn line wide" data-sumar="${c.id}">${esc(c.sumar)}</button>`;
      }).join("")}</section>`).join("") +
      (B.dia(d, f).alarma ? "" : `<details class="card plegable alarma" data-d="alarma"><summary>Señales de alarma</summary><p>Si tenés alguna de estas, no sigas con la rutina y buscá atención:</p>${alarmas()}
        <button type="button" class="btn danger" data-alarma="si" style="margin-top:12px">Tengo una de estas señales</button></details>`);
  }

  // ---------- Guía ----------
  function verGuia() {
    return [...EJERCICIOS, ...d.plan.guias].map((g) => `<details class="card plegable guia" id="g-${g.id}" data-d="g-${g.id}"><summary><span><h3>${esc(g.nombre)}</h3>${g.dura ? `<span class="dura">${esc(g.dura)}</span>` : ""}</span></summary>
      ${pasos(g)}</details>`).join("");
  }
  let timer = null; // { id, fin, int }
  function textoTimer(g) {
    if (!timer || timer.id !== g.id) return `Empezar ${g.min} ${g.min === 1 ? "minuto" : "minutos"}${g.que ? ` de ${g.que}` : ""}`;
    const s = Math.max(0, Math.ceil((timer.fin - Date.now()) / 1000));
    return s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} · Cortar` : "Listo";
  }
  function tocarTimer(b) {
    const id = b.dataset.de, g = guiaDe(id);
    const escribir = (de, texto) => document.querySelectorAll(`[data-de="${de}"]`).forEach((o) => { o.textContent = texto; }); // puede estar en más de una tarea
    const corria = timer && timer.id === id;
    if (timer) { const ant = timer; clearInterval(ant.int); timer = null; escribir(ant.id, textoTimer(guiaDe(ant.id))); }
    if (corria) return;
    timer = { id, fin: Date.now() + g.min * 60000 };
    timer.int = setInterval(() => {
      escribir(id, textoTimer(g));
      if (Date.now() >= timer.fin) { clearInterval(timer.int); if (navigator.vibrate) navigator.vibrate([120, 60, 120]); }
    }, 250);
    escribir(id, textoTimer(g));
  }

  // ---------- Evolución ----------
  const num = (v) => (v == null ? "–" : v.toLocaleString("es-AR", { maximumFractionDigits: 1 }));
  function verEvolucion() {
    const ps = B.periodos(d, hoy()).filter((p) => p.dias), base = ps[0];
    if (!base) return `<section class="card"><p>El plan todavía no empezó.</p></section>`;
    const act = ps[ps.length - 1], n = Math.min(B.numeroDia(d, hoy()), B.largo(d)), final = n >= B.largo(d);
    const cabezas = ps.map((p) => `<th scope="col">${esc(p.nombre)}</th>`).join("");
    const fila = (t, fn) => `<tr><th scope="row">${esc(t)}</th>${ps.map((p) => `<td>${fn(p)}</td>`).join("")}</tr>`;
    const cambios = ps.length > 1 ? act.metricas.map((m, i) => ({ m, b: base.metricas[i] })).filter((x) => x.m.v != null && x.b.v != null)
      .map(({ m, b }) => `<li>${esc(m.nombre)}: ${m.v === b.v ? `se mantiene en ${num(m.v)}` : `pasó de ${num(b.v)} a ${num(m.v)}`}${Math.min(m.n, b.n) < 3 ? " (con pocos datos)" : ""}.</li>`).join("") : "";
    const sin = [];
    for (let i = 1; i <= n; i++) { const x = B.fechaDe(d, i); if (x < hoy() && !B.conRegistro(d, x)) sin.push(i); }
    const evs = (d.evaluaciones || []).slice().sort((a, b) => b.dia - a.dia);
    return `
      ${evs.map((e, i) => `<details class="card plegable" data-d="ev-${e.dia}"${i ? "" : " open"}><summary>${e.dia >= B.largo(d) ? "Informe final" : `Evaluación del día ${e.dia}`}</summary><p class="parrafo">${esc(e.texto)}</p></details>`).join("")}
      <section class="card"><h2>${final ? "Informe comparativo de los 30 días" : "Cómo venís"}</h2>
        <p class="sub">${final ? "" : `Vas por el día ${n}. `}Se compara con los días ${base.desde} a ${base.hasta}, antes de sumar cambios.</p>
        ${cambios ? `<ul style="margin:0 0 8px 18px">${cambios}</ul>` : `<p>La comparación empieza el día ${base.hasta + 1}, cuando termina el registro inicial.</p>`}
        <div class="tabla" tabindex="0" role="region" aria-label="Síntomas por período"><table><thead><tr><th scope="col">Síntomas</th>${cabezas}</tr></thead><tbody>
          ${base.metricas.map((m, i) => fila(m.nombre, (p) => num(p.metricas[i].v))).join("")}
          ${fila("Días con registro", (p) => `${p.conRegistro} de ${p.dias}`)}</tbody></table></div>
        <p class="nota">Son valores del medio (medianas) de lo que anotaste, salvo lo que dice “por día”, que es promedio.${sin.length ? ` Sin registro: ${sin.length === 1 ? "día" : "días"} ${sin.join(", ")}.` : ""} Que dos cosas cambien juntas no prueba que una cause la otra, y esto no es un diagnóstico.</p></section>
      <section class="card"><h2>Hábitos</h2><div class="tabla" tabindex="0" role="region" aria-label="Hábitos por período"><table><thead><tr><th scope="col">Hechas</th>${cabezas}</tr></thead><tbody>
          ${fila("Todas las tareas", (p) => `${p.hechas} de ${p.total}`)}${fila("Pausas activas", (p) => `${p.pHechas} de ${p.pTotal}`)}</tbody></table></div>
        <div class="tabla" tabindex="0" role="region" aria-label="Tareas del período actual"><table><thead><tr><th scope="col">${esc(act.nombre)}</th><th scope="col">Hechas</th><th scope="col">Omitidas</th><th scope="col">Sin marcar</th></tr></thead><tbody>
          ${act.porTarea.map((t) => `<tr><th scope="row">${esc(t.nombre)}</th><td>${t.hechas} de ${t.total}</td><td>${t.omitidas}</td><td>${t.sinAnotar}</td></tr>`).join("")}</tbody></table></div>
        <p class="nota">No cuentan lo opcional, lo que no correspondía ni lo suspendido por molestias.</p></section>
      <button type="button" class="btn line wide" data-imprimir>Imprimir o guardar en PDF</button>`;
  }

  // ---------- Turnos ----------
  function verTurnos() {
    const op = [["pendiente", "Pendiente"], ["pedido", "Turno pedido"], ["hecho", "Hecho"], ["nocorresponde", "No corresponde"]];
    return `<section class="card"><h2>Consultas y estudios</h2><p class="sub">No hace falta esperar a que terminen los 30 días para pedirlos.</p>${d.plan.consultas.map((c) => {
      const x = (d.consultas || {})[c.id] || {};
      return `<div class="consulta"><h3>${esc(c.nombre)}</h3><p>${esc(c.texto)}</p><div class="pie">${elegir(`c.${c.id}.estado`, x.estado || "pendiente", op, `Estado de ${c.nombre}`)}
        <input type="date" data-k="c.${c.id}.fecha" value="${esc(x.fecha)}" aria-label="Fecha de ${esc(c.nombre)}"></div></div>`;
    }).join("")}</section>
    <section class="card alarma"><h2>Cuándo no esperar</h2><p>Buscá atención médica enseguida ante:</p>${alarmas()}</section>`;
  }

  // ---------- pantalla ----------
  const VISTAS = { hoy: ["Hoy", verHoy], registro: ["Registro", verRegistro], guia: ["Guía", verGuia], evolucion: ["Evolución", verEvolucion], turnos: ["Turnos", verTurnos] };
  // En Hoy se puede mirar también el día siguiente; en el resto, hasta hoy.
  function ultimoDia() {
    const ult = B.fechaDe(d, B.largo(d)), x = vista === "hoy" ? B.sumar(hoy(), 1) : hoy();
    return x < ult ? x : ult;
  }
  function acomodarDia() {
    const tope = ultimoDia();
    if (!f) f = hoy();
    if (f > tope) f = tope;
    if (f < d.config.inicio) f = d.config.inicio;
  }
  function pintar() {
    pintarEstado();
    $("vistas").hidden = !d;
    if (!d) { $("vista").innerHTML = `<section class="card"><p>${esc(aviso || "Tocá «Entrar» para ver tu plan.")}</p></section>`; return; }
    acomodarDia();
    const act = document.activeElement, k = act && act.dataset && Object.entries(act.dataset)[0];
    const abiertos = {};
    document.querySelectorAll("#vista details[data-d]").forEach((x) => { abiertos[x.dataset.d] = x.open; });
    $("vistas").innerHTML = Object.entries(VISTAS).map(([id, [t]]) => `<button type="button" data-vista="${id}" aria-pressed="${id === vista}">${t}</button>`).join("");
    $("vista").innerHTML = VISTAS[vista][1]();
    document.querySelectorAll("#vista details[data-d]").forEach((x) => { if (x.dataset.d in abiertos) x.open = abiertos[x.dataset.d]; });
    if (k) { const attr = "data-" + k[0].replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()); const q = document.querySelector(`.wrap [${attr}="${CSS.escape(k[1])}"]`); if (q) q.focus({ preventScroll: true }); }
  }
  function ir(v) { vista = v; aviso = ""; pintar(); scrollTo(0, 0); }

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".wrap button");
    if (!b || !d) return;
    const s = b.dataset;
    if (s.vista) return ir(s.vista);
    if (s.ir) { f = B.sumar(f, Number(s.ir)); return pintar(); }
    if (s.tipo) return cambiar(["dias", f, "tipo"], s.tipo);
    if (s.pausa) { const p = B.dia(d, f).pausas || []; return cambiar(["dias", f, "pausas"], p.includes(s.pausa) ? p.filter((h) => h !== s.pausa) : [...p, s.pausa]); }
    if (s.sumar) return cambiar(["dias", f, "r", s.sumar], [...((B.dia(d, f).r || {})[s.sumar] || []), {}]);
    if (s.quitar) { const [id, i] = s.quitar.split("."); return cambiar(["dias", f, "r", id], B.dia(d, f).r[id].filter((_, j) => j !== Number(i))); }
    if (s.alarma) { cambiar(["dias", f, "alarma"], s.alarma === "si" ? true : null); return scrollTo(0, 0); }
    if (s.min) return tocarTimer(b);
    if (s.sem) {
      const [lista, n] = s.sem.split("."), x = Number(n), otra = { oficina: "home", home: "oficina" }[lista], esta = d.config[lista];
      if (!esta.includes(x) && otra && d.config[otra].includes(x)) cambiar(["config", otra], d.config[otra].filter((y) => y !== x), false); // un día es de oficina o de home office
      return cambiar(["config", lista], esta.includes(x) ? esta.filter((y) => y !== x) : [...esta, x].sort());
    }
    if ("ics" in s) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([B.ics(d, hoy())], { type: "text/calendar" }));
      a.download = "ritmo-recordatorios.ics"; a.click();
      return setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    }
    if ("imprimir" in s) print();
  });
  document.addEventListener("change", (e) => {
    const s = e.target.dataset, v = e.target.value;
    if (!d || !s) return;
    if ("entreno" in s) return cambiar(["dias", f, "entreno"], e.target.checked);
    if (s.hecho) return cambiar(["dias", f, "t", s.hecho], e.target.checked ? "hecho" : "pendiente");
    if (!s.k) return;
    const [q, ...r] = s.k.split("."), valor = v === "" ? null : v;
    if (q === "t") return cambiar(["dias", f, "t", r[0]], v);
    if (q === "r") return cambiar(["dias", f, "r", r[0]], valor, e.target.tagName === "SELECT");
    if (q === "l") {
      const items = structuredClone(B.dia(d, f).r[r[0]]);
      if (valor === null) delete items[r[1]][r[2]]; else items[r[1]][r[2]] = v;
      return cambiar(["dias", f, "r", r[0]], items, e.target.tagName === "SELECT");
    }
    if (q === "c") return cambiar(["consultas", r[0], r[1]], valor, false);
    if (q === "config") { if (valor === null) return pintar(); return cambiar(["config", ...r], r[r.length - 1] === "cada" ? Number(v) : v, e.target.type !== "time"); }
  });

  const guardado = local(CLAVE, null);
  if (sirve(guardado)) d = guardado; else aviso = "Cargando…";
  pintar();
  aviso = "";
  sincronizar();
  window.addEventListener("rutinadb:sesion", sincronizar);
  window.addEventListener("online", subir);
  // al volver a la app otro día, pasa sola a la fecha nueva
  let visto = hoy();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    if (visto !== hoy()) { visto = hoy(); f = null; }
    else if (guardando || /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName)) return; // no corta lo que está escribiendo
    sincronizar(); // trae lo que haya cambiado mientras la app estaba abierta de fondo
  });
})();
