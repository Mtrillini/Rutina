// Semana 2 (Yesi Nutri, Desc 6 2026), del 4 al 10 de enero de 2027. Solo para ella.
// Criterios nuevos (Martina, 1/1/2027), modelo para las semanas que siguen:
// - Ya no tiene SIBO: vuelven ajo, cebolla, manzana, banana, apio, champiñones y yogur. No se adapta a low FODMAP.
// - Intolerante a la lactosa: leche, leche en polvo y yogur deslactosados. Quesos duros o por salud, que casi no
//   tienen lactosa. Queso untable y ricota en porciones chicas, sin lactosa si se consiguen.
//   Sin premezcla de pancakes salados: lleva queso en polvo.
// - Intolerante a las harinas, no celíaca: sin trigo (pan lactal, pan rallado, tapas, rapiditas, galletitas).
//   Avena, salvado de avena, arroz y maíz sí. No hace falta que cada producto diga sin TACC.
// - Sin lo que no le gusta: rúcula, brócoli, chauchas, ananá, garbanzos, postre de chocolate, mermelada,
//   gelatina, mousse en polvo, mayonesa ni alcohol.
// - Proteína en todos los almuerzos y cenas. Los días especiales se respetan, con una sola excepción:
//   el viernes (frutas, verduras y arroz) suma pollo y lomo.
// "Infusión con leche" = 100 cc de leche descremada deslactosada. "Caldo" = caldo casero (BASICOS_2D6).

