// Cuentas de la solapa de finanzas. Funciones puras: reciben los datos y un mes "AAAA-MM".
// Formato de los datos: ver finanzas/README.md.
(function (root) {
  const sum = (xs) => xs.reduce((a, b) => a + b, 0);

  function addMonths(mes, n) {
    const [y, m] = mes.split("-").map(Number);
    const d = new Date(y, m - 1 + n, 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  }

  // Último valor de una lista [{desde, ...}] vigente en el mes, o null si todavía no empezó.
  function vigente(lista, mes) {
    let v = null;
    for (const x of [...(lista || [])].sort((a, b) => a.desde.localeCompare(b.desde))) {
      if (x.desde <= mes) v = x;
    }
    return v;
  }

  function usdAPesos(usd, datos) {
    return datos.dolar ? Math.round(usd * datos.dolar) : 0;
  }

  function fijosDelMes(datos, mes) {
    // "Nuevo" solo tiene sentido después del primer mes cargado.
    const primero = (datos.fijos || []).flatMap((f) => f.montos.map((x) => x.desde)).sort()[0];
    return (datos.fijos || [])
      .map((f) => {
        if (f.hasta && f.hasta < mes) return null;
        const v = vigente(f.montos, mes);
        if (!v) return null;
        const ant = vigente(f.montos, addMonths(mes, -1));
        return {
          nombre: f.nombre,
          dia: f.dia || null,
          monto: v.monto,
          anterior: ant && ant.monto !== v.monto ? ant.monto : null,
          nuevo: !ant && mes > primero,
        };
      })
      .filter(Boolean);
  }

  function deudasDelMes(datos, mes) {
    return (datos.deudas || [])
      .map((d) => {
        const cuotas = [...(d.cuotas || [])].sort((a, b) => a.mes.localeCompare(b.mes));
        const i = cuotas.findIndex((c) => c.mes === mes);
        if (i < 0) return null;
        return { nombre: d.nombre, monto: cuotas[i].monto, nro: cuotas[i].nro || i + 1, de: d.total || cuotas.length, pagada: !!cuotas[i].pagada, nota: d.nota || "" };
      })
      .filter(Boolean);
  }

  // Lo que se paga de tarjeta en el mes: el resumen cargado, o si no hay, las cuotas que ya vencen ese mes.
  function tarjetaDelMes(datos, mes) {
    const t = datos.tarjeta;
    if (!t) return null;
    const pago = (t.pagos || []).find((p) => p.mes === mes);
    if (pago) {
      const usd = pago.usd || 0;
      return { ars: pago.ars || 0, usd, usdEnPesos: usdAPesos(usd, datos), estimado: !!pago.estimado, soloCuotas: false };
    }
    const c = (t.cuotas || []).find((x) => x.mes === mes);
    if (c) return { ars: c.monto, usd: 0, usdEnPesos: 0, estimado: true, soloCuotas: true };
    return null;
  }

  function planDelMes(datos, mes) {
    return (datos.plan || []).filter((p) => p.mes === mes);
  }

  function resumenMes(datos, mes) {
    const s = vigente(datos.sueldo, mes);
    const sueldo = s ? s.neto : 0;
    const fijos = fijosDelMes(datos, mes);
    const deudas = deudasDelMes(datos, mes);
    const tarjeta = tarjetaDelMes(datos, mes);
    const plan = planDelMes(datos, mes);

    const extras = plan.filter((p) => p.tipo === "ingreso");
    const ahorro = plan.filter((p) => p.tipo === "ahorro");
    const gastos = plan.filter((p) => (p.tipo || "gasto") === "gasto" && p.de !== "colchon");
    const delColchon = plan.filter((p) => (p.tipo || "gasto") === "gasto" && p.de === "colchon");

    const ingreso = sueldo + sum(extras.map((p) => p.monto));
    const tFijos = sum(fijos.map((f) => f.monto));
    const tDeudas = sum(deudas.map((d) => d.monto));
    const tTarjeta = tarjeta ? tarjeta.ars + tarjeta.usdEnPesos : 0;
    const tAhorro = sum(ahorro.map((p) => p.monto));
    const tGastos = sum(gastos.map((p) => p.monto));
    const comprometido = tFijos + tDeudas + tTarjeta + tAhorro + tGastos;
    const libre = ingreso - comprometido;

    // Gastos que se van cargando. Si un gasto va "para" algo planeado (ej. Regalos),
    // sale de ese presupuesto y solo resta lo que se pase. El resto resta de lo libre.
    const cargados = (datos.gastos || []).filter((g) => g.fecha && g.fecha.startsWith(mes));
    const presupuestos = gastos.map((p) => {
      const usado = sum(cargados.filter((g) => g.para === p.nombre).map((g) => g.monto));
      return { nombre: p.nombre, monto: p.monto, usado };
    });
    const nombresPlan = new Set(gastos.map((p) => p.nombre));
    const sueltos = cargados.filter((g) => !nombresPlan.has(g.para));
    const exceso = sum(presupuestos.map((p) => Math.max(0, p.usado - p.monto)));
    const gastado = sum(sueltos.map((g) => g.monto)) + exceso;
    const queda = libre - gastado;

    return {
      mes, sueldo, extras, ingreso,
      fijos, tFijos, deudas, tDeudas, tarjeta, tTarjeta,
      ahorro, tAhorro, gastos, tGastos, delColchon,
      comprometido, libre, cargados, presupuestos, sueltos, gastado, queda,
      // Sin dólar cargado, los USD de la tarjeta quedan aparte y no se restan.
      usdSinConvertir: tarjeta && tarjeta.usd && !datos.dolar ? tarjeta.usd : 0,
    };
  }

  function rangoMeses(datos, desde, cantidad) {
    return Array.from({ length: cantidad }, (_, i) => addMonths(desde, i));
  }

  const api = { addMonths, vigente, fijosDelMes, deudasDelMes, tarjetaDelMes, resumenMes, rangoMeses };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Finanzas = api;
})(this);
