// Semana 4.2 (Yesi Nutri, Año Nuevo 2026/2027) adaptada a low FODMAP. Solo para ella.
// Sigue los criterios de la 4.1: sin yogur, sin banana y sin harinas; sin ajo ni cebolla,
// lácteos deslactosados y frutas low FODMAP (nada de manzana, pera ni pasas de uva).
// Las siete tomas de cada día tienen algo de proteína, también las colaciones.
// Porciones según Monash: 5 frutillas (65 g) o 6 uvas por vez.
// "Infusión con leche" = 100 cc de leche descremada deslactosada. "Caldo" = caldo casero.

const SEMANA_42 = [
  {
    id: "lun", corto: "Lun", nombre: "Lunes 28", especial: "Día especial desintoxicante + proteína", objetivo: "Logré la especial",
    comidas: [
      ["Infusión con 200 cc de leche + 10 almendras + 1 huevo duro"],
      ["Licuado de naranja, ananá y verdes + 2 claras duras"],
      ["Caldo + ensalada 3x2 con 120 g de pollo a la plancha o 1 lata de atún + gelatina light"],
      ["1 mandarina + 30 g de queso por salud"],
      ["Infusión con leche + 1 porción de torta de frutillas"],
      ["Chips de zanahoria con dip de 2 cdas de queso untable y verdeo"],
      ["Caldo + pollo a la cúrcuma (120 g) + ensalada de lechuga y pepino + gelatina light"],
    ],
  },
  {
    id: "mar", corto: "Mar", nombre: "Martes 29", especial: "", objetivo: "Competencia",
    comidas: [
      ["Infusión con leche + 1 rebanada de pan de salvado de avena + queso untable + mermelada light sin polioles + 1 feta de jamón"],
      ["10 almendras + 1 huevo duro + líquido"],
      ["Caldo + hummus sin ajo (¼ taza de garbanzos) en hojas de lechuga con 120 g de lomo o pollo en tiras + chips de zanahoria + 1 naranja"],
      ["5 frutillas + 30 g de queso por salud + líquido"],
      ["Infusión con leche + tostado en pan nube con 1 feta de jamón y 1 de queso"],
      ["5 tomates cherry + 2 claras duras"],
      ["Caldo + bombas de pollo (120 g) + ensalada + 1 kiwi"],
    ],
  },
  {
    id: "mie", corto: "Mié", nombre: "Miércoles 30", especial: "Día especial HIPER: sin verduras, frutas ni harinas", objetivo: "3x3",
    comidas: [
      ["Infusión con leche + 1 feta de jamón + 1 feta de queso + 1 huevo revuelto"],
      ["1 vaso de leche deslactosada fría con cacao y canela + 2 claras duras"],
      ["Caldo colado + pollo (120 g) con salsa de queso y jamón + helado de agua"],
      ["Mousse light con leche deslactosada + copete de queso untable + líquido"],
      ["Infusión con leche + tortilla de queso (2 claras)"],
      ["Café con leche + 1 feta de jamón"],
      ["Caldo colado + sándwich de lomo (120 g) en pan nube con salsa de mostaza + cortado"],
    ],
  },
  {
    id: "jue", corto: "Jue", nombre: "Jueves 31 · Fin de Año", especial: "Fin de Año", objetivo: "Llegar sin hambre y disfrutar la cena",
    comidas: [
      ["Café con leche + revuelto de 1 huevo y 1 clara + tomate"],
      ["1 naranja + 30 g de queso por salud + líquido"],
      ["Caldo + ensalada con 1 lata de atún al natural + helado de agua"],
      ["2 claras duras + líquido"],
      ["Pudding de chía con leche deslactosada + 5 frutillas + 10 almendras"],
      ["2 pinchos capresse (cherry, mozzarella light y albahaca)"],
      ["Cena de Fin de Año: el plato principal siempre con carne, pollo o pescado (120 g). Entrada, postre, mesa dulce y brindis: elegí lo que más te gusta (mirá la guía)"],
    ],
  },
  {
    id: "vie", corto: "Vie", nombre: "Viernes 1 · Año Nuevo", especial: "Año Nuevo", objetivo: "Retomar los hábitos, sin culpa",
    comidas: [
      ["Licuado de 5 frutillas con 100 cc de leche deslactosada + 30 g de queso"],
      ["Huevo relleno sin ajo + líquido"],
      ["Almuerzo de Año Nuevo: el plato principal siempre con carne, pollo o pescado (120 g). Lo demás, elegí lo que más te gusta (mirá la guía)"],
      ["Opcional, si tenés hambre: 2 claras duras + líquido"],
      ["Opcional, si tenés hambre: infusión con leche + 1 feta de jamón y 1 de queso + 1 kiwi"],
      ["Opcional: 5 tomates cherry con 2 cdas de queso untable"],
      ["Caldo + 2 muffins de verdura al microondas + 100 g de pollo o merluza + ensalada de rúcula y cherry + cortado"],
    ],
  },
  {
    id: "sab", corto: "Sáb", nombre: "Sábado 2", especial: "", objetivo: "6 comidas",
    comidas: [
      ["Licuado de 5 frutillas con 100 cc de leche deslactosada + 10 almendras + 1 huevo revuelto"],
      ["Pudding de chía con leche deslactosada"],
      ["Caldo + caballa al verdeo (1 lata al natural) + ensalada + 1 mandarina"],
      ["Postre de chocolate light deslactosado + copete de queso untable"],
      ["Arroz con leche deslactosada y proteína extra (1 pote chico)"],
      ["Huevo relleno sin ajo"],
      ["Caldo + 2 tacos light de lomo (120 g) + 1 kiwi"],
    ],
  },
  {
    id: "dom", corto: "Dom", nombre: "Domingo 3", especial: "", objetivo: "6 comidas + movimiento",
    comidas: [
      ["Infusión con leche + revuelto de 1 huevo y 1 clara"],
      ["1 naranja + 1 feta de jamón + líquido"],
      ["Caldo + brochettes de pollo (120 g) con crema de albahaca + ensalada de rúcula y queso en hebras + 6 uvas"],
      ["Postre de chocolate light deslactosado + copete de queso untable"],
      ["Infusión con leche + 1 porción de torta de frutillas"],
      ["5 tomates cherry + 2 claras duras"],
      ["Caldo + fugazetta light de verdeo con 100 g de pollo desmenuzado + ensalada de tomate y zanahoria + cortado"],
    ],
  },
];