const SEMANA_2D6 = [
  {
    id: "lun", corto: "Lun", nombre: "Lunes 4", especial: "Día especial frutas, verduras y lácteos: sin harinas, huevo ni carne", objetivo: "Logré la especial",
    comidas: [
      ["Infusión con leche + 1 manzana con canela"],
      ["10 almendras + infusión"],
      ["Caldo + brochettes de verduras con 50 g de queso por salud + ensalada de repollo, zanahoria y apio + 1 kiwi"],
      ["Yogur deslactosado con 1 cda de chía"],
      ["Infusión con leche + 1 banana chica"],
      ["8 tomates cherry + líquido"],
      ["Caldo + guiso de verduras con 50 g de queso por salud"],
    ],
  },
  {
    id: "mar", corto: "Mar", nombre: "Martes 5", especial: "", objetivo: "Ejercicio de imagen corporal: filmate caminando de frente y de espalda, y anotá qué sentís al verte",
    comidas: [
      ["Infusión con leche + 1 kiwi, 5 gajos de mandarina y ½ manzana"],
      ["Yogur deslactosado con 3 frutillas + líquido"],
      ["Caldo + hamburguesas veggie con 1 huevo a la plancha + ensalada + 1 mandarina"],
      ["10 almendras + infusión"],
      ["Infusión con leche + cheesecake light de ricota con 1 frutilla"],
      ["Crema de cacao casera + líquido"],
      ["Caldo + fideos de zucchini a la boloñesa (120 g de carne)"],
    ],
  },
  {
    id: "mie", corto: "Mié", nombre: "Miércoles 6", especial: "Día especial HIPER: sin verduras, frutas ni harinas", objetivo: "Logré la especial",
    comidas: [
      ["Infusión con leche + 1 feta de jamón + 1 feta de queso"],
      ["Claras rellenas de queso untable y curry + líquido"],
      ["Caldo colado + pollo a la bolsa (150 g) + 1 huevo a la plancha + helado de agua"],
      ["Yogur firme deslactosado + líquido"],
      ["Infusión con leche + cheesecake light con crema de cacao"],
      ["Crema de cacao casera + líquido"],
      ["Caldo colado + hamburguesa (150 g) en pan nube con salsa de mostaza + cortado"],
    ],
  },
  {
    id: "jue", corto: "Jue", nombre: "Jueves 7", especial: "", objetivo: "Sin picoteos",
    comidas: [
      ["Infusión con leche + 1 rebanada de pan de salvado de avena + queso untable, canela y edulcorante"],
      ["Yogur deslactosado con 3 frutillas + líquido"],
      ["Caldo + lasaña de zucchini con ricota y 100 g de pollo + 1 mandarina"],
      ["3 frutillas + líquido"],
      ["Infusión con leche + tortilla de jamón y queso"],
      ["2 cuadraditos de chocolate amargo + líquido"],
      ["Milanesa de merluza sin pan rallado (o 120 g de salmón) + ensalada + 1 kiwi"],
    ],
  },
  {
    id: "vie", corto: "Vie", nombre: "Viernes 8", especial: "Día especial frutas, verduras y arroz: sin leche, huevo ni lácteos", objetivo: "Logré la especial",
    comidas: [
      ["Infusión sola + 1 banana en 8 rodajas"],
      ["Chips de zanahoria + infusión sola"],
      ["Caldo + ensalada con arroz (1 taza de té, 150 cc cocido) y 120 g de pollo a la plancha + té de menta"],
      ["1 mandarina + infusión sola"],
      ["Infusión sola + manzana al microondas con 3 nueces mariposa + 10 almendras"],
      ["8 tomates cherry + líquido"],
      ["Caldo + wok de verduras con 120 g de lomo y arroz (1 taza de té, 150 cc cocido) + té de menta"],
    ],
  },
  {
    id: "sab", corto: "Sáb", nombre: "Sábado 9", especial: "", objetivo: "6 comidas",
    comidas: [
      ["Infusión con leche + 1 rebanada de pan de salvado de avena + queso untable, canela y edulcorante"],
      ["10 almendras + líquido"],
      ["Caldo + 2 tomates rellenos con 1 lata de atún + ensalada verde + 1 mandarina"],
      ["Yogur bebible proteico deslactosado"],
      ["Infusión con leche + Team dulce: budín de manzana al microondas"],
      ["1 cuadradito de chocolate amargo + 5 maníes + líquido"],
      ["Dip de zanahoria con apio y 5 tomates cherry + pizza individual sin harina con verduras + 1 mandarina"],
    ],
  },
  {
    id: "dom", corto: "Dom", nombre: "Domingo 10", especial: "", objetivo: "6 comidas + movimiento",
    comidas: [
      ["Infusión + yogur deslactosado con 1 kiwi, 5 gajos de mandarina y ½ manzana"],
      ["1 huevo duro"],
      ["Rollitos de pollo a la capresse (120 g) + ensalada de zanahoria, hojas verdes y 1 clara + 1 mandarina"],
      ["Crema de cacao casera + infusión"],
      ["Infusión con leche + Team salado: tostado en pan nube con 1 feta de jamón y 1 de queso"],
      ["10 almendras + líquido"],
      ["Caldo + wraps de lechuga con jamón, queso y huevo + chips de verduras + 1 manzana"],
    ],
  },
];

const CREMA_CACAO_2D6 = {
  titulo: "Crema de cacao casera",
  ingredientes: ["3 cdas de queso untable light", "1 cda de leche en polvo deslactosada", "1 cdita de cacao amargo", "1 chorrito de leche deslactosada", "Edulcorante y canela"],
  pasos: ["Batí todo hasta que quede cremoso y sin grumos.", "Dejala 30 minutos en la heladera."],
  nota: "Es una porción. Reemplaza a la mousse de cajita. El martes hacé doble y guardá la del miércoles.",
};

const CHEESECAKE_2D6 = {
  titulo: "Cheesecake light de ricota",
  ingredientes: [
    "Para 2 (martes y miércoles): 4 cdas soperas de ricota magra, 2 huevos, esencia de vainilla y edulcorante",
    "Martes: 1 frutilla pisada arriba",
    "Miércoles: 1 cda de crema de cacao arriba",
  ],
  pasos: [
    "Mezclá la ricota, los huevos, la vainilla y el edulcorante hasta que no queden grumos.",
    "Repartí en 2 moldes chicos aptos para microondas.",
    "Cociná de a uno, 1 minuto y medio a 2 minutos, hasta que esté firme. Dejalos enfriar en la heladera.",
  ],
  nota: "El PDF no dice cómo se cocina: el tiempo es orientativo. También sale en horno a 180 °C, unos 20 minutos.",
};

