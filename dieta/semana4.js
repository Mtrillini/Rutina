// Semana 4 (Yesi Nutri, Desc 9 2026) adaptada a low FODMAP. Solo para ella.
// Cambios contra el PDF: sin ajo ni cebolla, lácteos deslactosados, frutas low FODMAP
// (nada de manzana, durazno ni cerezas) y proteína agregada en las comidas que no tenían.
// "Infusión con leche" = 100 cc de leche descremada deslactosada. "Caldo" = caldo casero.

const SEMANA_4 = [
  {
    id: "lun", corto: "Lun", nombre: "Lunes", especial: "Día especial frutas, verduras, leche y huevo", objetivo: "3x3",
    comidas: [
      ["Infusión con leche + licuado de 5 frutillas, zanahoria y espinaca + 10 almendras + 1 huevo revuelto"],
      ["5 tomates cherry + 1 huevo duro"],
      ["Caldo + rolls de huevo rellenos de queso en hebras, rúcula, tomate y zanahoria + 1 kiwi"],
      ["10 frutillas"],
      ["Infusión con leche + yogur deslactosado + chips de banana firme con canela (½ banana)"],
      ["Tiras de zanahoria con dip de queso untable y verdeo"],
      ["Caldo + frittata de verduras al horno (2 huevos + 1 clara) + gelatina light"],
    ],
  },
  {
    id: "mar", corto: "Mar", nombre: "Martes", especial: "", objetivo: "Collage",
    comidas: [
      ["Infusión con leche + 2 rieras con queso untable, canela y edulcorante + 1 feta de queso"],
      ["Yogur deslactosado con chía (pudding)"],
      ["Caldo + ensalada de 5 componentes con 1 lata de atún al natural + gelatina light"],
      ["10 almendras + líquido"],
      ["Infusión con leche + 2 rieras con queso untable + 1 feta de jamón + tomate"],
      ["1 porción de gelatina light de frutilla"],
      ["Caldo + pan de carne relleno (120 g) + ensalada + 1 kiwi"],
    ],
  },
  {
    id: "mie", corto: "Mié", nombre: "Miércoles", especial: "Día especial HIPER: sin verduras, frutas ni harinas", objetivo: "3x3",
    comidas: [
      ["Infusión con leche + 1 pan de leche con queso untable"],
      ["Yogur bebible protein (deslactosado)"],
      ["Caldo colado + pollo cremoso al limón (120 g) con tortilla de 2 claras y queso + gelatina light"],
      ["Postre light deslactosado con copete de queso untable"],
      ["Milkshake: 100 cc de leche deslactosada + 1 yogur deslactosado + 2 cdas de gelatina"],
      ["Infusión con leche + 1 pan de leche con queso untable"],
      ["Caldo colado + rolls de jamón y queso + gelatina light"],
    ],
  },
  {
    id: "jue", corto: "Jue", nombre: "Jueves", especial: "", objetivo: "Sin picoteos",
    comidas: [
      ["Yogur protein deslactosado + 10 almendras + ½ banana firme"],
      ["1 huevo duro"],
      ["Caldo + medallones de atún y zanahoria con 20 g de queso fundido + ensalada + 1 kiwi"],
      ["10 almendras + líquido"],
      ["Postre de chía con leche deslactosada y cacao + 10 frutillas"],
      ["30 g de queso por salud en provoleta con orégano"],
      ["Caldo + milanesa de merluza al horno + puré de ½ papa + ensalada + ½ banana firme"],
    ],
  },
  {
    id: "vie", corto: "Vie", nombre: "Viernes", especial: "Día especial frutas, verduras, leche y pollo", objetivo: "3x3",
    comidas: [
      ["Infusión con leche + yogur deslactosado + ½ banana firme"],
      ["10 almendras"],
      ["Caldo + ensalada de 5 componentes con 120 g de pollo grillado + 1 kiwi"],
      ["Postre light deslactosado + líquido"],
      ["Licuado de 5 frutillas, zanahoria y espinaca + pan de pollo con verduras"],
      ["Café con leche deslactosada"],
      ["Caldo + pollo a la bolsa con verduras (120 g) + gelatina light"],
    ],
  },
  {
    id: "sab", corto: "Sáb", nombre: "Sábado", especial: "", objetivo: "6 comidas, máx. 2",
    comidas: [
      ["Infusión con leche + 2 rieras con queso untable, canela y edulcorante + 1 feta de queso"],
      ["10 almendras + líquido"],
      ["Caldo + arrollado a lo Carla con jamón y queso + ensalada + 5 frutillas"],
      ["Heladito casero de frutilla"],
      ["Licuado de ½ banana firme + pan de leche con queso untable, tomate y albahaca"],
      ["Huevo relleno sin ajo"],
      ["Caldo + 2 tartitas de papel de arroz con jamón y queso + ensalada + gelatina light"],
    ],
  },
  {
    id: "dom", corto: "Dom", nombre: "Domingo", especial: "", objetivo: "Reto de 24.000 pasos",
    comidas: [
      ["Infusión con leche + 2 rieras con queso untable, canela y edulcorante + 1 feta de queso"],
      ["1 feta de jamón y 1 de queso"],
      ["Caldo + hamburguesa casera de carne (120 g) a la parrilla con salsa criolla + verduras grilladas + ensalada + 3 frutillas"],
      ["Heladito casero de frutilla"],
      ["Infusión con leche + pavlova de claras con yogur deslactosado y frutillas"],
      ["½ banana firme"],
      ["Caldo + 2 tartitas de papel de arroz (o el arrollado que sobró) + ensalada + té de menta o verde"],
    ],
  },
];