const GUIA_ANO_NUEVO = {
  titulo: "Guía para la mesa de Fin de Año y Año Nuevo",
  ingredientes: [
    "Plato principal, siempre con proteína (120 g): pollo, cerdo, peceto, vitel toné, lengua, pescado, carnes al horno o a la parrilla",
    "Entradas aptas: tomates rellenos de atún, huevos rellenos, matambre, arrollados de jamón y queso, ensaladas sin cebolla",
    "Ensalada rusa: mejor sin arvejas (papa, zanahoria y huevo están bien)",
    "Postre y mesa dulce: 5 frutillas, ananá, gelatina, 10 almendras o nueces, maní con chocolate",
    "Las uvas de las 12: hasta 6 es la porción low FODMAP",
    "Brindis: 1 copa de espumante o vino. Mejor que la sidra, que es de manzana",
  ],
  pasos: [
    "Pensá qué te funcionó el 24 y el 25 y repetilo. Lo que no, cambialo.",
    "Empezá por el plato principal: la proteína te llena y ayuda a no picotear.",
    "Evitá lo que más te inflama: pan dulce, budines y pan común, turrón con miel, cebolla y ajo, arvejas, manzana, durazno, cerezas y sandía.",
    "Comé despacio y alterná cada copa con un vaso de agua.",
    "Si te pasás, no compenses ni te saltees comidas al otro día: seguí el plan como está.",
  ],
  nota: "La idea de la nutri es elegir a conciencia y disfrutar sin culpa. Esta guía solo marca qué te puede caer mal por el SIBO.",
};