const PAN_AVENA_2D6 = {
  titulo: "Pan de salvado de avena",
  ingredientes: ["3 huevos", "300 g de salvado de avena", "3 cdas de queso untable", "1 cda de polvo de hornear", "Casi 1 vaso de agua"],
  pasos: ["Mezclá todo y volcalo en una budinera.", "Freidora de aire a 160 °C, 30 a 40 minutos (u horno medio).", "Dejalo enfriar, cortalo en rebanadas y freezalo."],
  nota: "Reemplaza al pan lactal. Si te quedó en el freezer, usá ese.",
};

const CHIPS_2D6 = ["Cortá la verdura en láminas bien finas, mejor con mandolina.", "Llevalas al horno bien caliente en una placa, sin encimar, hasta que se doblen los bordes y estén crujientes."];

const RECETAS_2D6 = {
  "lun-0": {
    titulo: "Manzana con canela",
    ingredientes: ["1 manzana", "Edulcorante y canela"],
    pasos: ["Cortá la manzana en rodajas y ponele edulcorante.", "Cocinala 1 minuto en microondas o 5 minutos en freidora de aire.", "Espolvoreá con canela."],
  },
  "lun-2": {
    titulo: "Brochettes de verduras con queso",
    ingredientes: [
      "½ berenjena en cubos y ½ morrón en cuadrados",
      "4 champiñones y 8 tomates cherry",
      "50 g de queso por salud light en cubos",
      "1 cda de salsa de soja sin trigo (tamari), orégano, ajo en polvo, pimentón y pimienta",
      "Ensalada: repollo rallado, ½ zanahoria y 1 rama de apio, con limón",
    ],
    pasos: [
      "Armá las brochettes alternando las verduras y pincelalas con la salsa de soja y los condimentos.",
      "Cocinalas en plancha caliente u horno a 200 °C, 20 a 25 minutos, girándolas a la mitad.",
      "Serví con el queso arriba o al costado, y la ensalada.",
    ],
    nota: "El queso lo sumé yo para que tenga proteína: entra en el día de lácteos. Opción fácil: 3 verduras cocidas y 2 crudas, con el queso.",
  },
  "lun-3": {
    titulo: "Yogur con pudding de chía",
    ingredientes: ["1 yogur deslactosado", "1 cda de semillas de chía"],
    pasos: ["Mezclá la chía con el yogur al menos 30 minutos antes de comerlo."],
  },
  "lun-6": {
    titulo: "Guiso de verduras",
    ingredientes: [
      "½ cebolla, ½ morrón, ½ zucchini, ½ berenjena y ½ zanahoria",
      "150 g de zapallo y 1 tomate",
      "1 diente de ajo, pimentón, orégano, laurel, pimienta y perejil",
      "50 g de queso por salud light en cubos",
    ],
    pasos: ["Cortá todas las verduras y ponelas en una olla con los condimentos y un poco de caldo.", "Cociná a fuego bajo, revolviendo cada tanto, hasta que estén tiernas y espese.", "Apagá el fuego y sumá el queso y el perejil."],
    nota: "El queso lo sumé yo para la proteína. Opción fácil: 3 verduras cocidas y 2 crudas, con el queso.",
  },
  "mar-2": {
    titulo: "Hamburguesas veggie",
    ingredientes: [
      "½ zanahoria, ¼ de zucchini, 50 g de zapallo, ¼ de cebolla y un puñado de espinaca",
      "1 huevo y 3 cdas de avena",
      "1 diente de ajo, perejil, orégano, pimienta y pimentón",
      "Aparte: 1 huevo a la plancha",
      "Ensalada de lechuga y tomate",
    ],
    pasos: ["Rallá o procesá las verduras y escurrilas bien.", "Mezclalas con el huevo, la avena y los condimentos. Dejá reposar 10 minutos.", "Formá 2 hamburguesas y doralas de los dos lados en plancha, horno o freidora de aire.", "Serví con el huevo arriba y la ensalada."],
    nota: "El huevo a la plancha lo sumé yo para la proteína.",
  },
  "mar-4": CHEESECAKE_2D6,
  "mar-5": CREMA_CACAO_2D6,
  "mar-6": {
    titulo: "Fideos de zucchini a la boloñesa",
    ingredientes: ["1 zucchini grande", "120 g de carne picada magra", "¼ de cebolla y 1 diente de ajo", "100 g de puré de tomate", "Orégano, albahaca, pimienta y pimentón", "20 g de queso por salud light rallado (opcional)"],
    pasos: ["Hacé los fideos de zucchini con espiralizador o pelapapas.", "Dorá la carne con la cebolla y el ajo, sumá el tomate y los condimentos, y cociná 15 minutos.", "Cociná los fideos 2 a 3 minutos en sartén antiadherente.", "Serví con la salsa bien caliente y el queso."],
  },
  "mie-1": {
    titulo: "Claras rellenas",
    ingredientes: ["1 huevo duro", "1 cda de queso untable", "Curry y sal"],
    pasos: ["Cortá el huevo al medio y sacá la yema.", "Rellená las 2 mitades de clara con el queso untable, el curry y la sal."],
  },
  "mie-2": {
    titulo: "Pollo a la bolsa con huevo",
    ingredientes: ["250 g de pechuga: 150 g para hoy y 100 g para la lasaña del jueves", "Condimentos secos a gusto: pimentón, orégano, ajo en polvo", "1 huevo", "1 bolsa para horno"],
    pasos: ["Condimentá el pollo, ponelo en la bolsa y cerrala.", "Horneá a 200 °C, 35 a 45 minutos, hasta que no quede rosado adentro.", "Hacé el huevo a la plancha o duro.", "Separá 100 g de pollo y guardalos en la heladera para mañana."],
    nota: "La porción de 150 g es la de la nutri para menos de 75 kg. El helado de agua va en lugar de la gelatina.",
  },
  "mie-4": CHEESECAKE_2D6,
  "mie-5": CREMA_CACAO_2D6,
  "mie-6": {
    titulo: "Hamburguesa en pan nube",
    ingredientes: [
      "150 g de carne picada magra, sal y pimienta",
      "2 discos de pan nube (4 discos: 2 huevos, 2 cdas de queso untable, ½ cdita de polvo de hornear y sal)",
      "Salsa: 1 cda de queso untable y 1 cdita de mostaza",
    ],
    pasos: [
      "Pan: separá claras y yemas, y mezclá las yemas con el queso y la sal.",
      "Batí las claras con el polvo de hornear a punto nieve y uní todo con movimientos envolventes.",
      "Formá 4 discos sobre papel manteca: horno a 150 °C, unos 20 minutos.",
      "Cociná la hamburguesa en plancha caliente, bien hecha por dentro, y armá el sándwich con la salsa.",
    ],
    nota: "Va sin lechuga ni tomate porque es día HIPER. Salen 4 discos: 2 por persona.",
  },
  "jue-0": PAN_AVENA_2D6,
  "jue-2": {
    titulo: "Lasaña de zucchini con pollo",
    ingredientes: ["2 zucchinis en láminas finas a lo largo", "150 g de puré de tomate con ¼ de cebolla y orégano", "3 cdas de ricota magra", "100 g del pollo del miércoles, desmenuzado", "40 g de queso por salud light rallado"],
    pasos: ["Cociná las láminas unos minutos en plancha para que pierdan agua.", "En una fuente alterná capas de zucchini, salsa, ricota, pollo y queso. Terminá con queso.", "Horneá a 180 °C, 25 a 30 minutos, hasta que gratine."],
    nota: "El PDF pide guardar pollo del miércoles para hoy. Opción fácil: zucchini o zapallo grillado con salsa, queso y el pollo.",
  },
  "jue-4": {
    titulo: "Tortilla de jamón y queso",
    ingredientes: ["1 huevo + 1 clara", "1 feta de jamón y 1 de queso", "Orégano y pimienta"],
    pasos: ["Batí el huevo y la clara con los condimentos.", "Volcá en sartén antiadherente chica, a fuego bajo, y poné el jamón y el queso.", "Doblala o dala vuelta cuando cuaje."],
  },
  "jue-6": {
    titulo: "Milanesa de merluza sin pan rallado",
    ingredientes: ["150 g de filet de merluza (o 120 g de salmón, sin rebozar)", "1 huevo batido, que alcanza para 2 porciones", "3 cdas de salvado de avena", "1 diente de ajo, perejil, pimienta y mostaza", "Ensalada de lechuga, tomate y zanahoria, con limón"],
    pasos: ["Condimentá el huevo con el ajo, el perejil, la pimienta y un poco de mostaza.", "Pasá el filet por el huevo y después por el salvado de avena.", "Horneá a 200 °C, 15 a 20 minutos, dándolo vuelta a la mitad."],
    nota: "También sale con pollo. Evitá las milanesas compradas: llevan pan rallado de trigo.",
  },
  "vie-1": { titulo: "Chips de zanahoria", ingredientes: ["1 zanahoria", "Sal"], pasos: CHIPS_2D6 },
  "vie-2": {
    titulo: "Ensalada con arroz y pollo",
    ingredientes: ["50 g de arroz en crudo (150 cc cocido)", "120 g de pechuga a la plancha", "Lechuga, 1 tomate, ½ pepino y ½ zanahoria rallada", "½ morrón rehogado", "Orégano, limón y sal"],
    pasos: ["Herví el arroz y dejalo enfriar. Hacé doble y guardá la mitad en la heladera para la cena.", "Cociná el pollo a la plancha.", "Mezclá todo y aliñá con limón y sal, sin aceite."],
    nota: "El PDF la trae sin carne. El pollo lo sumé yo para la proteína: si querés hacer la especial exacta, sacalo.",
  },
  "vie-4": {
    titulo: "Manzana al microondas con nueces",
    ingredientes: ["1 manzana", "3 nueces mariposa", "Canela y edulcorante"],
    pasos: ["Cortá la manzana y cocinala 1 a 2 minutos en microondas.", "Poné las nueces arriba. Las almendras van aparte."],
  },
  "vie-6": {
    titulo: "Wok de verduras con lomo y arroz",
    ingredientes: ["120 g de lomo en tiras", "½ morrón, ½ zanahoria y ½ berenjena en tiras finas", "4 champiñones y 50 g de brotes de soja", "1 cda de salsa de soja sin trigo (tamari)", "1 cdita de semillas", "El arroz que guardaste del almuerzo (150 cc)"],
    pasos: ["Dorá el lomo en sartén bien caliente con rocío vegetal y reservá.", "Salteá el morrón y la zanahoria. Después sumá la berenjena y la salsa de soja.", "Al final agregá los brotes, los champiñones, las semillas, el lomo y el arroz."],
    nota: "El PDF lo trae sin carne. El lomo lo sumé yo para la proteína: si querés hacer la especial exacta, sacalo.",
  },
  "sab-0": PAN_AVENA_2D6,
  "sab-2": {
    titulo: "Tomates rellenos con atún",
    ingredientes: ["2 tomates medianos", "1 lata de atún al natural (o caballa)", "2 cdas de queso untable y una pizca de mostaza", "½ zanahoria y ½ remolacha ralladas", "1 aceituna picada, ajo y orégano", "Ensalada de hojas verdes"],
    pasos: ["Ahuecá los tomates.", "Mezclá el atún escurrido con el resto.", "Rellená los tomates y serví con la ensalada."],
    nota: "Opción fácil: ensalada con atún o huevo.",
  },
  "sab-4": {
    titulo: "Team dulce: budín de manzana",
    ingredientes: ["½ manzana en cubitos", "1 huevo", "2 cdas de salvado de avena", "1 cda de leche en polvo deslactosada", "½ cdita de polvo de hornear, canela, vainilla y edulcorante"],
    pasos: ["Mezclá todo en una taza o molde apto para microondas.", "Cociná 2 minutos. Si no cuajó, sumá de a 20 segundos."],
    nota: "El PDF lo muestra en un video que no pude ver, así que la receta la armé yo. Si preferís salado, hacé el tostado del domingo.",
  },
  "sab-6": {
    titulo: "Dip de zanahoria y pizza sin harina",
    ingredientes: [
      "Dip: 1 zanahoria hervida, 2 cdas de queso untable, pimentón ahumado, ajo en polvo, limón y mostaza",
      "Para untar: 2 ramas de apio y 5 tomates cherry",
      "Masa: 1 huevo + 1 clara, 3 cdas de salvado de avena, 20 g de queso por salud light rallado y orégano",
      "Arriba: 2 cdas de puré de tomate, 40 g de queso por salud light, ½ cebolla, ½ morrón y 3 champiñones",
    ],
    pasos: [
      "Procesá los ingredientes del dip.",
      "Mezclá la masa, dejala reposar 10 minutos y extendela en papel manteca, del tamaño de un plato postre.",
      "Horneala a 180 °C unos 15 minutos, hasta que esté firme.",
      "Salteá las verduras, ponelas arriba con el tomate y el queso, y horneá hasta que se derrita.",
    ],
    nota: "Opción fácil: 2 tortillas de maíz 100% con queso y cebolla caramelizada, en vez de las rapiditas de trigo.",
  },
  "dom-2": {
    titulo: "Rollitos de pollo a la capresse",
    ingredientes: ["120 g de pechuga fina", "30 g de queso por salud light, ½ tomate y albahaca", "Pimentón ahumado y 1 cdita de semillas (opcional)", "Ensalada: 1 zanahoria rallada, hojas verdes y 1 clara dura, con limón"],
    pasos: ["Rellená la pechuga con el queso, el tomate y la albahaca, y enrollala.", "Hacele cortes transversales arriba y espolvoreá el pimentón y las semillas.", "Horneá a 200 °C, unos 25 minutos, hasta que no quede rosado adentro. Sin aceite."],
  },
  "dom-3": CREMA_CACAO_2D6,
  "dom-4": {
    titulo: "Team salado: tostado en pan nube",
    ingredientes: ["2 discos de pan nube (la receta está en la cena del miércoles)", "1 feta de jamón y 1 de queso", "Aceitunas (opcional)"],
    pasos: ["Armá el tostado con el pan nube, el jamón y el queso.", "Calentalo en sartén o tostadora hasta que se derrita."],
    nota: "El PDF lo muestra en un video que no pude ver, así que puse el tostado que ya tenías. Si preferís dulce, hacé el budín del sábado.",
  },
  "dom-6": {
    titulo: "Wraps de lechuga con jamón y queso",
    ingredientes: [
      "3 hojas grandes de lechuga",
      "2 fetas de jamón, 1 feta de queso y 1 huevo duro o en tortilla fina",
      "1 cda de queso untable, ¼ de cebolla caramelizada y 2 tomates secos",
      "Chips: ½ zanahoria, ½ zucchini y ½ remolacha",
    ],
    pasos: ["Sacale la parte gruesa del tallo a la lechuga y apoyá las hojas encimadas sobre papel manteca.", "Untá el queso, repartí el relleno y enrollá ayudándote con el papel.", ...CHIPS_2D6],
  },
};

