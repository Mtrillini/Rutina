// Plan Semana 3 (Yesi Nutri) adaptado low FODMAP para SIBO.
// Cada comida tiene la versión de ella y la de él.
// "Infusión con leche" = 100 cc de leche descremada deslactosada.
// "Caldo" = caldo casero sin cebolla ni ajo.

const TOMAS = ["Desayuno", "Colación 1", "Almuerzo", "Colación 2", "Merienda", "Colación 3", "Cena"];

const SEMANA_3 = [
  {
    id: "lun", corto: "Lun", nombre: "Lunes", especial: "Día especial sin harinas", objetivo: "6/6 sin harinas",
    comidas: [
      ["Infusión con leche + huevo revuelto + 1/8 palta + tomate",
       "Infusión con leche + 2 huevos y 1 clara revueltos + 1/8 palta + tomate"],
      ["30 g de queso al microondas con orégano (o snack de puerro, solo la parte verde)",
       "60 g de queso al microondas con orégano"],
      ["Caldo + mini matambre + ensalada + 1 mandarina",
       "Caldo + doble porción de matambre + 1 papa al horno + ensalada + 1 mandarina"],
      ["Crema moka", "Crema moka"],
      ["Licuado de frutillas + dona de chocolate sin harina",
       "Licuado de frutillas + 3 donas medianas sin harina"],
      ["5 tomates cherry", "5 tomates cherry + 1 huevo duro"],
      ["Caldo + 2 tartitas sin harina + ensalada + 2 kiwis",
       "Caldo + 3 tartitas sin harina + 1 taza de arroz + ensalada + 2 kiwis"],
    ],
  },
  {
    id: "mar", corto: "Mar", nombre: "Martes", especial: "", objetivo: "Registro",
    comidas: [
      ["Infusión con leche + 1 rebanada de pan sin TACC en 8 + queso untable + mermelada de frutilla",
       "Infusión con leche + 2 rebanadas de pan sin TACC + queso untable + mermelada de frutilla"],
      ["30 g de queso por salud", "60 g de queso por salud"],
      ["Caldo + milanesa de pollo al horno (150 g) + ensalada + naranja",
       "Caldo + milanesa de pollo al horno (250 g) + puré de papa o 1 taza de arroz + ensalada + naranja"],
      ["Yogur deslactosado con chía + 5 frutillas", "2 yogures deslactosados con chía + 5 frutillas"],
      ["Infusión con leche + 1 rebanada de pan + queso + 1/8 palta + tomate",
       "Infusión con leche + 2 rebanadas de pan + queso + 1 huevo + 1/8 palta + tomate"],
      ["1 golosina de menos de 100 kcal sin polioles", "1 golosina de menos de 100 kcal sin polioles"],
      ["Caldo + 4 palitos de pollo con dips + ensalada + 1 mandarina",
       "Caldo + 6 palitos de pollo con dips + 1 papa + ensalada + 1 mandarina"],
    ],
  },
  {
    id: "mie", corto: "Mié", nombre: "Miércoles", especial: "Día especial frutas + verduras + pollo", objetivo: "3x3",
    comidas: [
      ["Infusión + 1 naranja + 1 huevo duro", "Infusión + 1 naranja + 2 huevos duros + 1 rebanada de pan"],
      ["5 tomates cherry", "5 tomates cherry + 30 g de queso"],
      ["Caldo + 120 g de pollo o pescado + ensalada + 10 frutillas + helado de agua",
       "Caldo + 250 g de pollo + 1 papa + ensalada + 10 frutillas + helado de agua"],
      ["10 almendras o nueces", "20 almendras o nueces"],
      ["Infusión + 2 kiwis", "Infusión + 2 kiwis + yogur deslactosado"],
      ["1/8 palta con sal y limón", "1/8 palta con sal y limón"],
      ["Caldo + 120 g de pollo + verduras asadas + 1 taza de ananá + té de menta o verde",
       "Caldo + 250 g de pollo + 1 taza de arroz + verduras asadas + 1 taza de ananá + té"],
    ],
  },
  {
    id: "jue", corto: "Jue", nombre: "Jueves", especial: "", objetivo: "Sin picoteos",
    comidas: [
      ["Infusión con leche + 1 rebanada de pan + queso untable + mermelada",
       "Infusión con leche + 2 rebanadas de pan + queso untable + mermelada"],
      ["1 huevo duro", "2 huevos duros"],
      ["Caldo + lomo (o merluza) con salsa casera + ensalada + puré de cabutia + 1 taza de arándanos",
       "Caldo + 250 g de lomo con salsa casera + puré de papa + ensalada + 1 taza de arándanos"],
      ["Yogur deslactosado con chía", "2 yogures deslactosados con chía"],
      ["Infusión con leche + banana abrigada en salvado de avena",
       "Infusión con leche + banana abrigada + 1 rebanada de pan con queso"],
      ["Pipas (2 cucharadas)", "Pipas (2 cucharadas)"],
      ["Caldo + arrollado de acelga + ensalada + 1 mandarina",
       "Caldo + doble porción de arrollado de acelga + ensalada + 1 mandarina"],
    ],
  },
  {
    id: "vie", corto: "Vie", nombre: "Viernes", especial: "Día especial proteínas y hoja verde", objetivo: "14.000 pasos",
    comidas: [
      ["Infusión con leche + 1 feta de jamón + 1 feta de queso en 8",
       "Infusión con leche + 2 fetas de jamón + 2 de queso + 1 huevo"],
      ["Yogur firme deslactosado", "2 yogures firmes deslactosados"],
      ["Caldo + pollo a la mostaza + ensalada de rúcula + helado de agua",
       "Caldo + 250 g de pollo a la mostaza + ensalada de rúcula + helado de agua"],
      ["Postre o flan deslactosado light", "Postre o flan deslactosado light"],
      ["Infusión con leche + 1 feta de jamón + 1 feta de queso",
       "Infusión con leche + 2 fetas de jamón + 2 de queso"],
      ["1 huevo duro", "2 huevos duros"],
      ["Caldo + sándwich de lomo en pan nube + té verde o de menta",
       "Caldo + 2 sándwiches de lomo en pan nube (200 g) + té"],
    ],
  },
  {
    id: "sab", corto: "Sáb", nombre: "Sábado", especial: "", objetivo: "6 comidas",
    comidas: [
      ["Infusión con leche + 1 rebanada de pan de masa madre en 8",
       "Infusión con leche + 2 rebanadas de pan de masa madre + queso"],
      ["10 almendras + líquido", "20 almendras + líquido"],
      ["Caldo + 2 muffins de brócoli + ensalada + naranja",
       "Caldo + 3 muffins de brócoli + 200 g de pollo + ensalada + naranja"],
      ["Mousse de chocolate casera", "Mousse de chocolate casera"],
      ["Infusión con leche + algo sin harinas (pan nube con queso, tartita)",
       "Infusión con leche + doble porción sin harinas"],
      ["2 pinchos capresse", "4 pinchos capresse"],
      ["Caldo + 2 porciones de pizza (o pizza de atún) + ensalada + ensalada de frutas low FODMAP",
       "Caldo + 3 porciones de pizza + ensalada + ensalada de frutas low FODMAP"],
    ],
  },
  {
    id: "dom", corto: "Dom", nombre: "Domingo", especial: "", objetivo: "Reto de pasos",
    comidas: [
      ["Ensalada de frutas (kiwi, frutilla, naranja) con yogur deslactosado + 10 almendras",
       "Ensalada de frutas con yogur deslactosado + 10 almendras + 2 huevos revueltos"],
      ["1 huevo duro", "2 huevos duros"],
      ["Caldo + muslo a la parrilla sin piel (o pescado) + verduras asadas + ensalada + helado de agua",
       "Caldo + 2 muslos a la parrilla + 1 papa + verduras asadas + ensalada + helado de agua"],
      ["Mousse de chocolate casera", "Mousse de chocolate casera"],
      ["Infusión con leche + alfajor brownie (Team dulce) o tostado nube (Team salado)",
       "Infusión con leche + 2 alfajores brownie o 2 tostados nube"],
      ["1 paquete de gomitas comunes", "1 paquete de gomitas comunes"],
      ["Caldo + 2 wraps de huevo con verduras y pesto sin ajo + 1 mandarina",
       "Caldo + 3 wraps de huevo con verduras y pesto sin ajo + 1 mandarina"],
    ],
  },
];

