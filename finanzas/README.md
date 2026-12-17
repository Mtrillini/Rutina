# Finanzas

Solapa para ver cuánto queda libre cada mes después de fijos, deudas, tarjeta y ahorro.

**Los montos reales no van en este repo** (es público y se publica con GitHub Pages).
Viven en el repo privado `Mtrillini/rutina-datos`, en `finanzas.json`. La solapa lo lee con un
token de GitHub de solo lectura para ese repo, que se pega una vez por dispositivo y queda en el
navegador. Lo último leído también queda en el dispositivo, para verlo sin conexión.
Claude actualiza `finanzas.json` con un commit cada vez que hay un cambio.

### Token (una vez por dispositivo)

GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.
Repository access: *Only select repositories* → `rutina-datos`. Permissions → Repository → Contents: *Read-only*.
Copiar el token y pegarlo en la solapa, en "Conectar con GitHub".

Para cargar gastos y aumentos desde la solapa, el token necesita Contents en *Read and write*
(solo para `rutina-datos`). Cada carga es un commit en `rutina-datos`.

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
  "historial": [{ "fecha": "2027-01-05", "texto": "Subió la luz" }]
}
```

- **sueldo** y **fijos[].montos**: historial; vale el último `desde` que ya empezó. Un aumento es una línea nueva, así quedan los meses anteriores como estaban.
- **fijos[].hasta**: opcional, último mes en que se paga.
- **sueldo** de un mes es el que se cobra a fin del mes anterior y se gasta en ese mes.
- **tarjeta.pagos**: el resumen que se paga ese mes. Si un mes no tiene pago cargado, se cuentan solo las `cuotas` que vencen.
- **dolar**: opcional. Si está, los USD de la tarjeta se pasan a pesos y se restan; si no, se muestran aparte.
- **gastos**: lo que se va gastando, cargado desde la solapa. Con `para`, sale del gasto planeado con ese nombre en el mismo mes y solo resta lo que se pase; sin `para`, resta de lo libre.
- **plan**: movimientos de un mes. `tipo` es `gasto` (por defecto), `ahorro` o `ingreso`. Un gasto con `"de": "colchon"` se muestra pero no se resta del mes.

Las cuentas están en `calc.js` (sin DOM, se puede probar con Node) y la pantalla en `app.js`.
