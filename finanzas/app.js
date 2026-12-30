// Solapa de finanzas: muestra lo libre del mes, el desglose, tarjeta, deudas y ahorro.
// Los datos se leen y se guardan en Supabase (fila "finanzas" de la tabla datos, solo visible
// con tu sesión) a través de ../db.js, y quedan copiados en este dispositivo (localStorage).
// Nunca van en este repo, que es público.
(function () {
  const KEY = "finanzas-datos-v1";
  const SOLAPA = "finanzas";
  const DB = () => window.RutinaDB;
  const F = window.Finanzas;
  const $ = (id) => document.getElementById(id);

  const pesos = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const plata = (n) => (Ritmo.oculto() ? "$ ***" : pesos.format(Math.round(n || 0)));
  const usd = (n) => "USD " + (Ritmo.oculto() ? "***" : new Intl.NumberFormat("es-AR", { maximumFractionDigits: 2 }).format(n));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nombreMes = (mes, corto) => {
    const [y, m] = mes.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString("es-AR", corto ? { month: "short", year: "2-digit" } : { month: "long", year: "numeric" });
  };
  const fecha = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("es-AR", { day: "numeric", month: "long" });
  };
  const hoyISO = () => {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  };
  // Semanas que le quedan al mes: el mes entero, o desde hoy si es el mes actual.
  const semanasDe = (m) => {
    const [y, mm] = m.split("-").map(Number);
    const dias = new Date(y, mm, 0).getDate();
    const desde = m === mesHoy() ? new Date().getDate() : 1;
    return Math.max(1, (dias - desde + 1) / 7);
  };
  const mesHoy = () => {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  };

  let datos = cargar();
  let mes = mesHoy();
  const MESES_ADELANTE = 6;

  function cargar() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
  }
  function guardar(d) { localStorage.setItem(KEY, JSON.stringify(d)); }
  const conectada = () => !!(DB() && DB().conectada());

  async function leerRemoto() {
    if (!conectada()) return render();
    $("fuente").textContent = "leyendo…";
    let d;
    try { d = await DB().leer(SOLAPA); }
    catch {
      render();
      $("fuente").textContent = datos ? "sin conexión, último guardado" : "";
      return aviso("No pude conectarme a la base de datos. Muestro lo último guardado en este dispositivo.");
    }
    if (d == null) { render(); return aviso("Todavía no hay datos de finanzas en la base."); }
    const err = validar(d);
    if (err) { render(); return aviso(err); }
    guardar(d);
    datos = d;
    aviso("", true);
    render();
    $("fuente").textContent = "leído de la base";
  }

  function validar(d) {
    if (!d || typeof d !== "object") return "No es un bloque de datos válido.";
    if (!Array.isArray(d.sueldo) || !d.sueldo.length) return "Falta el sueldo.";
    if (d.fijos && !Array.isArray(d.fijos)) return "Los gastos fijos tienen que ser una lista.";
    for (const f of d.fijos || []) if (!Array.isArray(f.montos)) return `Al fijo "${f.nombre}" le faltan los montos.`;
    return null;
  }

  // Ícono de un gasto fijo según su nombre; si no reconoce ninguno, un recibo.
  const ICONOS = [
    ["casa", /alquiler|expensa|casa|depto/i], ["internet", /internet|wifi|fibra/i], ["luz", /luz|edenor|edesur|electric/i], ["gas", /\bgas\b|metrogas/i],
    ["agua", /agua|aysa/i], ["celular", /celu|tel[eé]fono|personal|movistar|claro/i], ["rutina", /gim|gym|entren/i], ["auto", /auto|nafta|seguro|patente/i],
    ["estudio", /curso|facu|universidad|colegio|ingl[eé]s/i], ["salud", /salud|prepaga|m[eé]dic|psic|nutri/i], ["tele", /netflix|spotify|disney|hbo|max|prime|youtube|tele/i],
  ];
  const iconoDe = (nombre) => (ICONOS.find(([, r]) => r.test(nombre)) || ["recibo"])[0];

  function filas(items) {
    return `<ul class="rows">${items.join("")}</ul>`;
  }
  function fila(nombre, monto, opts = {}) {
    return `<li class="${opts.cls || ""}">${opts.icono ? Ritmo.icono(opts.icono) : ""}<span class="name">${nombre}${opts.det ? `<small>${opts.det}</small>` : ""}</span><span class="amt num ${opts.amtCls || ""}">${monto}</span></li>`;
  }

  function render() {
    const app = $("app");
    $("fuente").textContent = datos ? "guardado en este dispositivo" : "";
    $("sin-sesion").classList.toggle("hidden", conectada());
    $("con-sesion").classList.toggle("hidden", !conectada());
    if (!datos) {
      $("monthpick").classList.add("hidden");
      $("cargar").classList.add("hidden");
      $("actualizado").textContent = "";
      app.innerHTML = `<section class="card empty"><h2>Todavía no hay datos</h2><p>${conectada() ? "Tocá Actualizar para leerlos de la base." : "Tocá «Entrar», arriba a la derecha, para ver tus datos."}</p></section>`;
      return;
    }
    $("monthpick").classList.remove("hidden");
    $("actualizado").textContent = datos.actualizado ? "Actualizado el " + fecha(datos.actualizado) : "";

    const inicio = mesHoy();
    const fin = F.addMonths(inicio, MESES_ADELANTE - 1);
    if (mes < inicio) mes = inicio;
    if (mes > fin) mes = fin;
    $("mes").textContent = nombreMes(mes);
    $("prev").disabled = mes <= inicio;
    $("next").disabled = mes >= fin;

    const r = F.resumenMes(datos, mes);
    const semanas = semanasDe(mes);
    const actual = mes === mesHoy();
    let html = "";

    // Lo que queda: lo libre del mes menos lo que ya se cargó como gastado.
    const egresos = r.comprometido + r.gastado;
    const usado = r.ingreso ? Math.min(100, (egresos / r.ingreso) * 100) : 0;
    html += `<section class="hero">
      <div class="lbl"><span>${r.cargados.length || actual ? "Te queda para gastar" : "Libre para gastar"}</span>${Ritmo.botonImportes()}</div>
      <div class="big num">${plata(r.queda)}</div>
      <div class="bar"><i style="width:${usado}%"></i></div>
      <div class="pie num"><span>Egresos: ${plata(egresos)}</span><span>Ingresos: ${plata(r.ingreso)}</span></div>
      <p class="week num">${r.queda > 0 ? "Unos " + plata(r.queda / semanas) + " por semana" + (actual ? " hasta fin de mes" : "") : r.queda < 0 ? "Este mes no cierra" : ""}</p>
      ${r.usdSinConvertir ? `<p class="week">Además de esto, la tarjeta trae ${usd(r.usdSinConvertir)} que no están restados.</p>` : ""}
    </section>`;

    // Ingresos contra egresos, y en qué se reparten los egresos.
    const mayor = Math.max(r.ingreso, egresos, 1);
    const columna = (nombre, monto, cls) =>
      `<div class="col"><b class="num">${plata(monto)}</b><i class="${cls}" style="height:${(monto / mayor) * 120}px"></i><span>${nombre}</span></div>`;
    html += `<section class="card"><h2>Ingresos y egresos</h2>
      <div class="columnas">${columna("Ingresos", r.ingreso, "")}${columna("Egresos", egresos, "dos")}</div></section>`;

    const partes = [
      ["Gastos fijos", r.tFijos], [(datos.tarjeta && datos.tarjeta.nombre) || "Tarjeta", r.tTarjeta], ["Deudas", r.tDeudas],
      ["Gastos planeados", r.tGastos], ["Gastos sueltos", r.gastado], ["Ahorro", r.tAhorro],
    ].filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
    if (partes.length) html += `<section class="card"><h2>En qué se va</h2><ul class="partes">${partes.map(([n, m]) =>
      `<li><div><span>${esc(n)}</span><span class="num"><b>${plata(m)}</b><small>${Math.round((m / egresos) * 100)}%</small></span></div>
        <div class="bar"><i style="width:${(m / partes[0][1]) * 100}%"></i></div></li>`).join("")}</ul></section>`;

    const etiqueta = (f) => f.anterior !== null ? `<span class="tag up">subió</span>` : f.nuevo ? `<span class="tag new">nuevo</span>` : "";
    const detFijo = (f) => [f.dia ? "día " + f.dia : "", f.anterior !== null ? "antes " + plata(f.anterior) : ""].filter(Boolean).join(" · ");
    if (r.fijos.length) html += `<section class="card"><h2>Gastos fijos <small class="num">${plata(r.tFijos)}</small></h2>
      ${filas(r.fijos.map((f) => fila(esc(f.nombre) + etiqueta(f), plata(f.monto), { det: detFijo(f), icono: iconoDe(f.nombre) })))}</section>`;

    // Resumen del mes: lo cobrado, lo gastado y lo que queda, si el mes tiene resumen cargado.
    html += tarjetaResumen((datos.resumen || {})[mes]);

    // Desglose
    const d = [];
    if (r.sueldo) d.push(fila("Sueldo", plata(r.sueldo), { amtCls: "in", det: "Lo que cobrás a fin del mes anterior" }));
    for (const e of r.extras) d.push(fila(esc(e.nombre), "+" + plata(e.monto), { amtCls: "in" }));
    if (r.fijos.length) d.push(fila("Gastos fijos", "−" + plata(r.tFijos), { det: r.fijos.length + " pagos" }));
    for (const f of r.fijos) {
      d.push(fila(esc(f.nombre) + etiqueta(f), plata(f.monto), { cls: "sub", det: detFijo(f) }));
    }
    for (const x of r.deudas) d.push(fila(esc(x.nombre), "−" + plata(x.monto), { det: `Cuota ${x.nro} de ${x.de}${x.pagada ? " · pagada" : ""}` }));
    if (r.tarjeta) {
      const t = r.tarjeta;
      const tag = t.soloCuotas ? `<span class="tag est">solo cuotas</span>` : t.estimado ? `<span class="tag est">estimado</span>` : "";
      const det = t.soloCuotas ? "Cuotas que ya vencen; falta sumar lo que gastes" : t.usd ? (t.usdEnPesos ? `Incluye ${usd(t.usd)}` : `Más ${usd(t.usd)} aparte`) : "";
      d.push(fila(esc(datos.tarjeta.nombre || "Tarjeta") + tag, "−" + plata(r.tTarjeta), { det }));
    }
    for (const a of r.ahorro) d.push(fila(esc(a.nombre) + `<span class="tag save">ahorro</span>`, "−" + plata(a.monto)));
    for (const g of r.gastos) {
      const p = r.presupuestos.find((x) => x.nombre === g.nombre);
      const det = [g.fecha ? fecha(g.fecha) : "", p && p.usado ? `Gastaste ${plata(p.usado)} de ${plata(p.monto)}` : ""].filter(Boolean).join(" · ");
      d.push(fila(esc(g.nombre), "−" + plata(g.monto), { det }));
    }
    d.push(fila("Libre del mes", plata(r.libre), { cls: "total" }));
    const desglose = `<details class="card plegable"><summary>Desglose completo del mes</summary>${filas(d)}
      ${r.delColchon.length ? `<p class="note">Sale del colchón: ${r.delColchon.map((p) => esc(p.nombre) + " " + plata(p.monto)).join(", ")}.</p>` : ""}
    </details>`;

    // Gastos cargados en el mes
    if (r.cargados.length) {
      const lista = [...r.cargados].sort((a, b) => b.fecha.localeCompare(a.fecha));
      html += `<section class="card"><h2>Gastos del mes <small class="num">${plata(r.cargados.reduce((a, g) => a + g.monto, 0))}</small></h2>${filas(lista.map((g) =>
        `<li><span class="name">${esc(g.nombre)}${g.para ? `<span class="tag est">${esc(g.para)}</span>` : ""}<small>${fecha(g.fecha)}</small></span><span class="amt num">${plata(g.monto)}</span>${g.id ? `<button class="x" data-borrar="${esc(g.id)}" aria-label="Borrar ${esc(g.nombre)}">×</button>` : ""}</li>`
      ))}</section>`;
    }

    // Próximos meses
    const meses = F.rangoMeses(datos, inicio, MESES_ADELANTE);
    const xs = meses.map((m) => ({ m, ...F.resumenMes(datos, m) }));
    const tope = Math.max(...xs.map((x) => Math.abs(x.libre)), 1);
    const proximos = `<section class="card"><h2>Próximos meses</h2>
      <p class="note">Libre de cada mes</p>
      <div class="barras">${xs.map((x) => `<div class="${x.m === mes ? "cur" : ""}"><span>${nombreMes(x.m, true)}</span>
        <div class="bar"><i class="${x.libre < 0 ? "neg" : ""}" style="width:${(Math.abs(x.libre) / tope) * 100}%"></i></div><b class="num ${x.libre < 0 ? "neg" : ""}">${plata(x.libre)}</b></div>`).join("")}</div>
      <details class="more"><summary>Ver fijos y tarjeta por mes</summary><table>
      <tr><th>Mes</th><th>Fijos</th><th>Tarjeta</th></tr>
      ${xs.map((x) => `<tr class="${x.m === mes ? "cur" : ""}"><td>${nombreMes(x.m, true)}</td><td>${plata(x.tFijos)}</td><td>${plata(x.tTarjeta)}</td></tr>`).join("")}
      </table></details>
      <p class="note">Los fijos ya incluyen los aumentos cargados. En los meses sin resumen de tarjeta cargado, solo cuento las cuotas que ya vencen, así que lo libre va a ser menos.</p></section>`;

    // Tarjeta
    if (datos.tarjeta) {
      const t = datos.tarjeta;
      const cuotas = (t.cuotas || []).filter((c) => c.mes >= inicio);
      html += `<section class="card"><h2>${esc(t.nombre || "Tarjeta")}</h2>
        ${filas([
          t.cierre ? fila("Cierre", fecha(t.cierre)) : "",
          t.vencimiento ? fila("Vencimiento", fecha(t.vencimiento)) : "",
          ...cuotas.map((c) => fila("Cuotas de " + nombreMes(c.mes), plata(c.monto), { cls: "sub" })),
        ])}</section>`;
    }

    // Deudas
    if ((datos.deudas || []).length) {
      html += `<section class="card"><h2>Deudas</h2>${filas(datos.deudas.map((x) => {
        const quedan = (x.cuotas || []).filter((c) => c.mes >= inicio && !c.pagada);
        const det = [quedan.length === 1 ? `Queda 1 cuota, en ${nombreMes(quedan[0].mes)}` : quedan.length ? `Quedan ${quedan.length} cuotas, hasta ${nombreMes(quedan[quedan.length - 1].mes)}` : (x.cuotas || []).some((c) => c.pagada) ? "Sin cuotas pendientes" : "Sin cuotas cargadas", x.nota ? esc(x.nota) : ""].filter(Boolean).join(". ");
        return fila(esc(x.nombre), plata(quedan.reduce((a, c) => a + c.monto, 0)), { det });
      }))}</section>`;
    }

    // Ahorro
    for (const a of datos.ahorro || []) {
      const pct = a.meta ? Math.min(100, Math.round((a.saldo / a.meta) * 100)) : null;
      html += `<section class="card"><h2>${esc(a.nombre)} <small>${esc(a.lugar || "")}${ a.tasa ? " · " + a.tasa.toLocaleString("es-AR") + "% anual" : ""}</small></h2>
        <div class="saldo num">${plata(a.saldo)}</div>
        ${pct !== null ? `<div class="bar"><i style="width:${pct}%"></i></div><p class="note">${pct}% de la meta de ${plata(a.meta)}</p>` : ""}
      </section>`;
    }

    html += proximos + desglose;

    // Últimos cambios
    const hist = [...(datos.historial || [])].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 8);
    if (hist.length) {
      html += `<details class="card plegable"><summary>Últimos cambios</summary>${filas(hist.map((h) => fila(esc(h.texto), "", { det: fecha(h.fecha) })))}</details>`;
    }

    app.innerHTML = html;
    app.querySelectorAll("[data-borrar]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.borrar;
        const g = (datos.gastos || []).find((x) => x.id === id);
        if (!g || !confirm(`¿Borrar "${g.nombre}" de ${plata(g.monto)}?`)) return;
        cambiar((d) => { d.gastos = (d.gastos || []).filter((x) => x.id !== id); });
      };
    });
    llenarFormularios(r);
  }

  // Tarjeta con datos.resumen["AAAA-MM"]: total cobrado y total gastado (cada uno con su detalle
  // desplegable) y lo que queda. Sin resumen para el mes, no se muestra nada.
  function tarjetaResumen(res) {
    if (!res || typeof res !== "object") return "";
    const lista = (xs) => (Array.isArray(xs) ? xs.filter((x) => x && typeof x === "object") : []);
    const cobrado = lista(res.cobrado);
    const gastado = lista(res.gastado);
    const suma = (xs) => xs.reduce((a, x) => a + (Number(x.monto) || 0), 0);
    const num = (v, def) => (typeof v === "number" && isFinite(v) ? v : def);
    const tCobrado = num(res.total_cobrado, suma(cobrado));
    const tGastado = num(res.total_gastado, suma(gastado));
    const queda = num(res.queda, tCobrado - tGastado);
    const detalle = (xs, cls) => xs.length
      ? filas(xs.map((x) => fila(esc(x.nombre), plata(x.monto), {
          amtCls: cls,
          det: [x.fecha ? fecha(x.fecha) : "", x.nota ? esc(x.nota) : ""].filter(Boolean).join(" · "),
        })))
      : `<p class="note">Sin detalle cargado.</p>`;
    const bloque = (titulo, total, xs, cls) => `<details class="resumen-item">
        <summary><span>${titulo}</span><b class="num ${cls}">${plata(total)}</b></summary>
        ${detalle(xs, cls)}
      </details>`;
    return `<section class="card resumen"><h2>Resumen del mes</h2>
      ${bloque("Total cobrado", tCobrado, cobrado, "in")}
      ${bloque("Total gastado", tGastado, gastado, "")}
      <div class="resumen-queda"><span>Queda</span><b class="num ${queda < 0 ? "neg" : ""}">${plata(queda)}</b></div>
    </section>`;
  }

  // ---------- Cargar desde la solapa ----------
  function llenarFormularios(r) {
    $("cargar").classList.remove("hidden");
    if (!$("g-fecha").value) $("g-fecha").value = hoyISO();
    const paras = r.gastos.map((g) => g.nombre);
    $("g-para").innerHTML = `<option value="">Gasto suelto</option>` + paras.map((n) => `<option>${esc(n)}</option>`).join("");
    $("a-fijo").innerHTML = (datos.fijos || []).map((f, i) => `<option value="${i}">${esc(f.nombre)}</option>`).join("");
    const meses = F.rangoMeses(datos, mesHoy(), 6);
    const prev = $("a-desde").value;
    $("a-desde").innerHTML = meses.map((m) => `<option value="${m}">${nombreMes(m)}</option>`).join("");
    $("a-desde").value = prev || F.addMonths(mesHoy(), 1);
  }

  // Aplica un cambio sobre la última versión de los datos en la base y la guarda.
  async function cambiar(fn) {
    if (!conectada()) return aviso("Entrá con tu cuenta para poder cargar.");
    aviso("Guardando…", true);
    try {
      let final = null;
      await DB().cambiar(SOLAPA, (d) => {
        if (!d || !Array.isArray(d.sueldo)) throw new Error("vacio");
        fn(d);
        d.actualizado = hoyISO();
        final = d;
        return d;
      });
      guardar(final); datos = final; render(); aviso("Guardado.", true);
      return true;
    } catch (e) {
      aviso(e && e.message === "vacio" ? "Todavía no hay datos de finanzas en la base. No se guardó." : "No pude guardar en la base de datos. No se guardó.");
      return false;
    }
  }

  $("form-gasto").onsubmit = async (ev) => {
    ev.preventDefault();
    const monto = Math.round(Number(String($("g-monto").value).replace(/[^0-9]/g, "")));
    const nombre = $("g-nombre").value.trim();
    const fechaG = $("g-fecha").value;
    if (!nombre || !monto || !fechaG) return aviso("Completá qué fue, cuánto y la fecha.");
    const g = { id: Date.now().toString(36), fecha: fechaG, nombre, monto };
    if ($("g-para").value) g.para = $("g-para").value;
    if (await cambiar((d) => { (d.gastos = d.gastos || []).push(g); })) {
      $("g-nombre").value = ""; $("g-monto").value = "";
    }
  };

  $("form-aumento").onsubmit = async (ev) => {
    ev.preventDefault();
    const i = Number($("a-fijo").value);
    const monto = Math.round(Number(String($("a-monto").value).replace(/[^0-9]/g, "")));
    const desde = $("a-desde").value;
    const f = (datos.fijos || [])[i];
    if (!f || !monto) return aviso("Elegí el gasto fijo y el monto nuevo.");
    const ok = await cambiar((d) => {
      const fx = d.fijos.find((x) => x.nombre === f.nombre);
      fx.montos = fx.montos.filter((m) => m.desde !== desde);
      fx.montos.push({ desde, monto });
      (d.historial = d.historial || []).push({ fecha: hoyISO(), texto: `${f.nombre} pasa a ${plata(monto)} desde ${nombreMes(desde)}` });
    });
    if (ok) $("a-monto").value = "";
  };

  function aviso(t, ok) {
    const m = $("msg");
    m.textContent = t;
    m.className = "msg " + (ok ? "ok" : "err");
  }

  $("prev").onclick = () => { mes = F.addMonths(mes, -1); render(); };
  $("next").onclick = () => { mes = F.addMonths(mes, 1); render(); };
  $("btn-actualizar").onclick = () => leerRemoto();
  $("btn-desconectar").onclick = () => {
    if (!confirm("¿Borrar la copia de tus datos de finanzas de este dispositivo?")) return;
    localStorage.removeItem(KEY);
    datos = null;
    aviso("Listo, borré la copia de este dispositivo.", true);
    render();
  };
  $("btn-import").onclick = () => $("import-box").classList.toggle("hidden");
  $("btn-save").onclick = () => {
    let d;
    try { d = JSON.parse($("import-text").value); } catch { return aviso("No pude leer el bloque. Copialo entero, de la primera llave a la última."); }
    const err = validar(d);
    if (err) return aviso(err);
    guardar(d);
    datos = d;
    $("import-text").value = "";
    $("import-box").classList.add("hidden");
    aviso("Listo, datos guardados en este dispositivo.", true);
    render();
  };
  $("btn-export").onclick = async () => {
    if (!datos) return aviso("No hay datos para copiar.");
    try { await navigator.clipboard.writeText(JSON.stringify(datos, null, 2)); aviso("Copiado.", true); }
    catch { aviso("No pude copiar desde este navegador."); }
  };

  window.addEventListener("ritmo:importes", render);
  window.addEventListener("rutinadb:sesion", () => leerRemoto());
  render();
  // La sesión se conoce recién cuando db.js termina de cargar.
  Promise.resolve(DB() && DB().listo).then(leerRemoto, leerRemoto);
})();
