// Semana 4.1 (Yesi Nutri, diciembre 2026) adaptada a low FODMAP. Solo para ella.
// Sin yogur, sin banana y sin harinas. Sin ajo ni cebolla, lácteos deslactosados,
// frutas low FODMAP (nada de manzana, durazno ni cerezas) y proteína agregada donde faltaba.
// En el PDF sábado y domingo dicen 19/12 y 20/12: son el 26 y el 27.
// "Infusión con leche" = 100 cc de leche descremada deslactosada. "Caldo" = caldo casero.

const SEMANA_41 = [
  {
    id: "lun", corto: "Lun", nombre: "Lunes 21", especial: "Día especial frutas, verduras, arroz y pollo o pescado", objetivo: "Logré la especial",
    comidas: [
      ["Infusión + 2 rodajas de ananá asado con canela + 5 almendras"],
      ["5 tomates cherry + líquido"],
      ["Caldo + ensalada con arroz (150 g cocido) y 120 g de pollo a la plancha o 1 lata de atún + gelatina light"],
      ["1 mandarina + infusión"],
      ["Infusión + 10 frutillas con canela + 5 almendras"],
      ["Chips de zanahoria"],
      ["Caldo + wok de arroz con verduras y 120 g de pollo o merluza + gelatina light"],
    ],
  },
  {
    id: "mar", corto: "Mar", nombre: "Martes 22", especial: "", objetivo: "6/6 sin picoteos",
    comidas: [
      ["Café con leche + 1 rebanada de pan de salvado de avena en 8 + queso untable + mermelada light (o canela y edulcorante)"],
      ["10 almendras + líquido"],
      ["Caldo + rolls de lomo con verduras (120 g) + ensalada + 1 kiwi"],
      ["30 g de queso por salud + 5 frutillas"],
      ["Café con leche + 1 rebanada de pan de salvado + queso untable + 1 feta de jamón"],
      ["1 paquete chico de gomitas comunes (sin polioles)"],
      ["Caldo + pizza capresse de tomate (1 huevo + 1 clara) con 100 g de pollo desmenuzado arriba + ensalada + 10 frutillas"],
    ],
  },
  {
    id: "mie", corto: "Mié", nombre: "Miércoles 23", especial: "Día especial frutas, verduras y pollo", objetivo: "3x3",
    comidas: [
      ["Infusión sola + la mitad de la ensalada de frutas (kiwi, frutillas y ananá)"],
      ["5 tomates cherry + líquido"],
      ["Caldo + cazuela de pollo (120 g) + gelatina light"],
      ["10 almendras + infusión"],
      ["Infusión sola + la otra mitad de la ensalada de frutas"],
      ["Chips de zanahoria"],
      ["Caldo + pollo al limón (120 g) + puré de zanahoria + ensalada + helado de agua o gelatina"],
    ],
  },
  {
    id: "jue", corto: "Jue", nombre: "Jueves 24 · Nochebuena", especial: "Nochebuena", objetivo: "Disfrutar de las pequeñas cosas",
    comidas: [
      ["Café con leche + ½ tortilla de salvado salada (cherry y aceitunas)"],
      ["10 almendras + líquido"],
      ["Caldo + ensalada + omelette de espinaca y zapallito (2 huevos) relleno con 100 g de pollo y queso untable + 1 naranja"],
      ["1 feta de jamón y 1 de queso"],
      ["Café con leche + ½ tortilla de salvado"],
      ["5 tomates cherry"],
      ["Cena de Nochebuena: el plato principal siempre con carne, pollo o pescado (120 g). Entrada, postre, mesa dulce y brindis: elegí lo que más te gusta (mirá la guía)"],
    ],
  },
  {
    id: "vie", corto: "Vie", nombre: "Viernes 25 · Navidad", especial: "Navidad", objetivo: "10.000 pasos",
    comidas: [
      ["Licuado de 10 frutillas con 100 cc de leche deslactosada + 30 g de queso"],
      ["Huevo relleno sin ajo + líquido"],
      ["Almuerzo de Navidad: el plato principal siempre con carne, pollo o pescado (120 g). Lo demás, elegí lo que más te gusta y dejá el resto para otro día (mirá la guía)"],
      ["10 almendras + infusión"],
      ["Infusión + ensalada de frutas (kiwi, frutillas y ananá)"],
      ["Chips de zanahoria"],
      ["Caldo + pollo al limón (120 g) + puré de zanahoria + ensalada + helado de agua o gelatina"],
    ],
  },
  {
    id: "sab", corto: "Sáb", nombre: "Sábado 26", especial: "", objetivo: "6 comidas + 10.000 pasos",
    comidas: [
      ["Café con leche + 1 rebanada de pan de salvado en 8 + queso untable + mermelada light (o canela)"],
      ["1 naranja + líquido"],
      ["Caldo + 2 milanesas de zucchini con queso + 120 g de pollo a la plancha (o 1 lata de atún en la ensalada) + ensalada + 1 kiwi"],
      ["Crema moka + infusión"],
      ["Mini tarta de frutillas y chocolate sin harina"],
      ["1 feta de jamón y 1 de queso"],
      ["Hamburguesa de carne completa (120 g) en pan de leche + chips de verduras + helado de agua o gelatina"],
    ],
  },
  {
    id: "dom", corto: "Dom", nombre: "Domingo 27", especial: "", objetivo: "6 comidas + 10.000 pasos",
    comidas: [
      ["Café con leche + 1 rebanada de pan de salvado en 8 + queso untable + mermelada light (o canela)"],
      ["Pudding de chía con leche deslactosada"],
      ["Caldo + ensalada + 2 canelones de jamón y queso con espinaca y boloñesa (120 g de carne) + 10 frutillas"],
      ["10 almendras + líquido"],
      ["Licuado de frutillas o ananá + pan de salvado con queso untable, tomate, albahaca y aceitunas"],
      ["1 golosina light sin polioles"],
      ["Caldo + 3 muffins de verdura al microondas + 100 g de pollo o merluza + ensalada + cortado"],
    ],
  },
];

