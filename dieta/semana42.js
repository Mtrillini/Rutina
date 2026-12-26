// Semana 4.2 (Yesi Nutri, Año Nuevo 2026/2027) adaptada a low FODMAP. Solo para ella.
// Sigue los criterios de la 4.1: sin yogur, sin banana y sin harinas; sin ajo ni cebolla,
// lácteos deslactosados y frutas low FODMAP (nada de manzana, pera ni pasas de uva).
// Sin lo que no le gusta: rúcula, brócoli, chauchas, ananá, garbanzos, postre de chocolate, mermelada,
// gelatina, mousse en polvo, mayonesa ni alcohol.
// Las siete tomas de cada día tienen algo de proteína, también las colaciones.
// Porciones según Monash: 5 frutillas (65 g) o 6 uvas por vez.
// "Infusión con leche" = 100 cc de leche descremada deslactosada. "Caldo" = caldo casero.

const SEMANA_42 = [
  {
    id: "lun", corto: "Lun", nombre: "Lunes 28", especial: "Día especial desintoxicante + proteína", objetivo: "Logré la especial",
    comidas: [
      ["Infusión con 200 cc de leche + 10 almendras + 1 huevo duro"],
      ["Licuado de naranja, frutillas y verdes + 2 claras duras"],
      ["Caldo + ensalada 3x2 con 120 g de pollo a la plancha o 1 lata de atún + té de menta o verde"],
      ["1 mandarina + 30 g de queso por salud"],
      ["Infusión con leche + 1 porción de torta de frutillas"],
      ["Chips de zanahoria con dip de 2 cdas de queso untable y verdeo"],
      ["Caldo + pollo a la cúrcuma (120 g) + ensalada de lechuga y pepino + té de menta o verde"],
    ],
  },
  {
    id: "mar", corto: "Mar", nombre: "Martes 29", especial: "", objetivo: "Competencia",
    comidas: [
      ["Infusión con leche + 1 rebanada de pan de salvado de avena + queso untable, canela y edulcorante + 1 feta de jamón"],
      ["10 almendras + 1 huevo duro + líquido"],
      ["Caldo + rolls de lechuga con 120 g de lomo o pollo en tiras y crema de queso, limón y pimentón + chips de zanahoria + 1 naranja"],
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
      ["Crema de cacao casera + líquido"],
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
      ["Caldo + 2 muffins de verdura al microondas + 100 g de pollo o merluza + ensalada de lechuga y cherry + cortado"],
    ],
  },
  {
    id: "sab", corto: "Sáb", nombre: "Sábado 2", especial: "", objetivo: "6 comidas",
    comidas: [
      ["Licuado de 5 frutillas con 100 cc de leche deslactosada + 10 almendras + 1 huevo revuelto"],
      ["Pudding de chía con leche deslactosada"],
      ["Caldo + caballa al verdeo (1 lata al natural) + ensalada + 1 mandarina"],
      ["Crema de cacao casera"],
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
      ["Caldo + brochettes de pollo (120 g) con crema de albahaca + ensalada de lechuga, espinaca y queso en hebras + 6 uvas"],
      ["Crema de cacao casera"],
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
    "Postre y mesa dulce: 5 frutillas, 1 kiwi, helado de agua, 10 almendras o nueces, maní con chocolate",
    "Las uvas de las 12: hasta 6 es la porción low FODMAP",
    "Brindis sin alcohol: agua con gas con frutillas y limón, bien fría, en copa",
  ],
  pasos: [
    "Pensá qué te funcionó el 24 y el 25 y repetilo. Lo que no, cambialo.",
    "Empezá por el plato principal: la proteína te llena y ayuda a no picotear.",
    "Evitá lo que más te inflama: pan dulce, budines y pan común, turrón con miel, cebolla y ajo, arvejas, manzana, durazno, cerezas y sandía.",
    "Comé despacio y tomá agua durante la comida.",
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
  ingredientes: ["1 huevo duro", "2 cditas de queso untable", "½ cdita de mostaza (opcional)", "Perejil, limón, sal y pimienta"],
  pasos: ["Cortá el huevo al medio y sacá la yema.", "Pisá la yema con el resto de los ingredientes.", "Rellená las claras."],
};

const PUDDING_CHIA = {
  titulo: "Pudding de chía",
  ingredientes: ["2 cdas de semillas de chía", "100 cc de leche deslactosada", "1 cda de leche en polvo deslactosada (suma proteína)", "Edulcorante y canela"],
  pasos: ["Mezclá todo la noche anterior y dejalo en la heladera."],
  nota: "Reemplaza al yogur.",
};

const CREMA_CACAO = {
  titulo: "Crema de cacao casera",
  ingredientes: ["3 cdas de queso untable light", "1 cda de leche en polvo deslactosada", "1 cdita de cacao amargo", "1 chorrito de leche deslactosada", "Edulcorante y canela"],
  pasos: ["Batí todo hasta que quede cremoso y sin grumos.", "Dejala 30 minutos en la heladera."],
  nota: "Es una porción. Reemplaza al postre y a la mousse comprados. El sábado hacé doble y guardá la del domingo.",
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
    ingredientes: ["½ naranja", "3 frutillas (en vez de ½ manzana)", "¼ de pepino y un puñado de espinaca (en vez del apio)", "Jugo de 1 limón y una pizca de jengibre", "Al lado: 2 claras duras"],
    pasos: ["Licuá todo con agua fría y hielo. No lo cueles."],
  },
  "lun-2": {
    titulo: "Ensalada 3x2 con pollo o atún",
    ingredientes: [
      "3 crudas: tomate, lechuga y pepino (o zucchini rallado)",
      "2 cocidas: zanahoria y zapallo",
      "120 g de pollo a la plancha o 1 lata de atún al natural",
      "2 cditas de semillas, limón y sal",
    ],
    pasos: ["Herví la zanahoria y el zapallo en cubos, y dejalos enfriar.", "Cociná el pollo a la plancha con limón y sal.", "Mezclá todo y aliñá."],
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
    titulo: "Rolls de lechuga con lomo o pollo",
    ingredientes: [
      "120 g de lomo o pollo en tiras",
      "Hojas de lechuga grandes",
      "Crema: 2 cdas de queso untable, 1 cdita de aceite de ajo, limón, sal y pimentón",
      "Chips: 1 zanahoria en láminas finas",
    ],
    pasos: [
      "Horneá las láminas de zanahoria a 180 °C con sal, 15 a 20 minutos, dándolas vuelta.",
      "Mezclá los ingredientes de la crema.",
      "Salteá el lomo o el pollo en sartén bien caliente.",
      "Untá las hojas con la crema, poné la carne, espolvoreá pimentón y enrollá.",
    ],
    nota: "En el PDF es hummus: cambié los garbanzos por la crema de queso.",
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
  "mie-3": CREMA_CACAO,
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
    ingredientes: ["1 lata de atún al natural", "3 crudas: lechuga, tomate y zanahoria rallada", "2 cocidas: zucchini y zapallo", "Limón, sal y 1 cdita de aceite de oliva"],
    pasos: ["Herví el zucchini y el zapallo, y dejalos enfriar.", "Mezclá todo con el atún y aliñá."],
    nota: "Almuerzo liviano pero con proteína, para no llegar con hambre a la cena.",
  },
  "jue-4": PUDDING_CHIA,
  "jue-6": GUIA_ANO_NUEVO,
  "vie-1": HUEVO_RELLENO,
  "vie-2": GUIA_ANO_NUEVO,
  "vie-6": {
    titulo: "Muffins de verdura al microondas",
    ingredientes: ["1 huevo + 1 clara", "Zucchini, zanahoria o espinaca (sin cebolla ni champiñones frescos)", "Condimentos a gusto", "100 g de pechuga o merluza a la plancha", "Ensalada de lechuga y cherry"],
    pasos: ["Batí el huevo y la clara con la verdura bien escurrida.", "Repartí en 2 moldes de silicona y cociná 1 minuto en microondas. Si no cuajó, 30 segundos más.", "Serví con el pollo o la merluza y la ensalada."],
  },
  "sab-1": PUDDING_CHIA,
  "sab-2": {
    titulo: "Caballa al verdeo",
    ingredientes: ["1 lata de caballa al natural", "Lo verde de 2 verdeos y de 1 puerro (en vez de cebolla)", "½ morrón rojo en tiras", "1 cdita de aceite de ajo, limón, pimentón y sal", "Ensalada de hojas verdes y tomate"],
    pasos: ["Rehogá el morrón, el verdeo y el puerro con el aceite de ajo, 5 minutos.", "Sumá la caballa escurrida, el limón y el pimentón, y calentá 2 minutos.", "Serví con la ensalada."],
    nota: "El PDF no trae la receta de la encebollada: la armé sin cebolla. También sale con atún.",
  },
  "sab-3": CREMA_CACAO,
  "sab-4": {
    titulo: "Arroz con leche con proteína",
    ingredientes: ["½ frasco de yogur Dahi (como medida) de arroz común", "1 taza de leche descremada deslactosada", "2 cdas de leche en polvo deslactosada (suma proteína)", "Ralladura de limón o naranja, canela y edulcorante"],
    pasos: ["Lavá el arroz y hervilo en agua hasta que esté al dente. Escurrilo.", "Sumá la leche mezclada con la leche en polvo, la ralladura, la canela y el edulcorante.", "Cociná a fuego bajo, revolviendo, hasta que quede cremoso."],
    nota: "Salen 2 porciones, una para cada uno. El arroz es bajo en FODMAP.",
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
      "Ensalada de lechuga y espinaca con 20 g de queso en hebras",
    ],
    pasos: ["Armá 2 brochettes intercalando pollo y verduras, y rocialas con rocío vegetal.", "Grillá hasta que el pollo esté cocido y las verduras blandas.", "Procesá la crema y servila arriba."],
    nota: "Opción fácil: pollo grillado con ensalada.",
  },
  "dom-3": CREMA_CACAO,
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
// y 4 tandas de caldo), para 2 personas que comen lo mismo, y redondeé para arriba.
// La torta, el pan de salvado y el arroz con leche se hacen una sola vez: rinden para los dos. Cada producto: [id, nombre, cantidad, nota].
// El id guarda el tilde: no cambiarlo una vez publicado.
const SUPER_42 = [
  {
    titulo: "Verdulería · verduras",
    items: [
      ["lechuga", "Lechuga", "6 plantas"],
      ["espinaca", "Espinaca", "2 atados chicos"],
      ["tomate", "Tomate", "16 (2 kg)"],
      ["cherry", "Tomates cherry", "4 bandejas (unos 60)"],
      ["zanahoria", "Zanahoria", "20 (2 kg)", "8 son para el caldo"],
      ["pepino", "Pepino", "4"],
      ["zucchini", "Zucchini", "6"],
      ["morron", "Morrón rojo", "4"],
      ["zapallo", "Zapallo", "1,8 kg", "Para el caldo y las ensaladas del lunes y el jueves"],
      ["verdeo", "Verdeo", "26 (unos 4 atados)", "Se usa solo la parte verde"],
      ["puerro", "Puerro", "8", "Se usa solo la parte verde"],
      ["perejil", "Perejil", "2 atados"],
      ["albahaca", "Albahaca", "2 atados"],
      ["jengibre", "Jengibre", "1 trozo chico"],
      ["ajo", "Ajo", "1 cabeza", "Solo para el aceite de ajo: se cuela y se tira"],
    ],
  },
  {
    titulo: "Verdulería · frutas",
    items: [
      ["frutillas", "Frutillas", "1,1 kg", "300 g son para la torta del lunes"],
      ["naranja", "Naranja", "8"],
      ["limon", "Limón", "10"],
      ["kiwi", "Kiwi", "6"],
      ["mandarina", "Mandarina", "4"],
      ["uvas", "Uvas", "1 racimo chico", "Hasta 6 por vez"],
    ],
  },
  {
    titulo: "Carnicería y pescadería",
    items: [
      ["pollo", "Pechuga de pollo", "1,6 kg", "Freezá la del viernes (200 g) y la del domingo (440 g)"],
      ["lomo", "Lomo", "800 g", "Martes, miércoles y sábado. Freezá la porción del sábado"],
    ],
  },
  {
    titulo: "Lácteos, fiambres y huevos",
    items: [
      ["huevos", "Huevos", "6 docenas", "Son unos 70, contando un huevo por cada clara"],
      ["leche", "Leche descremada deslactosada", "5 litros"],
      ["leche-polvo", "Leche en polvo deslactosada", "200 g"],
      ["untable", "Queso untable light", "1,2 kg"],
      ["por-salud", "Queso por salud light", "500 g"],
      ["queso-fetas", "Queso en fetas", "6 fetas"],
      ["queso-hebras", "Queso en hebras", "40 g"],
      ["mozzarella", "Mozzarella light", "100 g", "Para los pinchos capresse"],
      ["jamon", "Jamón cocido", "20 fetas (400 g)", "Que no tenga cebolla ni ajo"],
    ],
  },
  {
    titulo: "Almacén",
    items: [
      ["atun", "Atún al natural", "2 latas"],
      ["caballa", "Caballa al natural", "2 latas"],
      ["salvado", "Salvado de avena", "350 g", "Un pan alcanza para los dos. Si te quedó en el freezer, comprá solo 4 cdas"],
      ["harina", "Harina de avena o de arroz", "100 g", "Para la torta de frutillas: una alcanza para los dos"],
      ["arroz", "Arroz común", "1 paquete chico"],
      ["almendras", "Almendras", "80 (100 g)"],
      ["nuez", "Nueces", "2"],
      ["chia", "Semillas de chía", "8 cdas (100 g)"],
      ["semillas", "Semillas para la ensalada", "4 cditas"],
      ["helado", "Helado de agua", "4", "Miércoles y jueves"],
      ["pancakes", "Pancakes salados de avena y quinoa", "50 g", "Solo si entrenan el jueves"],
      ["aceitunas", "Aceitunas", "4"],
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
      ["condimentos", "Sal, pimienta, canela, cúrcuma, pimentón, comino, orégano, nuez moscada y laurel"],
      ["papel", "Papel manteca"],
    ],
  },
  {
    titulo: "Para las fiestas, si cocinás vos",
    items: [
      ["fiestas-principal", "Carne, pollo o pescado", "120 g por persona y comida", "Cena del 31 y almuerzo del 1"],
      ["fiestas-agua-gas", "Agua con gas", "2 botellas", "Para el brindis, con frutillas y limón"],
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
  comprasNota: "Las cantidades son para 2 personas. Las recetas están escritas para una porción: hacé el doble, salvo la torta, el pan de salvado y el arroz con leche.",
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