// Para sumar una semana nueva: copiá el bloque SEMANA_3, cambiale el nombre
// (por ejemplo SEMANA_4) y agregala al principio de SEMANAS.
const SEMANAS = [
  {
    id: "semana-3", nombre: "Semana 3", dias: SEMANA_3,
    // Pesaje de ella: lunes 7/12 y domingo 13/12. Él no se pesó.
    pesos: [{ ini: 56.7, fin: 58.3 }, { ini: null, fin: null }],
    // Cierre anotado el domingo 13/12 a partir del resumen copiado de la app.
    cierre: [
      {
        hechas: 8, cambiadas: 9, salteadas: 24, sinAnotar: 8, objetivos: 0,
        notas: [
          "Martes: sin desayuno ni colaciones.",
          "Miércoles: desayuno de huevo duro y mate; colación con 3 galletitas dietéticas; merienda de entreno con pancake salado y salmón ahumado; cena de caldo de pescado, hamburguesa de salmón y batata.",
          "Jueves: salmas con queso; almuerzo de carne con barbacoa, puré de calabaza y cherrys; merienda de banana y turrón; cena de lasaña de zucchini con carne.",
          "Viernes: solo el almuerzo (lasaña de zucchini que sobró).",
          "Sábado y domingo: no se hizo ninguna comida del plan.",
        ],
      },
      {
        hechas: 0, cambiadas: 1, salteadas: 1, sinAnotar: 47, objetivos: 0,
        notas: ["Solo anotó el miércoles: 2 tostadas con 2 huevos y 2 fetas de jamón en el desayuno."],
      },
    ],
  },
];