const GUIA_FIESTAS = {
  titulo: "Guía para la mesa de las fiestas",
  ingredientes: [
    "Plato principal, siempre con proteína (120 g): pollo, cerdo, peceto, vitel toné, lengua, pescado, carnes al horno o a la parrilla",
    "Entradas aptas: tomates rellenos de atún, huevos rellenos, matambre, arrollados de jamón y queso, ensaladas sin cebolla",
    "Ensalada rusa: mejor sin arvejas (papa, zanahoria y huevo están bien)",
    "Postre y mesa dulce: frutillas, ananá, uvas (1 taza), gelatina, almendras y nueces (unas 10), maní con chocolate",
    "Brindis: 1 copa de espumante o vino. Mejor que la sidra, que es de manzana",
  ],
  pasos: [
    "Usá plato de postre: servite una vez y elegí lo que más te gusta.",
    "Evitá lo que más te inflama: pan dulce, budines y pan común (trigo y frutas secas), turrón con miel, cebolla y ajo crudos, arvejas, manzana, durazno, cerezas y sandía.",
    "Comé despacio y alterná cada copa con un vaso de agua.",
    "Si te pasás, no compenses ni te saltees comidas al otro día: seguí el plan como está.",
  ],
  nota: "No es un examen: la idea de la nutri es elegir a conciencia y disfrutar sin culpa. Esta guía solo marca qué te puede caer mal por el SIBO.",
};