const TORTA_FRUTILLAS = {
  titulo: "Torta de frutillas (en vez de manzana)",
  ingredientes: [
    "300 g de frutillas en rodajas (en vez de 4 manzanas)",
    "3 huevos + 2 claras",
    "150 cc de leche deslactosada",
    "100 g de harina de avena o de arroz",
    "60 g de leche en polvo deslactosada",
    "Edulcorante (sucralosa o stevia) y canela",
  ],
  pasos: [
    "Mezclá todo menos las frutillas, hasta que no queden grumos.",
    "Sumá las frutillas y volcá en un molde con rocío vegetal.",
    "Horno a 180 °C unos 45 minutos, o freidora de aire a 170 °C unos 40 minutos.",
    "Cortá en 8 porciones. Guardá la del domingo en el freezer.",
  ],
  nota: "Las 2 claras y la leche en polvo suman proteína: unos 8 g por porción. La nutri la cuenta como sin harinas porque lleva avena.",
};

const HUEVO_RELLENO = {
  titulo: "Huevo relleno sin ajo",
  ingredientes: ["1 huevo duro", "1 cdita de queso untable", "1 cdita de mayonesa light (sin ajo ni cebolla)", "Perejil, limón, sal y pimienta"],
  pasos: ["Cortá el huevo al medio y sacá la yema.", "Pisá la yema con el resto de los ingredientes.", "Rellená las claras."],
};

const PUDDING_CHIA = {
  titulo: "Pudding de chía",
  ingredientes: ["2 cdas de semillas de chía", "100 cc de leche deslactosada", "1 cda de leche en polvo deslactosada (suma proteína)", "Edulcorante y canela"],
  pasos: ["Mezclá todo la noche anterior y dejalo en la heladera."],
  nota: "Reemplaza al yogur.",
};

const PAN_NUBE = {
  titulo: "Tostado en pan nube",
  ingredientes: [
    "Pan nube (salen 4 discos): 2 huevos, 2 cdas de queso crema, ½ cdita de polvo de hornear, pizca de sal",
    "Para 1 tostado: 2 discos, 1 feta de jamón y 1 de queso",
  ],
  pasos: [
    "Separá claras y yemas. Mezclá las yemas con el queso crema y la sal.",
    "Batí las claras con el polvo de hornear a punto nieve y uní todo con movimientos envolventes.",
    "Formá 4 discos sobre papel manteca: horno a 150 °C unos 20 minutos.",
    "Armá el tostado y calentalo en sartén o tostadora.",
  ],
  nota: "Guardá los otros 2 discos para el sándwich de lomo del miércoles.",
};