// La semana que corre hoy: la más nueva que ya empezó. `desde` (AAAA-MM-DD, el lunes) permite cargar
// una semana antes de que empiece sin que tape a la actual. Sin `desde`, cuenta como empezada.
function semanaVigente() {
  const d = new Date();
  const hoy = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return SEMANAS.find((w) => !w.desde || w.desde <= hoy) || SEMANAS[0];
}

const REEMPLAZOS = [
  ["Manzana, durazno, cerezas", "Naranja, mandarina, 2 kiwis, 10 frutillas, uvas o arándanos"],
  ["Banana madura", "Banana firme, apenas amarilla"],
  ["1/4 palta", "1/8 palta (30 g)"],
  ["Ajo y cebolla", "Aceite de ajo colado, parte verde del verdeo y del puerro, ciboulette"],
  ["Caldo de sobre", "Caldo casero sin cebolla ni ajo"],
  ["Salsa barbacoa", "Tomate triturado + pimentón ahumado + mostaza + vinagre"],
  ["Pan de salvado o de lentejas", "Pan sin TACC, masa madre larga o pan nube"],
  ["Salvado de trigo", "Salvado de avena (máx. 2 cdas)"],
  ["Leche, yogur, postres", "Versión deslactosada"],
  ["Castañas de cajú, pistachos", "Nueces, maní o almendras (máx. 10)"],
  ["Hongos frescos", "Champiñones de lata o girgolas"],
  ["Kanikamas", "Atún, huevo o pollo"],
  ["Golosinas y mermeladas sin azúcar", "Sin polioles (sorbitol, maltitol, xilitol)"],
  ["Té de manzanilla", "Té verde, negro suave, menta o jengibre"],
];

// Días de entreno de cada uno. Ese día la merienda pasa a la versión de entreno
// (con pancakes Granger) y queda la merienda normal como opción si no fueron.
const ENTRENO = {
  dias: [
    ["mie", "jue"],        // Ella
    ["mar", "jue", "vie"], // Él
  ],
  toma: 4, // Merienda
  merienda: [
    // Ella: solo los salados (los keto tienen inulina y cajú, no van con SIBO).
    "Infusión con leche + pancakes salados de avena y quinoa (2 cdas, 25 g) con queso untable y 1 feta de jamón, o 1 huevo + tomate. La primera vez, media porción por la lactosa.",
    // Él: salados o keto.
    "Infusión con leche + pancakes salados (4 cdas, 50 g) o keto de vainilla (4 cdas, 50 g) + 2 huevos, o 2 fetas de jamón y queso.",
  ],
};
