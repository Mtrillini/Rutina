// Cuentas de Bienestar, sin tocar la pantalla ni la base. También lo usa Inicio.
// d = contenido de la fila "bienestar": { plan, config, dias, consultas, evaluaciones }
const Bienestar = (function () {
  const dos = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
  const fecha = (s) => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };
  const sumar = (s, n) => { const d = fecha(s); d.setDate(d.getDate() + n); return iso(d); };
  const aMin = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
  const aHora = (m) => `${dos(Math.floor(m / 60) % 24)}:${dos(m % 60)}`;
  const TIPOS = { oficina: "Oficina", home: "Home office", descanso: "Descanso" };
  const ESTADOS = { pendiente: "Pendiente", hecho: "Hecho", omitido: "Omitido", pospuesto: "Pospuesto", nocorresponde: "No corresponde", molestias: "Suspendido por molestias" };

  const largo = (d) => d.plan.duracion;
  const numeroDia = (d, f) => Math.round((fecha(f) - fecha(d.config.inicio)) / 864e5) + 1;
  const fechaDe = (d, n) => sumar(d.config.inicio, n - 1);
  const dia = (d, f) => (d.dias || {})[f] || {};
  function tipoDe(d, f) {
    const propio = dia(d, f).tipo || (d.config.excepciones || {})[f];
    const s = fecha(f).getDay();
    return propio || (d.config.oficina.includes(s) ? "oficina" : d.config.home.includes(s) ? "home" : "descanso");
  }
  const entrena = (d, f) => dia(d, f).entreno ?? d.config.entreno.includes(fecha(f).getDay());

  // Horarios de ese día: los generales y, si hay, los propios de ese tipo de día (config.porTipo).
  const horarios = (d, f) => ({ ...d.config, ...((d.config.porTipo || {})[tipoDe(d, f)] || {}) });

  // Horas de pausa: cada `cada` minutos de trabajo, sin la hora del almuerzo.
  function horasPausa(c) {
    const r = [], fin = aMin(c.trabajo_hasta), alm = aMin(c.almuerzo);
    let t = aMin(c.trabajo_desde) + c.cada;
    while (t < fin) {
      if (t >= alm && t <= alm + 60) { t = alm + 60 + c.cada; continue; }
      r.push(aHora(t)); t += c.cada;
    }
    return r;
  }
  const pausas = (d, f) => (tipoDe(d, f) === "descanso" ? [] : horasPausa(horarios(d, f)));

  // dias: días de la semana en que toca (0 = domingo); sin dias, todos.
  // Tareas que tocan ese día, con la hora según los horarios y el texto según el tipo de día.
  function tareas(d, f) {
    const n = numeroDia(d, f), tipo = tipoDe(d, f), c = horarios(d, f);
    return d.plan.tareas
      .filter((t) => n >= (t.desde || 1) && n <= (t.hasta || largo(d)) && (!t.solo || t.solo.includes(tipo)) && (!t.entreno || entrena(d, f)) && (!t.dias || t.dias.includes(fecha(f).getDay())))
      .map((t) => ({ ...t, ...((t.porTipo || {})[tipo] || {}) }))
      .map((t) => ({ ...t, cuando: t.evento || aHora(aMin(c[t.hora.ref]) + (t.hora.mas || 0)), estado: (dia(d, f).t || {})[t.id] || "pendiente" }));
  }
  // Para el cumplimiento no cuentan lo opcional, lo que no correspondía ni lo suspendido por molestias.
  const cuenta = (t) => !t.opcional && t.estado !== "nocorresponde" && t.estado !== "molestias";
  function avance(d, f) {
    const ts = tareas(d, f).filter(cuenta);
    return { hechas: ts.filter((t) => t.estado === "hecho").length, total: ts.length };
  }
  const conRegistro = (d, f) => Object.values(dia(d, f).r || {}).some((v) => (Array.isArray(v) ? v.length : v !== "" && v != null));

  function mediana(v) {
    if (!v.length) return null;
    const s = [...v].sort((a, b) => a - b), m = s.length >> 1;
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  // m: { campo } = número del día · { lista, sub } = número de cada ítem · { lista, sub, desde } = ítems por día con sub >= desde
  function valorMetrica(d, m, fechas) {
    const regs = fechas.map((f) => dia(d, f).r || {});
    const num = (v) => (v === "" || v == null ? null : Number(v));
    const ok = (v) => v !== null && !Number.isNaN(v);
    if (m.campo) { const v = regs.map((r) => num(r[m.campo])).filter(ok); return { v: mediana(v), n: v.length }; }
    const con = regs.filter((r) => Array.isArray(r[m.lista]) && r[m.lista].length);
    if (m.desde != null) return { v: con.length ? con.reduce((a, r) => a + r[m.lista].filter((x) => num(x[m.sub]) >= m.desde).length, 0) / con.length : null, n: con.length };
    return { v: mediana(con.flatMap((r) => r[m.lista].map((x) => num(x[m.sub]))).filter(ok)), n: con.length };
  }
  function periodo(d, p, hoy) {
    const fechas = [];
    for (let n = p.desde; n <= Math.min(p.hasta, largo(d)); n++) { const f = fechaDe(d, n); if (f <= hoy) fechas.push(f); }
    const porTarea = {};
    let hechas = 0, total = 0, pHechas = 0, pTotal = 0;
    fechas.forEach((f) => {
      tareas(d, f).filter(cuenta).forEach((t) => {
        const x = (porTarea[t.id] = porTarea[t.id] || { nombre: t.nombre, hechas: 0, omitidas: 0, sinAnotar: 0, total: 0 });
        x.total++; total++;
        if (t.estado === "hecho") { x.hechas++; hechas++; } else if (t.estado === "omitido") x.omitidas++; else x.sinAnotar++;
      });
      const ps = pausas(d, f).length;
      pTotal += ps; pHechas += Math.min(ps, (dia(d, f).pausas || []).length);
    });
    return { ...p, dias: fechas.length, conRegistro: fechas.filter((f) => conRegistro(d, f)).length, hechas, total, pHechas, pTotal,
      porTarea: Object.values(porTarea), metricas: d.plan.metricas.map((m) => ({ ...m, ...valorMetrica(d, m, fechas) })) };
  }
  const periodos = (d, hoy) => d.plan.periodos.map((p) => periodo(d, p, hoy));

  // ---------- calendario (.ics) ----------
  // Horas locales sin zona: el calendario las toma en la hora del dispositivo.
  function ics(d, hoy) {
    const inicio = d.config.inicio, desde = hoy > inicio ? hoy : inicio, fin = fechaDe(d, largo(d)), ev = [];
    const SEM = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
    const txt = (s) => String(s).replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
    const sello = (f, h) => f.replace(/-/g, "") + "T" + h.replace(":", "") + "00";
    // Junta las fechas de cada aviso a la misma hora: los días de oficina pueden tener otros horarios.
    const avisos = new Map();
    const sumarAviso = (id, nombre, hora, dur, f) => {
      const k = `${id}-${hora.replace(":", "")}`;
      if (!avisos.has(k)) avisos.set(k, { nombre, hora, dur, fechas: [] });
      avisos.get(k).fechas.push(f);
    };
    for (let f = desde; f <= fin; f = sumar(f, 1)) {
      pausas(d, f).forEach((h) => sumarAviso("pausa", "Pausa activa", h, 5, f));
      tareas(d, f).filter((t) => t.aviso && !t.evento).forEach((t) => sumarAviso(t.id, t.aviso, t.cuando, 10, f));
      if (d.plan.avisoTurnos && fecha(f).getDay() === 1) sumarAviso("turnos", d.plan.avisoTurnos, "10:30", 10, f);
    }
    avisos.forEach(({ nombre, hora, dur, fechas }, id) => {
      const diasSem = [...new Set(fechas.map((f) => fecha(f).getDay()))].sort(), saltear = [];
      for (let x = fechas[0]; x <= fin; x = sumar(x, 1)) if (diasSem.includes(fecha(x).getDay()) && !fechas.includes(x)) saltear.push(sello(x, hora));
      ev.push("BEGIN:VEVENT", `UID:ritmo-bienestar-${id}`, `DTSTAMP:${sello(hoy, "00:00")}Z`, `DTSTART:${sello(fechas[0], hora)}`, `DURATION:PT${dur}M`,
        `RRULE:FREQ=WEEKLY;BYDAY=${diasSem.map((s) => SEM[s]).join(",")};UNTIL=${sello(fin, "23:59")}`,
        ...saltear.map((s) => `EXDATE:${s}`), `SUMMARY:${txt(nombre)}`, "TRANSP:TRANSPARENT",
        "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT0M", `DESCRIPTION:${txt(nombre)}`, "END:VALARM", "END:VEVENT");
    });
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ritmo//Bienestar//ES", "CALSCALE:GREGORIAN", ...ev, "END:VCALENDAR", ""].join("\r\n");
  }

  return { iso, fecha, sumar, TIPOS, ESTADOS, largo, numeroDia, fechaDe, dia, tipoDe, entrena, pausas, tareas, avance, conRegistro, periodos, ics };
})();
if (typeof module !== "undefined") module.exports = Bienestar;