const RECETAS_42 = {
  "lun-1": {
    titulo: "Licuado de fruta y verdura",
    ingredientes: ["½ naranja", "2 rodajas de ananá (en vez de ½ manzana)", "¼ de pepino y un puñado de espinaca (en vez del apio)", "Jugo de 1 limón y una pizca de jengibre", "Al lado: 2 claras duras"],
    pasos: ["Licuá todo con agua fría y hielo. No lo cueles."],
  },
  "lun-2": {
    titulo: "Ensalada 3x2 con pollo o atún",
    ingredientes: [
      "3 crudas: tomate, lechuga y pepino (o zucchini rallado)",
      "2 cocidas: zanahoria y brócoli (solo las flores)",
      "120 g de pollo a la plancha o 1 lata de atún al natural",
      "2 cditas de semillas, limón y sal",
    ],
    pasos: ["Herví la zanahoria y el brócoli.", "Cociná el pollo a la plancha con limón y sal.", "Mezclá todo y aliñá."],
    nota: "El PDF la trae solo de verduras. Le sumé la proteína y saqué el apio y la cebolla.",
  },
  "lun-4": TORTA_FRUTILLAS,
  "lun-6": {
    titulo: "Pollo a la cúrcuma",
    ingredientes: ["120 g de pechuga", "100 cc de leche deslactosada", "1 cdita de maicena", "1 cdita de cúrcuma, sal y pimienta", "Ensalada de lechuga y pepino (sin apio)"],
    pasos: [
      "Mezclá en frío la leche, la maicena y la cúrcuma.",
      "Cociná a fuego bajo sin dejar de revolver, hasta que espese.",
      "Salpimentá el pollo, hacelo a la plancha y bañalo con la salsa.",
    ],
    nota: "Opción fácil: mezclá la cúrcuma con 1 cda de queso untable.",
  },
  "mar-0": {
    titulo: "Pan de salvado de avena",
    ingredientes: ["3 huevos", "300 g de salvado de avena", "3 cdas de queso crema", "1 cda de polvo de hornear", "Casi 1 vaso de agua"],
    pasos: ["Mezclá todo y volcalo en una budinera.", "Freidora de aire a 160 °C, 30 a 40 minutos (u horno medio).", "Dejalo enfriar, cortalo en rebanadas y freezalo."],
    nota: "Reemplaza las rieras. Si te quedó de la semana pasada en el freezer, usá ese.",
  },
  "mar-2": {
    titulo: "Hummus sin ajo en lechuga con lomo o pollo",
    ingredientes: [
      "¼ taza de garbanzos de lata, bien enjuagados (el PDF pide ½ lata: es mucho para el SIBO)",
      "1 cdita de aceite de ajo (en vez del ajo en polvo), limón, sal y pimentón",
      "Hojas de lechuga grandes",
      "120 g de lomo o pollo en tiras",
      "Chips: 1 zanahoria en láminas finas",
    ],
    pasos: [
      "Horneá las láminas de zanahoria a 180 °C con sal, 15 a 20 minutos, dándolas vuelta.",
      "Procesá los garbanzos con el aceite de ajo, el limón, sal y un poco de agua limpia (no la de la lata).",
      "Salteá el lomo o el pollo en sartén bien caliente.",
      "Untá las hojas con hummus, poné la carne, espolvoreá pimentón y enrollá.",
    ],
    nota: "Si los garbanzos te caen mal, usá 2 cdas de queso untable con limón y pimentón.",
  },
  "mar-4": PAN_NUBE,
  "mar-6": {
    titulo: "Bombas de pollo",
    ingredientes: [
      "120 g de pechuga",
      "Lo verde de 1 verdeo (en vez de cebolla) y 1 cdita de aceite de ajo",
      "Morrón rojo, perejil, comino y sal",
      "1 cda de maicena",
      "Salsa: 2 cdas de queso untable, limón, verdeo, sal y pimienta",
    ],
    pasos: ["Procesá todo y sumá la maicena al final.", "Formá albóndigas y ponelas en placa con papel manteca.", "Horno a 200 °C, 30 minutos, hasta que estén doradas.", "Serví con la salsa y la ensalada."],
    nota: "Opción fácil: pollo grillado + ensalada.",
  },
  "mie-2": {
    titulo: "Pollo con salsa de queso y jamón",
    ingredientes: ["120 g de pechuga", "2 cdas de queso untable", "50 cc de leche deslactosada", "1 feta de jamón picada", "Nuez moscada, sal y pimienta"],
    pasos: ["Cociná el pollo a la plancha.", "Aparte, calentá a fuego bajo la leche con el queso untable hasta que quede cremoso.", "Sumá el jamón y los condimentos, y bañá el pollo."],
    nota: "El PDF no trae la receta: la armé con lo que figura en la grilla. Día HIPER, sin verduras.",
  },
  "mie-4": {
    titulo: "Tortilla de queso",
    ingredientes: ["2 claras", "50 g de queso por salud light rallado", "1 cda de queso untable", "Orégano, sal y pimienta"],
    pasos: ["Batí las claras con sal y pimienta, y sumá los quesos y el orégano.", "Cociná en sartén antiadherente chica, a fuego bajo, de los dos lados."],
  },
  "mie-6": {
    titulo: "Sándwich de lomo en pan nube",
    ingredientes: ["120 g de lomo", "2 discos de pan nube (los del martes)", "Salsa: 1 cda de queso untable, 1 cdita de mostaza y pimienta"],
    pasos: ["Hacé el lomo a la plancha, bien caliente.", "Mezclá la salsa y untá los panes.", "Armá el sándwich y servilo enseguida."],
    nota: "Va sin lechuga ni tomate porque es día HIPER. El PDF no trae la receta.",
  },
  "jue-2": {
    titulo: "Ensalada con atún",
    ingredientes: ["1 lata de atún al natural", "3 crudas: lechuga, tomate y zanahoria rallada", "2 cocidas: chauchas y zapallo", "Limón, sal y 1 cdita de aceite de oliva"],
    pasos: ["Herví las chauchas y el zapallo, y dejalos enfriar.", "Mezclá todo con el atún y aliñá."],
    nota: "Almuerzo liviano pero con proteína, para no llegar con hambre a la cena.",
  },
  "jue-4": PUDDING_CHIA,
  "jue-6": GUIA_ANO_NUEVO,
  "vie-1": HUEVO_RELLENO,
  "vie-2": GUIA_ANO_NUEVO,
  "vie-6": {
    titulo: "Muffins de verdura al microondas",
    ingredientes: ["1 huevo + 1 clara", "Zucchini, zanahoria o espinaca (sin cebolla ni champiñones frescos)", "Condimentos a gusto", "100 g de pechuga o merluza a la plancha", "Ensalada de rúcula y cherry"],
    pasos: ["Batí el huevo y la clara con la verdura bien escurrida.", "Repartí en 2 moldes de silicona y cociná 1 minuto en microondas. Si no cuajó, 30 segundos más.", "Serví con el pollo o la merluza y la ensalada."],
  },
  "sab-1": PUDDING_CHIA,
  "sab-2": {
    titulo: "Caballa al verdeo",
    ingredientes: ["1 lata de caballa al natural", "Lo verde de 2 verdeos y de 1 puerro (en vez de cebolla)", "½ morrón rojo en tiras", "1 cdita de aceite de ajo, limón, pimentón y sal", "Ensalada de hojas verdes y tomate"],
    pasos: ["Rehogá el morrón, el verdeo y el puerro con el aceite de ajo, 5 minutos.", "Sumá la caballa escurrida, el limón y el pimentón, y calentá 2 minutos.", "Serví con la ensalada."],
    nota: "El PDF no trae la receta de la encebollada: la armé sin cebolla. También sale con atún.",
  },
  "sab-4": {
    titulo: "Arroz con leche con proteína",
    ingredientes: ["½ frasco de yogur Dahi (como medida) de arroz común", "1 taza de leche descremada deslactosada", "2 cdas de leche en polvo deslactosada (suma proteína)", "Ralladura de limón o naranja, canela y edulcorante"],
    pasos: ["Lavá el arroz y hervilo en agua hasta que esté al dente. Escurrilo.", "Sumá la leche mezclada con la leche en polvo, la ralladura, la canela y el edulcorante.", "Cociná a fuego bajo, revolviendo, hasta que quede cremoso."],
    nota: "Salen 2 porciones: comé una y guardá la otra. El arroz es bajo en FODMAP.",
  },
  "sab-5": HUEVO_RELLENO,
  "sab-6": {
    titulo: "Tacos light de lomo",
    ingredientes: ["120 g de lomo en tiras finas", "2 hojas grandes de lechuga o repollo blanco, como tortilla", "Morrón en tiras y lo verde del verdeo", "Tomate picado, limón y cilantro o perejil", "Comino, pimentón y sal", "1 cda de queso untable"],
    pasos: ["Saltá el morrón y el verdeo con rocío vegetal, y reservá.", "Dorá el lomo con los condimentos a fuego fuerte.", "Rellená las hojas con el lomo, las verduras, el tomate y el queso untable."],
    nota: "El PDF no trae la receta. Si querés tortilla, usá de maíz 100%, no de trigo.",
  },
  "dom-2": {
    titulo: "Brochettes de pollo con crema de albahaca",
    ingredientes: [
      "120 g de pollo en cubos",
      "Morrones, cherry y zucchini en cuadrados (sin cebolla)",
      "Crema: ½ taza de albahaca, 1 cdita de aceite de ajo (en vez del diente de ajo), 2 cdas de caldo casero, 1 nuez, sal y pimienta",
      "Ensalada de rúcula con 20 g de queso en hebras",
    ],
    pasos: ["Armá 2 brochettes intercalando pollo y verduras, y rocialas con rocío vegetal.", "Grillá hasta que el pollo esté cocido y las verduras blandas.", "Procesá la crema y servila arriba."],
    nota: "Opción fácil: pollo grillado con ensalada.",
  },
  "dom-4": { ...TORTA_FRUTILLAS, nota: "Es la porción que guardaste el lunes. Unos 8 g de proteína." },
  "dom-6": {
    titulo: "Fugazetta light de verdeo con pollo",
    ingredientes: [
      "Lo verde de 3 verdeos y de 1 puerro (en vez de la cebolla)",
      "1 huevo + 1 clara",
      "2 cdas de salvado de avena",
      "50 g de queso por salud light: 20 g para la masa y 30 g para arriba",
      "100 g de pollo cocido desmenuzado",
      "Tomate, albahaca, 2 aceitunas, orégano, sal y pimienta",
    ],
    pasos: ["Mezclá el verdeo, el puerro, el huevo, la clara, el salvado, 20 g de queso y los condimentos. Dejá reposar 20 minutos.", "Volcá en una pizzera individual con rocío vegetal y horneá 15 minutos a horno moderado.", "Poné el pollo, el resto del queso, el tomate, la albahaca y las aceitunas, y horneá hasta que se derrita."],
    nota: "Opción fácil: ensalada de 4 componentes + huevo duro + pollo.",
  },
};