const BASICOS_2D6 = [
  {
    titulo: "Caldo casero",
    texto: "Herví 1,5 litros de agua con 2 zanahorias, 1 cebolla, 1 trozo de zapallo, 1 rama de apio, perejil, laurel y poca sal, durante 40 minutos. Colalo. Dura 4 días en la heladera o se puede freezar. Los caldos de sobre suelen traer harina o lactosa: mirá la etiqueta.",
  },
  {
    titulo: "Salsa de yogur (para carnes, pescado y ensaladas)",
    texto: "Mezclá 1 yogur natural deslactosado sin azúcar con jugo de ½ limón, perejil o ciboulette, ½ diente de ajo, sal y pimienta. Dura 3 días en la heladera. No va el viernes, que es sin lácteos.",
  },
];

const REEMPLAZOS_2D6 = [
  ["Leche, yogur, postres", "Versión deslactosada"],
  ["Queso untable y ricota", "Sin lactosa si conseguís. Si no, porción chica y probá cómo te cae"],
  ["Crema o quesos blandos", "Quesos duros o por salud: casi no tienen lactosa"],
  ["Pan lactal, tostadas, galletitas", "Pan de salvado de avena, pan nube o tortitas de arroz"],
  ["Pan rallado o rebozador", "Salvado de avena"],
  ["Rapiditas y tapas de tarta", "Tortillas de maíz 100% o base de huevo y salvado de avena"],
  ["Fideos", "Fideos de zucchini o de arroz"],
  ["Harina para espesar", "Maicena"],
  ["Salsa de soja común", "Tamari o salsa de soja sin trigo"],
  ["Tita, marroc, chocolate con leche", "Chocolate amargo 70% sin leche"],
];