const RECETAS_41 = {
  "lun-2": {
    titulo: "Ensalada con arroz",
    ingredientes: [
      "150 g de arroz cocido (45 g crudo): una taza chica",
      "Lechuga, morrón rehogado, zanahoria rallada, tomate y orégano",
      "O espinaca o acelga en lugar de la lechuga",
      "Limón y sal (sin aceite)",
    ],
    pasos: [
      "Herví el arroz y dejalo enfriar.",
      "Cociná 120 g de pollo a la plancha con limón y sal, y cortalo en tiras (o usá 1 lata de atún al natural).",
      "Mezclá todo con las verduras y aliñá con limón y sal.",
    ],
    nota: "Le sumé pollo o atún, así que el día especial queda de frutas, verduras, arroz y pollo o pescado. Sin queso ni huevo.",
  },
  "lun-6": {
    titulo: "Wok de arroz",
    ingredientes: [
      "150 g de arroz cocido",
      "120 g de pechuga en tiras o filet de merluza en cubos",
      "Morrones de colores y zanahoria en tiras finas",
      "Berenjena en tiras (si no tenés: zucchini)",
      "Brotes de soja y champiñones de lata enjuagados",
      "1 cda de salsa de soja y semillas",
      "Opcional: repollo blanco rallado (½ taza)",
    ],
    pasos: [
      "Dorá primero el pollo (o la merluza, con cuidado para que no se rompa) y reservalo.",
      "Saltá con rocío vegetal los morrones y la zanahoria.",
      "Sumá la berenjena o el zucchini. A mitad de cocción, la salsa de soja (poca, tiene mucha sal).",
      "Al final, los brotes, los champiñones y las semillas.",
      "Agregá el arroz y el pollo o el pescado cuando las verduras estén crujientes.",
    ],
    nota: "Sin queso ni huevo. La salsa de soja es apta low FODMAP.",
  },
  "mar-0": {
    titulo: "Pan de salvado de avena",
    ingredientes: ["3 huevos", "300 g de salvado de avena", "3 cdas de queso crema", "1 cda de polvo de hornear", "Casi 1 vaso de agua", "Semillas para arriba (opcional)"],
    pasos: [
      "Mezclá todo y volcalo en una budinera.",
      "Freidora de aire a 160 °C, 30 a 40 minutos (u horno medio). Revisá la cocción antes de sacarlo.",
      "Dejalo enfriar, cortalo en rebanadas y freezalo.",
    ],
    nota: "Rinde un pan de unos 750 g. La nutri no lo cuenta como harina por la fibra. Para tu panza: 1 rebanada por comida, no más.",
  },
  "mar-2": {
    titulo: "Rolls de lomo con verduras",
    ingredientes: [
      "120 g de lomo en fetas finas",
      "Tiras de morrón rojo y verde (sin cebolla)",
      "Romero, sal y pimienta",
      "Guarnición: flores de brócoli y zanahoria hervidas, o lechuga (sin apio)",
    ],
    pasos: [
      "Salpimentá las fetas de lomo, rellenalas con los morrones y enrollalas.",
      "Condimentá con romero y llevalas al grill o a la plancha hasta que estén doradas.",
    ],
    nota: "Opción fácil: lomo a la plancha + ensalada.",
  },
  "mar-6": {
    titulo: "Pizza capresse de tomate",
    ingredientes: [
      "1 tomate en rodajas",
      "1 huevo + 1 clara, perejil, sal y pimienta",
      "1 feta de queso o 30 g de mozzarella light",
      "Orégano y 2 aceitunas picadas",
      "100 g de pollo cocido desmenuzado (sobra del mediodía o hecho a la plancha)",
      "Ensalada de rúcula, lechuga y espinaca",
    ],
    pasos: [
      "Cociná las rodajas de tomate en una sartén redonda, formando un círculo.",
      "Batí el huevo con la clara y los condimentos, y volcalo sobre los tomates cuando estén bien cocidos.",
      "Poné el pollo desmenuzado, el queso y el orégano, tapá, y cuando se derrita sacala del fuego. Terminá con las aceitunas.",
    ],
    nota: "No lleva harina: la base es de tomate y huevo.",
  },
  "mie-2": {
    titulo: "Cazuela de pollo",
    ingredientes: [
      "120 g de suprema en cubos",
      "La parte verde de 2 puerros (en vez del ½ kilo de cebolla)",
      "½ morrón rojo, ½ verde, 1 zanahoria y berenjena en cubos",
      "1 cdita de aceite de ajo (en vez de los dientes de ajo)",
      "2 hojas de laurel, pimienta y sal",
      "Opcional: un chorrito de vino blanco",
      "Caldo casero",
    ],
    pasos: [
      "Dorá el pollo en una cacerola con rocío vegetal, el aceite de ajo y el laurel, unos 10 minutos.",
      "Sumá el puerro, los morrones y la zanahoria, y rehogá.",
      "Agregá la berenjena y el vino si usás, salpimentá y cociná 20 minutos a fuego mínimo.",
      "Si se seca, agregá caldo de a poco. Decorá con albahaca.",
    ],
    nota: "Saqué la cebolla y las arvejas (altas en FODMAP). Si sobra, es para otro día. Opción fácil: pollo hervido o a la plancha + ensalada.",
  },
  "mie-6": {
    titulo: "Pollo al limón con puré de zanahoria",
    ingredientes: ["120 g de pechuga en cubitos", "Jugo de 1 limón y romero", "3 zanahorias", "Ensalada verde"],
    pasos: [
      "Cociná el pollo en sartén. A mitad de cocción, sumá el jugo de limón y el romero.",
      "Herví las zanahorias y pisalas con sal y nuez moscada.",
      "Serví con la ensalada.",
    ],
    nota: "Día especial: sin leche ni manteca en el puré. Opción fácil: pollo a la plancha + ensalada.",
  },
  "jue-0": {
    titulo: "Tortilla de salvado salada",
    ingredientes: ["2 cdas de salvado de avena", "1 huevo", "Sal, tomates cherry y aceitunas en rodajas"],
    pasos: ["Mezclá todo.", "Cociná en sartén antiadherente tapada a fuego bajo, 2 a 3 minutos de cada lado.", "Comé la mitad en el desayuno y guardá la otra para la merienda."],
    nota: "Sin edulcorante ni yogur: la hice en versión salada.",
  },
  "jue-2": {
    titulo: "Omelette de espinaca y zapallito",
    ingredientes: ["2 huevos", "Espinaca y zapallito rallado y escurrido", "100 g de pollo cocido desmenuzado", "1 cda de queso untable", "Sal, pimienta y nuez moscada"],
    pasos: [
      "Saltá las verduras 3 minutos con rocío vegetal.",
      "Volcá los huevos batidos encima y cociná a fuego bajo.",
      "Antes de doblar, poné el pollo y el queso untable.",
    ],
  },
  "jue-6": GUIA_FIESTAS,
  "vie-2": GUIA_FIESTAS,
  "vie-6": {
    titulo: "Pollo al limón con puré de zanahoria",
    ingredientes: ["120 g de pechuga en cubitos", "Jugo de 1 limón y romero", "3 zanahorias", "Ensalada verde"],
    pasos: [
      "Cociná el pollo en sartén. A mitad de cocción, sumá el jugo de limón y el romero.",
      "Herví las zanahorias y pisalas con sal y nuez moscada.",
    ],
    nota: "Cena liviana después del almuerzo de Navidad.",
  },
  "sab-2": {
    titulo: "Milanesas de zucchini con queso",
    ingredientes: [
      "1 zucchini grande (o berenjena) en rodajas de 1 cm",
      "1 huevo con sal, pimienta y perejil (sin ajo)",
      "Salvado de avena mezclado con queso rallado, en vez de polenta o pan rallado",
      "1 feta de queso magro por rodaja",
      "120 g de pechuga a la plancha, o 1 lata de atún al natural para la ensalada",
    ],
    pasos: [
      "Cociná las rodajas 2 minutos en el microondas, tapadas, con 2 cdas de agua, y escurrilas.",
      "Pasalas por el huevo y después por el salvado con queso.",
      "Horno a 200 °C sobre placa con rocío, hasta que estén doradas.",
      "Poné el queso encima y volvé al horno hasta que se derrita.",
    ],
    nota: "Le sumé pollo o atún porque las milanesas de verdura solas tienen poca proteína.",
  },
  "sab-4": {
    titulo: "Mini tarta de frutillas y chocolate",
    ingredientes: ["8 frutillas en cubos", "2 cdas de queso untable", "1 huevo", "Edulcorante", "Chips de chocolate amargo (1 cda)"],
    pasos: [
      "Mezclá las frutillas, el queso untable, el huevo y el edulcorante.",
      "Volcá en tarteletas individuales y poné los chips de chocolate arriba.",
      "Horno hasta que el huevo cuaje.",
    ],
    nota: "En el PDF es de manzana con yogur: cambié la manzana por frutillas y el yogur por queso untable.",
  },
  "sab-6": {
    titulo: "Hamburguesa completa en pan de leche",
    ingredientes: [
      "120 g de carne picada magra + 1 huevo",
      "Morrón picado fino, perejil y lo verde del verdeo (sin ajo)",
      "Pan de leche: 6 cdas de leche en polvo deslactosada, 1 huevo, 1 zucchini rallado y escurrido, polvo de hornear y pimentón ahumado (salen 3)",
      "Para armar: tomate, lechuga, 2 aceitunas, morrón, champiñones de lata y queso untable",
      "Chips de verduras: zanahoria y zapallo en láminas finas al horno",
    ],
    pasos: [
      "Procesá la carne con el huevo y los condimentos y formá la hamburguesa. Cociná en sartén.",
      "Para el pan, mezclá todo y horneá 20 minutos (o freidora de aire 10 minutos).",
      "Armá la hamburguesa con las verduras y el queso untable.",
    ],
    nota: "Saqué el ajo y la cebolla caramelizada. El pan de leche no tiene harina. Opción fácil: lomo grillado + ensalada.",
  },
  "dom-1": {
    titulo: "Pudding de chía",
    ingredientes: ["2 cdas de semillas de chía", "100 cc de leche deslactosada", "Edulcorante y canela"],
    pasos: ["Mezclá todo la noche anterior y dejalo en la heladera."],
    nota: "Reemplaza al yogur con pudding.",
  },
  "dom-2": {
    titulo: "Canelones de jamón y queso con boloñesa",
    ingredientes: [
      "Boloñesa: 120 g de carne picada, puré de tomate, morrón, zanahoria rallada, laurel y aceite de ajo (sin cebolla ni ajo)",
      "Para 2 canelones: 2 fetas de jamón y 2 de queso",
      "Relleno: 2 cdas de ricota, espinaca cocida, nuez moscada, sal y pimienta",
      "20 g de queso por salud rallado",
    ],
    pasos: [
      "Cociná la carne con las verduras, el puré de tomate y el laurel hasta que espese.",
      "Poné una feta de queso sobre cada feta de jamón, el relleno de ricota y espinaca, y enrollá.",
      "En una fuente: salsa, los canelones y más salsa encima. Rallá el queso arriba.",
      "Horno hasta que gratine.",
    ],
    nota: "La ricota es apta en poca cantidad (2 cdas). Opción fácil: cuadril a la parrilla + ensalada.",
  },
  "dom-6": {
    titulo: "Muffins de verdura al microondas",
    ingredientes: [
      "Zucchini rallado, flores de brócoli cocidas o lo verde del puerro",
      "1 cda de queso untable",
      "1 huevo + 2 claras",
      "Condimentos. Si queda chirlo, 1 cda de salvado de avena",
      "100 g de pechuga o filet de merluza a la plancha",
    ],
    pasos: [
      "Escurrí muy bien la verdura y mezclala con el queso untable, el huevo, las claras y los condimentos.",
      "Repartí en 3 recipientes aptos para microondas.",
      "Microondas 1 minuto y medio cada uno, de a uno.",
      "Cociná el pollo o la merluza a la plancha con limón y servilo con los muffins y la ensalada.",
    ],
    nota: "Opción fácil: ensalada con pollo o huevo a la plancha.",
  },
};

SEMANAS.unshift({
  id: "semana-4-1",
  nombre: "Semana 4.1 (fiestas)",
  dias: SEMANA_41,
  personas: [0], // solo ella
  recetas: RECETAS_41,
  entreno: {
    toma: 4,
    merienda: [
      {
        // Lunes es día de frutas, verduras y arroz: sin huevo ni lácteos.
        lun: "Infusión + 2 tortitas de arroz con 5 frutillas en rodajas + 5 almendras",
        // Miércoles es día de frutas, verduras y pollo.
        mie: "Infusión sola + la otra mitad de la ensalada de frutas + 100 g de pollo frío desmenuzado con cherrys",
        jue: "Café con leche + tortilla de salvado entera (2 cdas de salvado, 1 huevo y 1 clara) + 1 feta de jamón",
      },
    ],
  },
  pesos: [{ ini: null, fin: null }],
});