// Lista del súper: sumé las cantidades del menú y de las recetas (con las meriendas de entreno
// y 2 tandas de caldo) y redondeé para arriba. Cada producto: [id, nombre, cantidad, nota].
// El id guarda el tilde: no cambiarlo una vez publicado.
const SUPER_42 = [
  {
    titulo: "Verdulería · verduras",
    items: [
      ["lechuga", "Lechuga", "2 plantas"],
      ["rucula", "Rúcula", "1 atado"],
      ["espinaca", "Espinaca", "1 atado chico"],
      ["tomate", "Tomate", "8 (1 kg)"],
      ["cherry", "Tomates cherry", "2 bandejas (unos 30)"],
      ["zanahoria", "Zanahoria", "10 (1 kg)", "4 son para el caldo"],
      ["pepino", "Pepino", "2"],
      ["zucchini", "Zucchini", "2"],
      ["morron", "Morrón rojo", "2"],
      ["zapallo", "Zapallo", "1 trozo (700 g)", "Para el caldo y la ensalada del jueves"],
      ["brocoli", "Brócoli", "1 chico"],
      ["chauchas", "Chauchas", "100 g"],
      ["verdeo", "Verdeo", "13 (unos 2 atados)", "Se usa solo la parte verde"],
      ["puerro", "Puerro", "4", "Se usa solo la parte verde"],
      ["perejil", "Perejil", "1 atado"],
      ["albahaca", "Albahaca", "1 atado"],
      ["jengibre", "Jengibre", "1 trozo chico"],
      ["ajo", "Ajo", "1 cabeza", "Solo para el aceite de ajo: se cuela y se tira"],
    ],
  },
  {
    titulo: "Verdulería · frutas",
    items: [
      ["frutillas", "Frutillas", "600 g", "300 g son para la torta del lunes"],
      ["naranja", "Naranja", "4"],
      ["limon", "Limón", "5"],
      ["kiwi", "Kiwi", "3"],
      ["mandarina", "Mandarina", "2"],
      ["anana", "Ananá", "2 rodajas"],
      ["uvas", "Uvas", "1 racimo chico", "Hasta 6 por vez"],
    ],
  },
  {
    titulo: "Carnicería y pescadería",
    items: [
      ["pollo", "Pechuga de pollo", "800 g", "Freezá la del viernes (100 g) y la del domingo (220 g)"],
      ["lomo", "Lomo", "400 g", "Martes, miércoles y sábado. Freezá la porción del sábado"],
    ],
  },
  {
    titulo: "Lácteos, fiambres y huevos",
    items: [
      ["huevos", "Huevos", "3 docenas y media", "Son 39, contando un huevo por cada clara"],
      ["leche", "Leche descremada deslactosada", "3 litros"],
      ["leche-polvo", "Leche en polvo deslactosada", "100 g"],
      ["untable", "Queso untable light", "400 g"],
      ["por-salud", "Queso por salud light", "250 g"],
      ["queso-fetas", "Queso en fetas", "3 fetas"],
      ["queso-hebras", "Queso en hebras", "20 g"],
      ["mozzarella", "Mozzarella light", "50 g", "Para los pinchos capresse"],
      ["jamon", "Jamón cocido", "10 fetas (200 g)", "Que no tenga cebolla ni ajo"],
      ["postre", "Postre de chocolate light deslactosado", "2 potes"],
    ],
  },
  {
    titulo: "Almacén",
    items: [
      ["atun", "Atún al natural", "1 lata"],
      ["caballa", "Caballa al natural", "1 lata"],
      ["garbanzos", "Garbanzos", "1 lata"],
      ["salvado", "Salvado de avena", "350 g", "Si te quedó pan de salvado en el freezer, alcanza con 2 cdas"],
      ["harina", "Harina de avena o de arroz", "100 g", "Para la torta de frutillas"],
      ["arroz", "Arroz común", "1 paquete chico"],
      ["almendras", "Almendras", "40 (50 g)"],
      ["nuez", "Nueces", "1"],
      ["chia", "Semillas de chía", "4 cdas (50 g)"],
      ["semillas", "Semillas para la ensalada", "2 cditas"],
      ["mermelada", "Mermelada light", "1 frasco", "Sin polioles: sorbitol, maltitol ni xilitol"],
      ["gelatina", "Gelatina light", "1 sobre", "Sin polioles"],
      ["mousse", "Mousse light en polvo", "1 sobre", "Sin polioles. Se prepara con leche deslactosada"],
      ["helado", "Helado de agua", "2", "Miércoles y jueves"],
      ["pancakes", "Pancakes salados de avena y quinoa", "25 g", "Solo si entrenás el jueves"],
      ["aceitunas", "Aceitunas", "2"],
    ],
  },
  {
    titulo: "Fijate si ya tenés en casa",
    items: [
      ["infusiones", "Café, té o mate"],
      ["edulcorante", "Edulcorante (sucralosa o stevia)"],
      ["cacao", "Cacao amargo"],
      ["maicena", "Maicena"],
      ["polvo-hornear", "Polvo de hornear"],
      ["aceite", "Aceite de oliva"],
      ["rocio", "Rocío vegetal"],
      ["mostaza", "Mostaza"],
      ["mayonesa", "Mayonesa light", "", "Sin ajo ni cebolla"],
      ["condimentos", "Sal, pimienta, canela, cúrcuma, pimentón, comino, orégano, nuez moscada y laurel"],
      ["papel", "Papel manteca"],
    ],
  },
  {
    titulo: "Para las fiestas, si cocinás vos",
    items: [
      ["fiestas-principal", "Carne, pollo o pescado", "120 g por persona y comida", "Cena del 31 y almuerzo del 1"],
      ["fiestas-brindis", "Espumante o vino", "1 botella", "Mejor que la sidra, que es de manzana"],
    ],
  },
];

SEMANAS.unshift({
  id: "semana-4-2",
  nombre: "Semana 4.2 (Año Nuevo)",
  dias: SEMANA_42,
  personas: [0], // solo ella
  recetas: RECETAS_42,
  compras: SUPER_42,
  entreno: {
    toma: 4,
    merienda: [
      {
        lun: "Infusión con leche + 1 porción de torta de frutillas + 1 huevo duro",
        // Miércoles es día HIPER: sin harinas ni pancakes.
        mie: "Infusión con leche + tortilla de queso (2 claras) + 2 fetas de jamón",
        jue: "Pancakes salados de avena y quinoa (2 cdas, 25 g) con queso untable y 1 feta de jamón + 5 frutillas",
      },
    ],
  },
  pesos: [{ ini: null, fin: null }],
});
