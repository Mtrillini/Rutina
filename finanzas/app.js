// Solapa de finanzas: muestra lo libre del mes, el desglose, tarjeta, deudas y ahorro.
// Los datos se leen de un repo privado aparte (con un token de solo lectura guardado en el
// navegador) y quedan en este dispositivo (localStorage). Nunca van en este repo, que es público.
(function () {
  const KEY = "finanzas-datos-v1";
  const TOKEN_KEY = "finanzas-token-v1";
  const REMOTO = "https://api.github.com/repos/Mtrillini/rutina-datos/contents/finanzas.json";
  const F = window.Finanzas;
  const $ = (id) => document.getElementById(id);

  const pesos = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  const plata = (n) => pesos.format(Math.round(n || 0));
  const usd = (n) => "USD " + new Intl.NumberFormat("es-AR", { maximumFractionDigits: 2 }).format(n);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nombreMes = (mes, corto) => {
    const [y, m] = mes.split("-").map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString("es-AR", corto ? { month: "short", year: "2-digit" } : { month: "long", year: "numeric" });
  };
  const fecha = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("es-AR", { day: "numeric", month: "long" });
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
  const token = () => localStorage.getItem(TOKEN_KEY) || "";

  async function leerRemoto() {
    if (!token()) return;
    $("fuente").textContent = "leyendo…";
    let res;
    try {
      res = await fetch(REMOTO, {
        cache: "no-store",
        headers: { Accept: "application/vnd.github.raw+json", Authorization: "Bearer " + token() },
      });
    } catch {
      $("fuente").textContent = datos ? "sin conexión, último guardado" : "";
      return aviso("No pude conectarme a GitHub. Muestro lo último guardado en este dispositivo.");
    }
    if (res.status === 401 || res.status === 403) { render(); return aviso("GitHub no aceptó el token. Puede estar vencido: generá uno nuevo y volvé a conectar."); }
    if (res.status === 404) { render(); return aviso("No encontré los datos. Revisá que el token tenga acceso al repo de datos."); }
    if (!res.ok) { render(); return aviso("GitHub respondió con un error (" + res.status + ")."); }
    let d;
    try { d = await res.json(); } catch { render(); return aviso("El archivo de datos tiene un error de formato."); }
    const err = validar(d);
    if (err) { render(); return aviso(err); }
    guardar(d);
    datos = d;
    aviso("", true);
    render();
    $("fuente").textContent = "leído de GitHub";
  }

  function validar(d) {
    if (!d || typeof d !== "object") return "No es un bloque de datos válido.";
    if (!Array.isArray(d.sueldo) || !d.sueldo.length) return "Falta el sueldo.";
    if (d.fijos && !Array.isArray(d.fijos)) return "Los gastos fijos tienen que ser una lista.";
    for (const f of d.fijos || []) if (!Array.isArray(f.montos)) return `Al fijo "${f.nombre}" le faltan los montos.`;
    return null;
  }

  function filas(items) {
    return `<ul class="rows">${items.join("")}</ul>`;
  }
  function fila(nombre, monto, opts = {}) {
    return `<li class="${opts.cls || ""}"><span class="name">${nombre}${opts.det ? `<small>${opts.det}</small>` : ""}</span><span class="amt num ${opts.amtCls || ""}">${monto}</span></li>`;
  }

  function render() {
    const app = $("app");
    $("fuente").textContent = datos ? "guardado en este dispositivo" : "";
    $("sin-token").classList.toggle("hidden", !!token());
    $("con-token").classList.toggle("hidden", !token());
    if (!datos) {
      $("monthpick").classList.add("hidden");
      $("actualizado").textContent = "";
      app.innerHTML = `<section class="card empty"><h2 style="justify-content:center">Todavía no hay datos</h2><p>${token() ? "Tocá Actualizar para leerlos de GitHub." : "Conectá este dispositivo con GitHub desde el botón de abajo."}</p></section>`;
      return;
    }
    $("monthpick").classList.remove("hidden");
    $("actualizado").textContent = datos.actualizado ? "Actualizado el " + fecha(datos.actualizado) : "";

    // Arranca en el mes actual, o en el primero con sueldo cargado si es posterior.
    const primero = [...datos.sueldo].map((x) => x.desde).sort()[0];
    const inicio = primero > mesHoy() ? primero : mesHoy();
    const fin = F.addMonths(inicio, MESES_ADELANTE - 1);
    if (mes < inicio) mes = inicio;
    if (mes > fin) mes = fin;
    $("mes").textContent = nombreMes(mes);
    $("prev").disabled = mes <= inicio;
    $("next").disabled = mes >= fin;

    const r = F.resumenMes(datos, mes);
    const semanas = 4.3;
    let html = "";

    // Lo libre
    html += `<section class="card hero">
      <div class="lbl">Libre para gastar</div>
      <div class="big num ${r.libre < 0 ? "neg" : ""}">${plata(r.libre)}</div>
      <div class="week num">${r.libre > 0 ? "Unos " + plata(r.libre / semanas) + " por semana" : r.libre < 0 ? "Este mes no cierra" : ""}</div>
      ${r.usdSinConvertir ? `<p class="note">Además de esto, la tarjeta trae ${usd(r.usdSinConvertir)} que no están restados.</p>` : ""}
      <div class="split">
        <div><span>Entra</span><b class="num">${plata(r.ingreso)}</b></div>
        <div><span>Comprometido</span><b class="num">${plata(r.comprometido)}</b></div>
      </div>
    </section>`;

    // Desglose
    const d = [];
    d.push(fila("Sueldo", plata(r.sueldo), { amtCls: "in", det: "Lo que cobrás a fin del mes anterior" }));
    for (const e of r.extras) d.push(fila(esc(e.nombre), "+" + plata(e.monto), { amtCls: "in" }));
    d.push(fila("Gastos fijos", "−" + plata(r.tFijos), { det: r.fijos.length + " pagos" }));
    for (const f of r.fijos) {
      const tag = f.anterior !== null ? `<span class="tag up">subió</span>` : f.nuevo ? `<span class="tag new">nuevo</span>` : "";
      const det = [f.dia ? "día " + f.dia : "", f.anterior !== null ? "antes " + plata(f.anterior) : ""].filter(Boolean).join(" · ");
      d.push(fila(esc(f.nombre) + tag, plata(f.monto), { cls: "sub", det }));
    }
    for (const x of r.deudas) d.push(fila(esc(x.nombre), "−" + plata(x.monto), { det: `Cuota ${x.nro} de ${x.de}` }));
    if (r.tarjeta) {
      const t = r.tarjeta;
      const tag = t.soloCuotas ? `<span class="tag est">solo cuotas</span>` : t.estimado ? `<span class="tag est">estimado</span>` : "";
      const det = t.soloCuotas ? "Cuotas que ya vencen; falta sumar lo que gastes" : t.usd ? (t.usdEnPesos ? `Incluye ${usd(t.usd)}` : `Más ${usd(t.usd)} aparte`) : "";
      d.push(fila(esc(datos.tarjeta.nombre || "Tarjeta") + tag, "−" + plata(r.tTarjeta), { det }));
    }
    for (const a of r.ahorro) d.push(fila(esc(a.nombre) + `<span class="tag save">ahorro</span>`, "−" + plata(a.monto)));
    for (const g of r.gastos) d.push(fila(esc(g.nombre), "−" + plata(g.monto), { det: g.fecha ? fecha(g.fecha) : "" }));
    d.push(fila("Libre", plata(r.libre), { cls: "total" }));
    html += `<section class="card"><h2>Desglose</h2>${filas(d)}
      ${r.delColchon.length ? `<p class="note">Sale del colchón: ${r.delColchon.map((p) => esc(p.nombre) + " " + plata(p.monto)).join(", ")}.</p>` : ""}
    </section>`;

    // Próximos meses
    const meses = F.rangoMeses(datos, inicio, MESES_ADELANTE);
    html += `<section class="card"><h2>Próximos meses</h2><table>
      <tr><th>Mes</th><th>Fijos</th><th>Tarjeta</th><th>Libre</th></tr>
      ${meses.map((m) => {
        const x = F.resumenMes(datos, m);
        return `<tr class="${m === mes ? "cur" : ""}"><td>${nombreMes(m, true)}</td><td>${plata(x.tFijos)}</td><td>${plata(x.tTarjeta)}</td><td class="${x.libre < 0 ? "neg" : ""}">${plata(x.libre)}</td></tr>`;
      }).join("")}
    </table><p class="note">Los fijos ya incluyen los aumentos cargados. En los meses sin resumen de tarjeta cargado, solo cuento las cuotas que ya vencen, así que lo libre va a ser menos.</p></section>`;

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
        const quedan = (x.cuotas || []).filter((c) => c.mes >= inicio);
        const det = [quedan.length ? `Quedan ${quedan.length} cuotas, hasta ${nombreMes(quedan[quedan.length - 1].mes)}` : "Sin cuotas cargadas", x.nota ? esc(x.nota) : ""].filter(Boolean).join(". ");
        return fila(esc(x.nombre), plata(quedan.reduce((a, c) => a + c.monto, 0)), { det });
      }))}</section>`;
    }

    // Ahorro
    for (const a of datos.ahorro || []) {
      const pct = a.meta ? Math.min(100, Math.round((a.saldo / a.meta) * 100)) : null;
      html += `<section class="card"><h2>${esc(a.nombre)} <small>${esc(a.lugar || "")}${ a.tasa ? " · " + a.tasa.toLocaleString("es-AR") + "% anual" : ""}</small></h2>
        <div class="big num" style="font-size:1.8rem;font-weight:800">${plata(a.saldo)}</div>
        ${pct !== null ? `<div class="bar"><i style="width:${pct}%"></i></div><p class="note">${pct}% de la meta de ${plata(a.meta)}</p>` : ""}
      </section>`;
    }

    // Últimos cambios
    const hist = [...(datos.historial || [])].sort((a, b) => b.fecha.localeCompare(a.fecha)).slice(0, 8);
    if (hist.length) {
      html += `<section class="card"><details><summary>Últimos cambios</summary>${filas(hist.map((h) => fila(esc(h.texto), "", { det: fecha(h.fecha) })))}</details></section>`;
    }

    app.innerHTML = html;
  }

  function aviso(t, ok) {
    const m = $("msg");
    m.textContent = t;
    m.className = "msg " + (ok ? "ok" : "err");
  }

  $("prev").onclick = () => { mes = F.addMonths(mes, -1); render(); };
  $("next").onclick = () => { mes = F.addMonths(mes, 1); render(); };
  $("btn-conectar").onclick = () => { $("token-box").classList.toggle("hidden"); $("token").focus(); };
  $("btn-token").onclick = () => {
    const t = $("token").value.trim();
    if (!t) return aviso("Pegá el token primero.");
    localStorage.setItem(TOKEN_KEY, t);
    $("token").value = "";
    $("token-box").classList.add("hidden");
    leerRemoto();
  };
  $("btn-actualizar").onclick = () => leerRemoto();
  $("btn-desconectar").onclick = () => {
    if (!confirm("¿Borrar el token y tus datos de finanzas de este dispositivo?")) return;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(KEY);
    datos = null;
    aviso("Listo, este dispositivo quedó desconectado.", true);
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

  render();
  leerRemoto();
})();