// Lista del súper: sumé las cantidades del menú y de las recetas (con las meriendas de entreno
// y 4 tandas de caldo), para 2 personas que comen lo mismo, y redondeé para arriba.
// Cada producto: [id, nombre, cantidad, nota]. El id guarda el tilde: no cambiarlo una vez publicado.
const SUPER_2D6 = [
  {
    titulo: "Verdulería · verduras",
    items: [
      ["lechuga", "Lechuga", "4 plantas"],
      ["espinaca", "Espinaca", "1 atado chico"],
      ["repollo", "Repollo blanco", "½ chico"],
      ["tomate", "Tomate", "13 (1,8 kg)"],
      ["cherry", "Tomates cherry", "4 bandejas (unos 60)"],
      ["cebolla", "Cebolla", "8", "4 son para el caldo"],
      ["ajo", "Ajo", "1 cabeza"],
      ["zanahoria", "Zanahoria", "22 (2,2 kg)", "8 son para el caldo"],
      ["zucchini", "Zucchini", "9"],
      ["berenjena", "Berenjena", "3"],
      ["morron", "Morrón", "5", "De distintos colores"],
      ["champinones", "Champiñones", "22 (2 bandejas)"],
      ["zapallo", "Zapallo", "1,2 kg", "800 g son para el caldo"],
      ["apio", "Apio", "1 planta"],
      ["pepino", "Pepino", "1"],
      ["remolacha", "Remolacha", "2"],
      ["brotes", "Brotes de soja", "1 bandeja (100 g)"],
      ["perejil", "Perejil", "1 atado"],
      ["albahaca", "Albahaca", "1 atado"],
    ],
  },
  {
    titulo: "Verdulería · frutas",
    items: [
      ["manzana", "Manzana", "9"],
      ["mandarina", "Mandarina", "14"],
      ["kiwi", "Kiwi", "8"],
      ["banana", "Banana chica", "4"],
      ["frutillas", "Frutillas", "20 (400 g)"],
      ["limon", "Limón", "8"],
    ],
  },
  {
    titulo: "Carnicería y pescadería",
    items: [
      ["pollo", "Pechuga de pollo", "1 kg", "Miércoles 500 g, viernes 240 g y domingo 240 g. Freezá las dos últimas"],
      ["picada", "Carne picada magra", "550 g", "Martes y miércoles"],
      ["lomo", "Lomo", "240 g", "Para el wok del viernes. Freezalo"],
      ["merluza", "Filet de merluza", "300 g", "O 240 g de salmón. Freezalo hasta el jueves"],
    ],
  },
  {
    titulo: "Lácteos, fiambres y huevos",
    items: [
      ["huevos", "Huevos", "3 docenas", "Son 36, contando un huevo por cada clara"],
      ["leche", "Leche descremada deslactosada", "3 litros"],
      ["leche-polvo", "Leche en polvo deslactosada", "80 g"],
      ["yogur", "Yogur firme deslactosado", "12", "Natural o de vainilla"],
      ["yogur-bebible", "Yogur bebible proteico sin lactosa", "2", "Si no conseguís, licuá un yogur firme deslactosado con un chorrito de leche deslactosada"],
      ["untable", "Queso untable light", "900 g", "Sin lactosa si conseguís"],
      ["ricota", "Ricota magra", "350 g", "Sin lactosa si conseguís"],
      ["por-salud", "Queso por salud light", "500 g", "Separalo en paquetes de 50 g"],
      ["queso-fetas", "Queso en fetas", "8 fetas"],
      ["jamon", "Jamón cocido", "14 fetas (280 g)", "Mirá que la etiqueta no diga harina ni lactosa"],
    ],
  },
  {
    titulo: "Almacén y dietética",
    items: [
      ["atun", "Atún al natural", "2 latas"],
      ["pure-tomate", "Puré de tomate", "600 g"],
      ["arroz", "Arroz integral o yamaní", "200 g"],
      ["avena", "Avena", "6 cdas (60 g)"],
      ["salvado", "Salvado de avena", "500 g", "300 g son para el pan. Si te quedó pan en el freezer, comprá 200 g"],
      ["almendras", "Almendras", "100 (120 g)"],
      ["nuez", "Nueces mariposa", "6"],
      ["mani", "Maní sin sal", "10"],
      ["chocolate", "Chocolate amargo 70%", "1 tableta chica", "Sin leche en los ingredientes"],
      ["chia", "Semillas de chía", "2 cdas"],
      ["semillas", "Semillas para el wok y los rollitos", "4 cditas"],
      ["tomates-secos", "Tomates secos", "4"],
      ["aceitunas", "Aceitunas verdes", "2"],
      ["soja", "Salsa de soja sin trigo (tamari)", "1 chica", "Mejor si es reducida en sodio"],
      ["helado", "Helado de agua", "2", "Para el miércoles"],
      ["bolsa-horno", "Bolsa para horno", "1"],
    ],
  },
  {
    titulo: "Fijate si ya tenés en casa",
    items: [
      ["infusiones", "Café, té, té de menta o mate"],
      ["edulcorante", "Edulcorante"],
      ["cacao", "Cacao amargo"],
      ["vainilla", "Esencia de vainilla"],
      ["polvo-hornear", "Polvo de hornear"],
      ["rocio", "Rocío vegetal"],
      ["mostaza", "Mostaza"],
      ["condimentos", "Sal, pimienta, canela, curry, pimentón, pimentón ahumado, ajo en polvo, orégano y laurel"],
      ["papel", "Papel manteca"],
    ],
  },
];

SEMANAS.unshift({
  id: "semana-d6-2",
  nombre: "Semana 2 (4 al 10 de enero)",
  desde: "2027-01-04", // hasta ese lunes, la app sigue abriendo en la semana anterior
  dias: SEMANA_2D6,
  personas: [0], // solo ella
  recetas: RECETAS_2D6,
  compras: SUPER_2D6,
  comprasNota: "Las cantidades son para 2 personas. Las recetas están escritas para una porción: hacé el doble, salvo el pan de salvado de avena y el pan nube.",
  basicos: { titulo: "Básicos: caldo y salsa de yogur", lista: BASICOS_2D6 },
  reemplazos: { titulo: "Reemplazos sin lactosa y sin harinas", lista: REEMPLAZOS_2D6 },
  entreno: {
    toma: 4,
    merienda: [
      {
        // Lunes es día de frutas, verduras y lácteos: la proteína es el yogur.
        lun: "Infusión con leche + 1 banana chica + 1 yogur deslactosado",
        // Miércoles es día HIPER: sin harinas ni frutas.
        mie: "Infusión con leche + cheesecake light con crema de cacao + 2 fetas de jamón",
      },
    ],
  },
  pesos: [{ ini: null, fin: null }],
});