const RECETAS_4 = {
  "lun-2": {
    titulo: "Rolls de huevo rellenos de verduras",
    ingredientes: [
      "3 claras + 1 yema, pizca de sal",
      "Relleno: queso en hebras light, rúcula, tomate y zanahoria rallada",
      "Opcional: semillas o condimentos en la masa",
    ],
    pasos: [
      "Batí las claras a punto nieve e incorporá la yema y la sal con movimientos suaves.",
      "Extendé sobre papel manteca u hoja teflonada, bien finito.",
      "Horno precalentado a 170 °C, 10 minutos.",
      "Despegá con cuidado, rellená y enrollá.",
    ],
    nota: "El PDF lo rellena con pollo, pero hoy es día de huevo, así que va con queso. Saqué los palmitos porque no está claro si son aptos. Opción fácil: omelette de zapallo sin queso + ensalada.",
  },
  "lun-5": {
    titulo: "Dip de queso untable y verdeo",
    ingredientes: ["2 cdas de queso untable light", "La parte verde de 1 verdeo picada", "Limón, sal y pimienta", "1 zanahoria en tiras"],
    pasos: ["Mezclá el queso untable con el verdeo, unas gotas de limón, sal y pimienta.", "Comelo con las tiras de zanahoria."],
    nota: "Reemplaza el hummus de berenjena porque no tenés berenjena. Suma un poco de proteína.",
  },
  "lun-6": {
    titulo: "Frittata de verduras al horno",
    ingredientes: [
      "2 huevos + 1 clara",
      "1 zapallito y 1 zanahoria rallados, un puñado de espinaca y ½ morrón en cubitos",
      "La parte verde del verdeo (en vez de cebolla)",
      "20 g de queso por salud light rallado",
      "Sal, pimienta, orégano y nuez moscada",
    ],
    pasos: [
      "Saltá las verduras 5 minutos en una sartén con rocío vegetal, hasta que larguen el agua.",
      "Batí los huevos y la clara con el queso y los condimentos, y sumá las verduras.",
      "Volcá en una fuente chica aceitada o en moldes de silicona.",
      "Horno a 180 °C, 20 a 25 minutos, hasta que esté firme y dorada.",
    ],
    nota: "Reemplaza el guiso de verduras del PDF. Sirve para el día especial: verduras, huevo y lácteo. Unos 18 g de proteína.",
  },
  "mar-2": {
    titulo: "Ensalada de 5 componentes con atún",
    ingredientes: [
      "2 verduras cocidas (zapallo, zanahoria o zapallito)",
      "3 crudas (lechuga, rúcula, tomate, morrón, espinaca)",
      "1 lata de atún al natural escurrido",
      "Aceite de oliva, limón y sal",
    ],
    pasos: ["Cociná las 2 verduras (al vapor, hervidas o asadas) y dejalas entibiar.", "Armá la ensalada con las 3 crudas y poné el atún arriba."],
    nota: "Reemplaza el guiso de verduras. Es la opción que da la nutri para este almuerzo.",
  },
  "mar-6": {
    titulo: "Pan de carne relleno",
    ingredientes: [
      "450 g de carne picada magra (salen 4 porciones: 1 para hoy, 1 para el domingo y 2 al freezer)",
      "1 cda de aceite de ajo (en vez de 2 dientes de ajo)",
      "2 cdas de perejil, 1 cdita de pimentón, sal y pimienta",
      "Relleno: queso por salud light, albahaca y tomate en cubitos",
    ],
    pasos: [
      "Mezclá la carne con el aceite de ajo, el perejil, el pimentón, la sal y la pimienta.",
      "Dividí en porciones, aplanalas, poné el relleno en el centro y cerrá formando panes chicos.",
      "Horno medio, sobre hoja teflonada, 25 a 30 minutos.",
    ],
    nota: "Separá 120 g de la carne cruda, formá una hamburguesa y guardala en la heladera para el almuerzo del domingo (o freezala). Opción fácil: hamburguesa casera con queso por salud arriba + ensalada.",
  },
  "mie-0": {
    titulo: "Pan de leche",
    ingredientes: ["6 cdas de leche en polvo deslactosada (65 g)", "1 huevo", "1 cdita de polvo de hornear"],
    pasos: [
      "Mezclá todo hasta que no queden grumos.",
      "Volcá en moldes de silicona o placa antiadherente (salen 4 medianos o 2 grandes).",
      "Horno bajo, 10 minutos, hasta que estén cocidos.",
    ],
    nota: "No tiene harina: sirve para el día HIPER. Hacé de más para la colación 3 y el sábado.",
  },
  "mie-2": {
    titulo: "Pollo cremoso al limón con tortilla de claras",
    ingredientes: [
      "120 g de pechuga en cubos",
      "1 cda de queso untable descremado, jugo de ½ limón, pimentón y pimienta",
      "Tortilla: 2 claras batidas + 1 feta de queso",
    ],
    pasos: [
      "Dorá el pollo en sartén antiadherente con rocío vegetal.",
      "Bajá el fuego, sumá el queso untable, el limón y los condimentos, y revolvé hasta que quede cremoso.",
      "Aparte, volcá las claras en la sartén, poné el queso encima, doblá y cociná 1 minuto.",
    ],
    nota: "Reemplaza el pollo a la mostaza porque no tenés mostaza. Día HIPER: sin verduras ni frutas. Opción fácil: atún + huevo duro.",
  },
  "mie-4": {
    titulo: "Milkshake",
    ingredientes: ["100 cc de leche deslactosada", "1 yogur deslactosado", "2 cdas de gelatina light preparada"],
    pasos: ["Procesá todo hasta que quede espumoso."],
  },
  "mie-6": {
    titulo: "Rolls de jamón",
    ingredientes: ["3 claras + 1 yema, sal y condimentos", "Queso untable y 2 fetas de jamón natural"],
    pasos: [
      "Batí las claras a punto nieve e incorporá la yema y los condimentos.",
      "Extendé sobre papel manteca y horneá a 170 °C, 10 minutos.",
      "Despegá, untá con queso, poné el jamón y enrollá.",
    ],
    nota: "Opción fácil: omelette de jamón y queso.",
  },
  "jue-2": {
    titulo: "Medallones de atún y zanahoria",
    ingredientes: [
      "1 lata de atún al natural escurrido",
      "1 huevo",
      "1 zanahoria rallada y la parte verde de 1 verdeo",
      "2 cdas de salvado de avena (en vez de la quinoa)",
      "Pimentón, perejil, sal y pimienta",
      "20 g de queso por salud light",
    ],
    pasos: [
      "Mezclá el atún, el huevo, la zanahoria, el verdeo, el salvado de avena y los condimentos.",
      "Formá 2 medallones y ponelos sobre hoja teflonada.",
      "Horno medio, 20 minutos, dando vuelta a la mitad (o freidora de aire 12 minutos).",
      "Poné el queso arriba y volvé al horno hasta que se funda.",
    ],
    nota: "Reemplaza la hamburguesa de quinoa porque no tenés quinoa. El salvado de avena hace de hidrato con fibra.",
  },
  "jue-4": {
    titulo: "Postre de chía",
    ingredientes: ["2 cdas de chía", "100 cc de leche deslactosada", "1 cda de cacao amargo", "Edulcorante (sucralosa o stevia)"],
    pasos: ["Procesá o mezclá todo.", "Heladera 30 minutos o más, hasta que espese."],
  },
  "jue-6": {
    titulo: "Milanesa de merluza al horno con puré",
    ingredientes: [
      "Filet de merluza (150 g)",
      "1 huevo con perejil y sal",
      "Rebozador sin TACC mezclado con salvado de avena (en vez de pan rallado común)",
      "½ papa chica, chorrito de leche deslactosada, sal y nuez moscada",
    ],
    pasos: [
      "Pasá el filet por el huevo condimentado y después por el rebozador con salvado de avena.",
      "Horno a 200 °C, 10 a 12 minutos por lado, o freidora de aire 10 minutos.",
      "Herví la papa con cáscara, pelala y pisala con la leche, la sal y la nuez moscada.",
    ],
    nota: "La idea de la nutri: manejar la porción, no prohibir el puré. Opción fácil: papa rellena con atún + ensalada.",
  },
  "vie-2": {
    titulo: "Ensalada de 5 componentes con pollo",
    ingredientes: [
      "2 verduras cocidas (zapallo, zanahoria o zapallito)",
      "3 crudas (lechuga, rúcula, tomate, morrón, espinaca)",
      "120 g de pechuga a la plancha (agregada: la ensalada sola no tenía proteína)",
      "Aceite de oliva, limón y sal",
    ],
    pasos: [
      "Cociná el pollo a la plancha con limón, pimentón y sal, y cortalo en tiras.",
      "Armá la ensalada con las 5 verduras y el pollo arriba.",
    ],
    nota: "Evitá remolacha, choclo y cebolla, que están en la lista de compras del PDF pero son altos en FODMAP.",
  },
  "vie-4": {
    titulo: "Pan de pollo con verduras",
    ingredientes: [
      "100 g de pechuga cocida",
      "2 cdas de leche en polvo deslactosada",
      "Espinaca o zanahoria rallada",
      "Sal, pimienta y orégano",
    ],
    pasos: [
      "Procesá el pollo con la leche en polvo, la verdura y los condimentos.",
      "Volcá en moldes de silicona.",
      "Horno medio, 15 a 20 minutos, hasta que esté firme.",
    ],
    nota: "El PDF no trae la receta. Esta la armé sin huevo porque el viernes es día de pollo y leche.",
  },
  "vie-6": {
    titulo: "Pollo a la bolsa con verduras",
    ingredientes: [
      "120 g de pechuga en tiras",
      "Zucchini, zanahoria y morrón en tiras, y lo verde del puerro (en vez de cebolla)",
      "Pimentón, orégano, limón y sal",
      "Bolsa para horno",
    ],
    pasos: [
      "Poné el pollo y las verduras en la bolsa, condimentá y cerrá.",
      "Horno medio, unos 30 minutos.",
    ],
  },
  "sab-2": {
    titulo: "Arrollado a lo Carla",
    ingredientes: [
      "1 zanahoria y 1 zucchini rallados",
      "2 huevos",
      "1 cda de queso crema + 1 cdita de polvo de hornear",
      "Pimienta y pimentón (sin ajo ni cebolla en polvo)",
      "Relleno: queso crema, 2 fetas de queso de máquina, 2 de jamón (agregado), rúcula, cherry y morrón asado",
    ],
    pasos: [
      "Rallá la zanahoria y el zucchini y escurrilos bien con un paño limpio.",
      "Condimentá, sumá los huevos, el queso crema y el polvo de hornear, y mezclá.",
      "Extendé sobre hoja teflonada y horneá a temperatura media 15 a 20 minutos.",
      "Dejá enfriar, untá con queso crema, poné el queso, el jamón y las verduras, y enrollá.",
    ],
    nota: "Sin cebolla rehogada. Si sobra, es la cena del domingo.",
  },
  "sab-3": {
    titulo: "Heladito casero de frutilla",
    ingredientes: [
      "200 g de frutillas",
      "2 cdas de queso crema",
      "100 ml de leche deslactosada",
      "1 sobrecito de edulcorante (sucralosa o stevia)",
      "7 g de gelatina de frutilla light hidratada",
    ],
    pasos: ["Licuá todo.", "Repartí en recipientes y freezer toda la noche."],
    nota: "Salen varias porciones (también es la colación del domingo). No uses la opción 2 del PDF: es con durazno, que es alto en FODMAP.",
  },
  "sab-6": {
    titulo: "Tartitas de papel de arroz",
    ingredientes: [
      "4 papeles de arroz (2 por tartita)",
      "1 huevo batido",
      "Por tartita: 3 bastoncitos de port salut light, 1 feta de jamón (agregada), 1 cda de espinaca cocida",
      "Zapallo o morrón asado en vez de cebolla caramelizada",
      "Semillas para arriba",
    ],
    pasos: [
      "Pasá 2 papeles de arroz por el huevo batido.",
      "Rellená con el queso, el jamón, la espinaca y el zapallo o morrón.",
      "Cerrá la tarta, poné semillas arriba y horneá hasta que esté dorada y crujiente.",
      "Hacé 2 y guardá una para el domingo.",
    ],
    nota: "El papel de arroz es apto low FODMAP (30 a 35 kcal la hoja).",
  },
  "dom-2": {
    titulo: "Hamburguesa casera con salsa criolla",
    ingredientes: [
      "La hamburguesa de 120 g que separaste el martes de la carne picada",
      "Salsa: morrones de colores y tomate en cubitos, lo verde del verdeo, vinagre de manzana, limón, 1 cdita de aceite de oliva, perejil y cilantro",
      "Verduras para grillar: zapallito, morrón y zapallo",
      "Ensalada de zanahoria y rúcula",
    ],
    pasos: [
      "Cociná la hamburguesa a la parrilla o a la plancha, 4 a 5 minutos por lado.",
      "Mezclá las verduras de la salsa y aliñalas justo antes de servir.",
      "Grillá las verduras y armá la ensalada.",
    ],
    nota: "Reemplaza la picaña porque no tenés. Si no separaste la carne el martes, usá 120 g de pechuga a la parrilla.",
  },
  "dom-4": {
    titulo: "Pavlova liviana",
    ingredientes: ["2 claras", "Edulcorante apto para horno (sucralosa)", "1 yogur deslactosado firme", "5 frutillas"],
    pasos: [
      "Batí las claras a punto nieve firme con el edulcorante.",
      "Formá un nido sobre papel manteca y horneá a 100 °C, 1 hora. Dejá enfriar en el horno.",
      "Rellená con el yogur y las frutillas.",
    ],
    nota: "El PDF no trae la receta. Esta la armé sin crema para que tenga más proteína y nada de lactosa.",
  },
  "dom-6": {
    titulo: "Tartita de papel de arroz (repetir)",
    ingredientes: ["La tartita que guardaste el sábado, o el arrollado que sobró", "Ensalada"],
    pasos: ["Calentala en el horno o en la freidora de aire, 5 minutos."],
    nota: "Si hacés una rapidita en su lugar, que sea una sola.",
  },
};

SEMANAS.unshift({
  id: "semana-4",
  nombre: "Semana 4",
  dias: SEMANA_4,
  personas: [0], // solo ella
  recetas: RECETAS_4,
  entreno: {
    toma: 4,
    merienda: [
      {
        // Lunes es día de frutas, verduras, leche y huevo: sin pancakes (son de avena).
        lun: "Infusión con leche + yogur protein deslactosado + 1 huevo duro + chips de banana firme con canela (½ banana)",
        // Miércoles es día HIPER: los pancakes (avena) son harina, así que va proteína sin harina.
        mie: "Milkshake proteico: 100 cc de leche deslactosada + 1 yogur protein deslactosado + 2 cdas de gelatina + 1 huevo duro",
        jue: "Pancakes salados de avena y quinoa (2 cdas, 25 g) con queso untable y 1 feta de jamón + 10 frutillas",
      },
    ],
  },
  pesos: [{ ini: null, fin: null }],
});
