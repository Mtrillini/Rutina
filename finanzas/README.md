# Finanzas

Solapa para ver cuánto queda libre cada mes después de fijos, deudas, tarjeta y ahorro.

**Los montos reales no van en este repo** (es público y se publica con GitHub Pages).
Viven en Supabase, en la tabla `datos`, en la fila con `solapa = 'finanzas'` (el contenido es el
JSON de abajo). Las reglas de la tabla dejan ver y cambiar solo la fila propia, así que hay que
entrar con la cuenta (botón "Entrar", arriba a la derecha, de `../db.js`). Lo último leído también queda en el
dispositivo, para verlo sin conexión. Claude actualiza esa fila con el conector de Supabase, y
desde la solapa se pueden cargar gastos y aumentos.

## Formato de los datos

Los meses van como `"AAAA-MM"` y las fechas como `"AAAA-MM-DD"`. Los montos de este ejemplo son inventados.

```json
{
  "version": 1,
  "actualizado": "2027-01-05",
  "dolar": 1400,
  "sueldo": [{ "desde": "2027-01", "neto": 1000000 }],
  "fijos": [
    { "nombre": "Luz", "dia": 10, "montos": [
      { "desde": "2027-01", "monto": 50000 },
      { "desde": "2027-03", "monto": 60000 }
    ]}
  ],
  "deudas": [
    { "nombre": "Préstamo", "nota": "Texto libre", "cuotas": [{ "mes": "2027-01", "monto": 100000 }] }
  ],
  "tarjeta": {
    "nombre": "Visa", "cierre": "2027-01-28", "vencimiento": "2027-02-08",
    "pagos": [{ "mes": "2027-02", "ars": 200000, "usd": 50, "estimado": true }],
    "cuotas": [{ "mes": "2027-03", "monto": 40000 }]
  },
  "ahorro": [{ "nombre": "Colchón", "lugar": "Banco", "saldo": 100000, "tasa": 20, "meta": 500000 }],
  "plan": [
    { "mes": "2027-01", "tipo": "ingreso", "nombre": "Extra", "monto": 30000 },
    { "mes": "2027-01", "tipo": "ahorro", "nombre": "Ahorro", "monto": 20000 },
    { "mes": "2027-01", "nombre": "Médico", "monto": 15000, "fecha": "2027-01-13", "de": "colchon" }
  ],
  "gastos": [{ "id": "abc123", "fecha": "2027-01-04", "nombre": "Médico", "monto": 15000, "para": "Médico" }],
  "historial": [{ "fecha": "2027-01-05", "texto": "Subió la luz" }],
  "resumen": {
    "2027-01": {
      "cobrado": [{ "nombre": "Sueldo", "monto": 1000000 }],
      "gastado": [{ "nombre": "Luz", "monto": 50000, "fecha": "2027-01-10", "nota": "Texto libre" }],
      "total_cobrado": 1000000, "total_gastado": 50000, "queda": 950000
    }
  }
}
```

- **sueldo** y **fijos[].montos**: historial; vale el último `desde` que ya empezó. Un aumento es una línea nueva, así quedan los meses anteriores como estaban.
- **fijos[].hasta**: opcional, último mes en que se paga.
- **deudas[].total** y **cuotas[].nro**: opcionales, para cuando ya se pagaron cuotas que no están cargadas (ej. `"total": 4` y `"nro": 3` muestra "Cuota 3 de 4"). Sin ellos se numera según la lista. Con `"pagada": "2026-12-30"` la cuota sale del total de la deuda, pero sigue restando de lo libre de su mes.
- **sueldo** de un mes es el que se cobra a fin del mes anterior y se gasta en ese mes.
- **tarjeta.pagos**: el resumen que se paga ese mes. Si un mes no tiene pago cargado, se cuentan solo las `cuotas` que vencen.
- **dolar**: opcional. Si está, los USD de la tarjeta se pasan a pesos y se restan; si no, se muestran aparte.
- **gastos**: lo que se va gastando, cargado desde la solapa. Con `para`, sale del gasto planeado con ese nombre en el mismo mes y solo resta lo que se pase; sin `para`, resta de lo libre.
- **resumen**: opcional, por mes. Si el mes elegido tiene uno, la solapa muestra una tarjeta con el total cobrado y el total gastado (cada uno con su detalle desplegable) y lo que queda. `fecha` y `nota` son opcionales. Si faltan los totales, se suman las listas. La solapa solo lo lee: al cargar un gasto o un aumento se guarda sin tocarlo.
- **plan**: movimientos de un mes. `tipo` es `gasto` (por defecto), `ahorro` o `ingreso`. Un gasto con `"de": "colchon"` se muestra pero no se resta del mes.

Las cuentas están en `calc.js` (sin DOM, se puede probar con Node) y la pantalla en `app.js`.
