// Registro de comidas: tildar, anotar cambios y ver el resumen semanal.
(function () {
  const KEY = "dieta-registro-v1";
  const PERSONAS = ["Ella", "Él"];
  const ESTADOS = {
    hecha: { label: "La hice", tag: "Hecha" },
    cambiada: { label: "Otra cosa", tag: "Cambiada" },
    salteada: { label: "No la hice", tag: "No la hice" },
  };

  const ICONOS = { receta: Ritmo.icono("receta"), carrito: Ritmo.icono("carrito"), pesa: Ritmo.icono("rutina"), resumen: Ritmo.icono("resumen") };

  // Fotos orientativas por tipo de comida: la primera que coincide. Sin coincidencia, va sin foto.
  // Para sumar una, guardarla en img/ y agregar su línea acá.
  const FOTOS = [
    ["frutillas", /licuado de (\d+ )?frutillas(?!,)/i],
    ["lomo", /\blomo\b/i],
    ["pollo", /\bpollo/i],
    ["pescado", /at[uú]n|caballa/i],
    ["desayuno", /(infusi[oó]n|caf[eé]).*revuelto/i],
  ];
  // Sin foto: "carne, pollo o pescado" (a elección, en las fiestas), pizzas y pan de pollo, que no se parecen a ninguna.
  const fotoDe = (texto) => (/carne, pollo o pescado|pizza|fugazzetta|fugazetta|pan de pollo/i.test(texto) ? "" : (FOTOS.find(([, r]) => r.test(texto)) || [])[0]);

  // Cada semana puede traer su propia merienda de entreno; si no, se usa ENTRENO (Semana 3).
  function entrenoMerienda(p, diaId) {
    const e = semana().entreno;
    if (e) return (e.merienda[p] || {})[diaId] || null;
    return ENTRENO.dias[p].includes(diaId) ? ENTRENO.merienda[p] : null;
  }
  const tomaEntreno = () => (semana().entreno || ENTRENO).toma;
  const entrena = (p, diaId) => entrenoMerienda(p, diaId) !== null;
  function textoComida(p, d, i, m) {
    if (entrena(p, d.id) && i === tomaEntreno() && m.v !== "normal") return entrenoMerienda(p, d.id);
    const par = d.comidas[i];
    return par[p] ?? par[0];
  }
  // Quién hace esta semana: por defecto los dos.
  const personasSemana = () => semana().personas || [0, 1];
  const persona = () => (personasSemana().includes(store.persona) ? store.persona : personasSemana()[0]);

  function recetaHTML(diaId, i) {
    const r = (semana().recetas || RECETAS)[`${diaId}-${i}`];
    if (!r) return "";
    return `
      <details class="receta">
        <summary>${ICONOS.receta}Receta: ${esc(r.titulo)}</summary>
        <h4>Ingredientes</h4>
        <ul>${r.ingredientes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <h4>Preparación</h4>
        <ol>${r.pasos.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
        ${r.nota ? `<p class="receta-nota">${esc(r.nota)}</p>` : ""}
      </details>`;
  }

  // ---------- estado guardado ----------
  // store = { persona, semana, semanas: { [semanaId]: { [persona]: { [diaId]: { m: [{s, n}], obj } } } } }
  // Lista del súper: semanas[semanaId].super = { [productoId]: { ok, t, n?, x? } }
  //   ok = tildado, t = cuándo se tocó, n = nombre (solo lo agregado a mano), x = quitado.
  let store = load();
  let tab = null; // id del día, "super" o "resumen"

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.semanas) return s;
    } catch (e) { /* almacenamiento no disponible */ }
    return { persona: 0, semana: SEMANAS[0].id, semanas: {} };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); }
    catch (e) { toast("No se pudo guardar en este navegador"); }
    subirLuego();
  }

  // ---------- base de datos (../db.js) ----------
  // Guarda al instante en el dispositivo y sube a la base unos segundos después.
  // Al abrir, lo de la base reemplaza lo del dispositivo. Si la base está vacía, sube lo del dispositivo.
  let sincronizada = false;
  let tSubir = null;
  function subirLuego() {
    if (!sincronizada || !window.RutinaDB || !RutinaDB.conectada()) return;
    clearTimeout(tSubir);
    tSubir = setTimeout(() => RutinaDB.guardar("dieta", store).catch(() => toast("No pude guardar en la base")), 1500);
  }
  async function sincronizar() {
    if (!window.RutinaDB) return;
    await RutinaDB.listo;
    if (!RutinaDB.conectada()) return;
    try {
      const remoto = await RutinaDB.leer("dieta");
      if (remoto && remoto.semanas) {
        const faltaSubir = sumarSuper(remoto, store);
        remoto.semana = store.semana; // la base guarda la última elegida: no cambia la que está a la vista
        store = remoto;
        localStorage.setItem(KEY, JSON.stringify(store));
        render();
        if (faltaSubir) {
          sincronizada = true;
          subirLuego();
        }
      } else if (!remoto) {
        await RutinaDB.guardar("dieta", store);
      } else {
        // Hay una fila pero no tiene la forma esperada: no la piso con lo del dispositivo.
        toast("No pude leer la dieta guardada en la base");
        return;
      }
      sincronizada = true;
    } catch (e) { /* sin conexión: sigue con lo del dispositivo */ }
  }
  // En el súper suele no haber señal: lo tildado sin conexión no se pierde al volver a abrir.
  // Suma a lo de la base solo los productos tocados más tarde en este dispositivo; el resto no se toca.
  function sumarSuper(remoto, local) {
    let cambio = false;
    Object.entries(local.semanas).forEach(([id, w]) => {
      Object.entries(w.super || {}).forEach(([k, it]) => {
        const base = ((remoto.semanas[id] || {}).super || {})[k];
        if (base && base.t >= it.t) return;
        ((remoto.semanas[id] ||= {}).super ||= {})[k] = it;
        cambio = true;
      });
    });
    return cambio;
  }
  window.addEventListener("rutinadb:sesion", (e) => {
    if (e.detail.conectada) sincronizar();
    else sincronizada = false;
  });

  const semana = () => SEMANAS.find((w) => w.id === store.semana) || SEMANAS[0];

  function diaReg(p, diaId) {
    const w = (store.semanas[semana().id] ||= {});
    const per = (w[p] ||= {});
    return (per[diaId] ||= { m: TOMAS.map(() => ({ s: "", n: "" })), obj: false });
  }

  // ---------- helpers ----------
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.h);
    toast.h = setTimeout(() => t.classList.remove("show"), 1800);
  }

  function hoyId() {
    const map = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"];
    return map[new Date().getDay()];
  }

  const diaInicial = () => (semana().dias.some((d) => d.id === hoyId()) ? hoyId() : semana().dias[0].id);

  function stats(p) {
    const c = { hecha: 0, cambiada: 0, salteada: 0, pendiente: 0, obj: 0, completos: [] };
    semana().dias.forEach((d) => {
      const r = diaReg(p, d.id);
      let registradas = 0;
      r.m.forEach((m) => {
        if (m.s) { c[m.s]++; registradas++; } else c.pendiente++;
      });
      if (r.obj) c.obj++;
      c.completos.push(registradas === TOMAS.length);
    });
    c.total = semana().dias.length * TOMAS.length;
    c.pct = Math.round((c.hecha / c.total) * 100);
    return c;
  }

  // ---------- render ----------
  function renderHeader() {
    const sel = $("#semana");
    sel.innerHTML = SEMANAS.map((w) => `<option value="${w.id}">${esc(w.nombre)}</option>`).join("");
    sel.value = semana().id;

    const solo = personasSemana().length === 1;
    $(".people").hidden = solo;
    document.querySelectorAll(".person").forEach((b) => {
      const on = Number(b.dataset.p) === persona();
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on);
    });

    const enDias = tab !== "super" && tab !== "resumen";
    $("#titulo").textContent = tab === "super" ? "Lista del súper" : tab === "resumen" ? "Resumen" : "Dieta";
    $("#volver").hidden = enDias;
    $("#tabs").hidden = !enDias;
    renderAyudas();
  }

  // Básicos y reemplazos: cada semana puede traer los suyos; si no, van los low FODMAP de data.js.
  function renderAyudas() {
    const b = semana().basicos || { titulo: "Básicos: caldo, aceite de ajo y barbacoa", lista: BASICOS };
    const r = semana().reemplazos || { titulo: "Reemplazos low FODMAP", lista: REEMPLAZOS };
    $("#basicos-titulo").textContent = b.titulo;
    $("#basicos").innerHTML = b.lista
      .map((x) => `<div class="basico"><h4>${esc(x.titulo)}</h4><p>${esc(x.texto)}</p></div>`)
      .join("");
    $("#swaps-titulo").textContent = r.titulo;
    $("#swaps").innerHTML = r.lista
      .map(([antes, ahora]) => `<li>${esc(antes)}<span>${esc(ahora)}</span></li>`)
      .join("");
  }

  function renderTabs() {
    const hoy = hoyId();
    const c = stats(persona());
    $("#tabs").innerHTML = semana().dias.map((d, i) =>
      `<button class="tab ${tab === d.id ? "active" : ""} ${d.id === hoy ? "today" : ""} ${c.completos[i] ? "full" : ""}" data-t="${d.id}"
        aria-pressed="${tab === d.id}" aria-label="${esc(d.nombre)}${c.completos[i] ? ", completo" : ""}">${d.corto}</button>`).join("");
  }

  function renderDia(d) {
    const p = persona();
    const r = diaReg(p, d.id);
    const c = stats(p);
    const anotadas = r.m.filter((m) => m.s).length;
    let html = `
      <div class="day-head">
        <h2>${d.nombre}</h2><span class="num">${anotadas} de ${TOMAS.length} comidas</span>
      </div>
      <div class="bar"><i style="width:${pct(anotadas, TOMAS.length)}%"></i></div>
      ${d.especial ? `<p class="especial">${esc(d.especial)}</p>` : ""}
      <label class="goal">
        <input type="checkbox" class="chk" id="obj" ${r.obj ? "checked" : ""}>
        <span><span class="k">Objetivo del día</span>${esc(d.objetivo)}</span>
      </label>
${entrena(p, d.id) ? `
      <div class="goal extra">
        ${ICONOS.pesa}
        <span><span class="k">Hoy ${p ? "entrena él" : "entrenás"}</span>La merienda es la versión de entreno. Si no ${p ? "fue" : "fuiste"}, elegí la normal.</span>
      </div>` : ""}`;

    d.comidas.forEach((par, i) => {
      const m = r.m[i];
      const placeholder =
        m.s === "cambiada" ? "¿Qué comiste en su lugar?" :
        m.s === "salteada" ? "¿Por qué? (opcional)" : "Nota (opcional)";
      const texto = textoComida(p, d, i, m);
      const foto = fotoDe(texto);
      html += `
        <section class="card meal ${m.s}" data-i="${i}">
          <div class="meal-top">
            ${foto ? `<img src="../img/${foto}.webp?v=2" alt="" width="88" height="88" loading="lazy">` : ""}
            <div>
              <h3>${TOMAS[i]}${m.s ? `<span class="state">${ESTADOS[m.s].tag}</span>` : ""}</h3>
              <p class="meal-plan">${esc(texto)}</p>
            </div>
          </div>
          ${entrena(p, d.id) && i === tomaEntreno() ? `
          <div class="seg variant">
            <button class="var ${m.v !== "normal" ? "on" : ""}" data-v="entreno" aria-pressed="${m.v !== "normal"}">${ICONOS.pesa}Fui a entrenar</button>
            <button class="var ${m.v === "normal" ? "on" : ""}" data-v="normal" aria-pressed="${m.v === "normal"}">No fui</button>
          </div>` : ""}
          <div class="seg actions">
            ${Object.keys(ESTADOS)
              .map((s) => `<button class="act ${m.s === s ? "on" : ""}" data-s="${s}" aria-pressed="${m.s === s}">${ESTADOS[s].label}</button>`)
              .join("")}
          </div>
          ${m.s && m.s !== "hecha" || m.n
            ? `<textarea class="note" rows="2" aria-label="Nota de ${TOMAS[i]}" placeholder="${placeholder}">${esc(m.n)}</textarea>`
            : ""}
          ${recetaHTML(d.id, i)}
        </section>`;
    });
    html += `
      <div class="ir">
        <button class="btn line wide tab super" data-t="super">${ICONOS.carrito}Lista del súper</button>
        <button class="btn line wide tab summary" data-t="resumen">${ICONOS.resumen}Resumen de la semana</button>
      </div>
      <p class="cumplido">Plan cumplido esta semana: <b class="num">${c.pct}%</b>, con ${c.total - c.pendiente} de ${c.total} comidas anotadas.</p>`;
    return html;
  }

  // ---------- lista del súper ----------
  const superReg = () => (store.semanas[semana().id] || {}).super || {};
  function superGuardar(id, cambios) {
    const lista = ((store.semanas[semana().id] ||= {}).super ||= {});
    lista[id] = { ...lista[id], ...cambios, t: Date.now() };
  }
  const superPropios = () => Object.entries(superReg()).filter(([, it]) => it.n && !it.x);
  const superIds = () => [
    ...(semana().compras || []).flatMap((g) => g.items.map(([id]) => id)),
    ...superPropios().map(([id]) => id),
  ];

  function productoHTML(id, nombre, cant, nota, propio) {
    const ok = !!(superReg()[id] || {}).ok;
    return `
      <li class="prod ${ok ? "ok" : ""}">
        <label>
          <input type="checkbox" class="chk prod-chk" data-id="${esc(id)}" ${ok ? "checked" : ""}>
          <span class="prod-txt"><span class="prod-n">${esc(nombre)}</span>${nota ? `<small>${esc(nota)}</small>` : ""}</span>
          ${cant ? `<span class="prod-c">${esc(cant)}</span>` : ""}
        </label>
        ${propio ? `<button class="prod-x" data-id="${esc(id)}" aria-label="Quitar ${esc(nombre)}">×</button>` : ""}
      </li>`;
  }

  function renderSuper() {
    const grupos = semana().compras || [];
    const propios = superPropios();
    return `
      <p class="super-cnt num" id="super-cnt" aria-live="polite"></p>
      <div class="bar super-bar"><i id="super-bar"></i></div>
      <p class="super-ayuda">${grupos.length
        ? "Tildá lo que ya tenés en casa y lo que vas poniendo en el carrito."
        : "Esta semana no tiene lista cargada, pero podés anotar tus productos."}</p>
      ${semana().comprasNota ? `<p class="super-ayuda">${esc(semana().comprasNota)}</p>` : ""}
      ${grupos.map((g) => `
        <section class="card super-grupo">
          <h3>${esc(g.titulo)}<span class="num" data-grupo></span></h3>
          <ul>${g.items.map(([id, n, c, nota]) => productoHTML(id, n, c, nota)).join("")}</ul>
        </section>`).join("")}
      <section class="card super-grupo">
        <h3>Lo que agregás vos</h3>
        <ul>${propios.map(([id, it]) => productoHTML(id, it.n, "", "", true)).join("")}</ul>
        <form class="super-form" id="super-form">
          <input type="text" id="super-nuevo" maxlength="80" placeholder="Agregar un producto" aria-label="Agregar un producto" autocomplete="off">
          <button type="submit">Agregar</button>
        </form>
      </section>
      <button class="link" id="super-limpiar">Destildar todo</button>`;
  }
  function pintarSuperCuenta() {
    const ids = superIds();
    const reg = superReg();
    const ok = ids.filter((id) => (reg[id] || {}).ok).length;
    $("#super-cnt").textContent = ids.length && ok === ids.length ? `Lista completa: ${ok} productos` : `${ok} de ${ids.length} productos, ${ids.length - ok === 1 ? "falta 1" : "faltan " + (ids.length - ok)}`;
    document.querySelectorAll("[data-grupo]").forEach((el) => {
      const cajas = [...el.closest(".super-grupo").querySelectorAll(".prod-chk")];
      el.textContent = `${cajas.filter((x) => x.checked).length}/${cajas.length}`;
    });
    $("#super-cnt").hidden = !ids.length;
    $("#super-bar").style.width = (ids.length ? pct(ok, ids.length) : 0) + "%";
    $("#super-limpiar").hidden = !ok;
  }

  // ---------- pesaje ----------
  function peso(p) {
    const guardado = ((store.semanas[semana().id] || {}).pesos || {})[p];
    const base = (semana().pesos || [])[p] || {};
    return { ini: base.ini ?? null, fin: base.fin ?? null, ...(guardado || {}) };
  }
  function difPeso(p) {
    const { ini, fin } = peso(p);
    if (ini == null || fin == null || ini === "" || fin === "") return null;
    return Math.round((Number(fin) - Number(ini)) * 10) / 10;
  }
  const fmtKg = (n) => (n > 0 ? "+" : "") + String(n).replace(".", ",") + " kg";

  function pesajeHTML(p) {
    const { ini, fin } = peso(p);
    const d = difPeso(p);
    return `
      <div class="pesaje">
        <label>Lunes<input type="number" inputmode="decimal" step="0.1" class="peso" data-p="${p}" data-k="ini" value="${ini ?? ""}" placeholder="kg"></label>
        <label>Domingo<input type="number" inputmode="decimal" step="0.1" class="peso" data-p="${p}" data-k="fin" value="${fin ?? ""}" placeholder="kg"></label>
        <div class="dif ${d == null ? "" : d > 0 ? "sube" : "baja"}"><span>Diferencia</span><b>${d == null ? "–" : fmtKg(d)}</b></div>
      </div>`;
  }

  // ---------- resumen ----------
  const pct = (n, t) => Math.round((n / t) * 100);

  function renderResumen() {
    const w = semana();
    const quien = personasSemana();
    const total = w.dias.length * TOMAS.length;
    let html = ``;

    quien.forEach((p) => {
      const nombre = PERSONAS[p];
      const cierre = (w.cierre || [])[p];
      const c = cierre
        ? { hecha: cierre.hechas, cambiada: cierre.cambiadas, salteada: cierre.salteadas, pendiente: cierre.sinAnotar, obj: cierre.objetivos }
        : stats(p);
      html += `
        <div class="card">
          <h3>${nombre} · ${pct(c.hecha, total)}% del plan</h3>
          ${cierre ? `<p class="cierre-tag">Cierre anotado</p>` : ""}
          <div class="kpis">
            <div class="kpi g"><b>${c.hecha}</b><span>Hechas · ${pct(c.hecha, total)}%</span></div>
            <div class="kpi s"><b>${c.cambiada}</b><span>Cambiadas · ${pct(c.cambiada, total)}%</span></div>
            <div class="kpi x"><b>${c.salteada}</b><span>No hechas · ${pct(c.salteada, total)}%</span></div>
            <div class="kpi p"><b>${c.pendiente}</b><span>Sin anotar · ${pct(c.pendiente, total)}%</span></div>
          </div>
          <p class="cuenta">Comió algo en ${c.hecha + c.cambiada} de ${total} comidas (${pct(c.hecha + c.cambiada, total)}%) · objetivos ${c.obj}/${w.dias.length}</p>
          <h4 class="sub-h">Pesaje</h4>
          ${pesajeHTML(p)}
          ${cierre && cierre.notas.length ? `<ul class="log">${cierre.notas.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
        </div>`;
    });

    if (!w.cierre) {
      // tabla por día con lo anotado en este celular
      html += `<div class="card"><h3>Día por día</h3><table>
        <thead><tr><th>Día</th>${quien.map((p) => `<th>${PERSONAS[p]}</th>`).join("")}<th>Objetivo</th></tr></thead><tbody>`;
      w.dias.forEach((d) => {
        const celdas = quien.map((p) => {
          const h = diaReg(p, d.id).m.filter((m) => m.s === "hecha").length;
          return `<td>${h}/${TOMAS.length}<div class="bar"><i style="width:${pct(h, TOMAS.length)}%"></i></div></td>`;
        }).join("");
        const obj = quien.map((p) => (diaReg(p, d.id).obj ? "Sí" : "–")).join(" · ");
        html += `<tr><td>${d.nombre}</td>${celdas}<td>${obj}</td></tr>`;
      });
      html += `</tbody></table></div>`;

      quien.forEach((p) => {
        const items = [];
        w.dias.forEach((d) => {
          diaReg(p, d.id).m.forEach((m, i) => {
            if (m.s === "cambiada" || m.s === "salteada" || (m.s === "hecha" && m.n)) items.push({ d, i, m });
          });
        });
        html += `<div class="card"><h3>Cambios y notas · ${PERSONAS[p]}</h3>`;
        html += !items.length
          ? `<p class="empty">Sin cambios anotados.</p>`
          : `<ul class="log">` + items.map(({ d, i, m }) => `
            <li>
              <div class="when">${d.nombre} · ${TOMAS[i]}</div>
              ${m.s === "cambiada"
                ? `<span class="what">Comió: ${esc(m.n || "(sin detalle)")}</span>`
                : m.s === "salteada"
                ? `<span class="skip">No la hizo${m.n ? ": " + esc(m.n) : ""}</span>`
                : `<span>Nota: ${esc(m.n)}</span>`}
            </li>`).join("") + `</ul>`;
        html += `</div>`;
      });
    }

    html += `<button class="btn primary wide" id="copy">Copiar resumen para mandar</button>`;
    return html;
  }

  function textoResumen() {
    const w = semana();
    const total = w.dias.length * TOMAS.length;
    const lines = [`Resumen ${w.nombre}`, ""];
    personasSemana().forEach((p) => {
      const nombre = PERSONAS[p];
      const cierre = (w.cierre || [])[p];
      const c = cierre
        ? { hecha: cierre.hechas, cambiada: cierre.cambiadas, salteada: cierre.salteadas, obj: cierre.objetivos }
        : stats(p);
      lines.push(`${nombre}: ${pct(c.hecha, total)}% del plan · ${c.hecha} hechas · ${c.cambiada} cambiadas · ${c.salteada} no hechas · objetivos ${c.obj}/${w.dias.length}`);
      const { ini, fin } = peso(p);
      const d = difPeso(p);
      if (ini != null || fin != null) {
        lines.push(`Peso: lunes ${ini ?? "–"} kg · domingo ${fin ?? "–"} kg${d == null ? "" : " · diferencia " + fmtKg(d)}`);
      }
      if (cierre) {
        cierre.notas.forEach((n) => lines.push(`- ${n}`));
      } else {
        w.dias.forEach((d) => {
          diaReg(p, d.id).m.forEach((m, i) => {
            if (m.s === "cambiada") lines.push(`- ${d.nombre} ${TOMAS[i]}: comió ${m.n || "otra cosa"}`);
            if (m.s === "salteada") lines.push(`- ${d.nombre} ${TOMAS[i]}: no la hizo${m.n ? " (" + m.n + ")" : ""}`);
            if (entrena(p, d.id) && i === tomaEntreno() && m.v === "normal") lines.push(`- ${d.nombre}: no fue a entrenar`);
          });
        });
      }
      lines.push("");
    });
    return lines.join("\n").trim();
  }

  function render() {
    renderHeader();
    renderTabs();
    if (tab === "super") {
      const escribiendo = $("#super-nuevo") ? $("#super-nuevo").value : "";
      $("#view").innerHTML = renderSuper();
      $("#super-nuevo").value = escribiendo;
      pintarSuperCuenta();
      return;
    }
    const d = semana().dias.find((x) => x.id === tab);
    $("#view").innerHTML = d ? renderDia(d) : renderResumen();
  }

  // ---------- eventos ----------
  document.addEventListener("click", (e) => {
    const person = e.target.closest(".person");
    if (person) { store.persona = Number(person.dataset.p); save(); render(); return; }

    const t = e.target.closest(".tab");
    if (t) {
      const antes = tab;
      tab = t.dataset.t === "hoy" ? diaInicial() : t.dataset.t;
      render();
      if (["super", "resumen"].includes(tab) || ["super", "resumen"].includes(antes)) window.scrollTo(0, 0);
      return;
    }

    const v = e.target.closest(".var");
    if (v) {
      const i = Number(v.closest(".meal").dataset.i);
      diaReg(persona(), tab).m[i].v = v.dataset.v;
      save();
      render();
      return;
    }

    const act = e.target.closest(".act");
    if (act) {
      const i = Number(act.closest(".meal").dataset.i);
      const m = diaReg(persona(), tab).m[i];
      m.s = m.s === act.dataset.s ? "" : act.dataset.s;
      save();
      render();
      if (m.s === "cambiada") {
        const ta = document.querySelector(`.meal[data-i="${i}"] .note`);
        if (ta) ta.focus();
      }
      return;
    }

    const quitar = e.target.closest(".prod-x");
    if (quitar) { superGuardar(quitar.dataset.id, { x: true }); save(); render(); return; }

    if (e.target.id === "super-limpiar") {
      if (!confirm("¿Destildar toda la lista del súper?")) return;
      const reg = superReg();
      superIds().filter((id) => (reg[id] || {}).ok).forEach((id) => superGuardar(id, { ok: false }));
      save();
      render();
      return;
    }

    if (e.target.id === "copy") {
      const txt = textoResumen();
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject())
        .then(() => toast("Resumen copiado"))
        .catch(() => { window.prompt("Copiá el resumen:", txt); });
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id !== "super-form") return;
    e.preventDefault();
    const campo = $("#super-nuevo");
    const n = campo.value.trim();
    if (!n) return;
    superGuardar("mio-" + Date.now(), { n, ok: false });
    campo.value = "";
    save();
    render();
    $("#super-nuevo").focus();
  });

  document.addEventListener("change", (e) => {
    if (e.target.classList.contains("prod-chk")) {
      superGuardar(e.target.dataset.id, { ok: e.target.checked });
      save();
      e.target.closest(".prod").classList.toggle("ok", e.target.checked);
      pintarSuperCuenta();
    }
    if (e.target.id === "obj") {
      diaReg(persona(), tab).obj = e.target.checked;
      save();
      renderHeader();
    }
    if (e.target.classList.contains("peso")) {
      const w = (store.semanas[semana().id] ||= {});
      const pesos = (w.pesos ||= {});
      const p = Number(e.target.dataset.p);
      const v = e.target.value === "" ? null : Number(e.target.value);
      pesos[p] = { ...peso(p), [e.target.dataset.k]: v };
      save();
      render();
    }
    if (e.target.id === "semana") {
      store.semana = e.target.value;
      save();
      render();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.classList.contains("note")) {
      const i = Number(e.target.closest(".meal").dataset.i);
      diaReg(persona(), tab).m[i].n = e.target.value;
      save();
    }
  });

  // respaldo
  $("#export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `dieta-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
  $("#import").addEventListener("click", () => $("#importFile").click());
  $("#importFile").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data.semanas) throw new Error();
      store = data;
      save();
      render();
      toast("Respaldo cargado");
    } catch (err) {
      toast("Ese archivo no es un respaldo válido");
    }
    e.target.value = "";
  });
  $("#reset").addEventListener("click", () => {
    if (!confirm(`¿Borrar todo lo anotado en ${semana().nombre} (de los dos)?`)) return;
    // La lista del súper no es registro de comidas: queda como está.
    const lista = superReg();
    store.semanas[semana().id] = Object.keys(lista).length ? { super: lista } : {};
    save();
    render();
    toast("Semana en blanco");
  });

  // inicio: siempre abre la semana que corre, en el día de hoy
  store.semana = semanaVigente().id;
  $("#volver").innerHTML = Ritmo.icono("volver");
  tab = location.hash === "#super" ? "super" : diaInicial(); // Inicio enlaza directo a la lista
  render();
  // Si ya había sesión abierta, db.js no avisa ningún cambio: hay que leer la base al abrir.
  sincronizar();
})();
