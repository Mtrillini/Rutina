// Recetas de almuerzos y cenas de la Semana 3, adaptadas a low FODMAP.
// Clave: "<día>-<toma>" (2 = Almuerzo, 6 = Cena).
// Las cantidades son para ella; para él se duplica la proteína salvo que diga otra cosa.

const RECETAS = {
  "lun-2": {
    titulo: "Mini matambre de carne",
    ingredientes: [
      "1 kg de carne vacuna fileteada fina (alcanza para varias comidas)",
      "2 zanahorias grandes ralladas",
      "2 huevos duros",
      "100 g de queso en hebras",
      "1/2 morrón rojo en tiras",
      "Perejil, sal y ají molido",
      "1 cda de aceite de ajo (en vez de los 4 dientes de ajo)",
      "1 cda de mostaza + 1 cda de salsa barbacoa casera (ver Básicos)",
    ],
    pasos: [
      "Estirá los filetes, pincelalos con el aceite de ajo, la mostaza y la barbacoa. Salá y espolvoreá perejil y ají.",
      "Repartí encima la zanahoria, el morrón, el queso y el huevo duro en rodajas.",
      "Enrollá bien apretado, envolvé en papel film y atá.",
      "Herví 40 minutos, o envolvé en aluminio y hacelo al horno a 180 °C unos 45 minutos.",
      "Dejá enfriar antes de cortar. Se come frío o recalentado.",
    ],
    nota: "Opción fácil: carne a la plancha con barbacoa casera + puré de cabutia + ensalada.",
  },
  "lun-6": {
    titulo: "Tartitas individuales sin harina",
    ingredientes: [
      "1 huevo cada 2 tartitas",
      "1 cda de queso untable light por tartita",
      "1 feta de queso por tartita",
      "Tomate en rodajas, albahaca, sal y orégano",
    ],
    pasos: [
      "Aceitá moldes de muffin o una budinera chica y poné una feta de queso en el fondo de cada uno.",
      "Batí el huevo con el queso untable, la albahaca picada y los condimentos (sin cebolla).",
      "Volcá la mezcla sobre el queso y terminá con una rodaja de tomate.",
      "Horno a 180 °C, 15 a 20 minutos, o freidora de aire 10 minutos, hasta que estén firmes.",
    ],
    nota: "Hacé de más: sirven para el desayuno o la merienda del día siguiente.",
  },
  "mar-2": {
    titulo: "Milanesa de pollo al horno",
    ingredientes: [
      "150 g de pechuga fileteada (él: 250 g)",
      "1 huevo",
      "Rebozador sin TACC, de arroz o de maíz (o avena procesada con queso rallado)",
      "Perejil, orégano, pimentón y sal",
      "Opcional: 1 cdita de aceite de ajo en el huevo",
    ],
    pasos: [
      "Batí el huevo con perejil, orégano, pimentón, sal y el aceite de ajo si usás.",
      "Pasá las milanesas por el huevo y después por el rebozador, apretando bien.",
      "Poné en una placa aceitada y rociá con aceite.",
      "Horno a 200 °C unos 10 minutos de cada lado, o freidora de aire 12 a 15 minutos dando vuelta a la mitad.",
    ],
    nota: "El pan rallado común es de trigo: en cantidad cae pesado con SIBO. Las de carne, al freezer para otro día.",
  },
  "mar-6": {
    titulo: "Palitos de pollo con dips",
    ingredientes: [
      "250 g de pechuga picada (salen 9 o 10 palitos: ella 4, él 6)",
      "2 fetas de queso cortadas en tiras",
      "1 huevo",
      "1 taza de queso rallado o en hebras",
      "Perejil, pimentón, orégano, sal y pimienta (sin ajo ni cebolla en polvo)",
    ],
    pasos: [
      "Precalentá el horno a 220 °C.",
      "Mezclá el pollo picado con los condimentos.",
      "Con las manos mojadas tomá una porción, poné una tira de queso en el centro y cerrá dando forma de palito.",
      "Pasá cada palito por el huevo batido y después por el queso rallado.",
      "Hornealos 25 minutos sobre papel manteca.",
    ],
    nota: "Dip: queso untable con ciboulette o con la parte verde del verdeo, limón y pimienta.",
  },
  "mie-2": {
    titulo: "Pollo a la plancha con ensalada",
    ingredientes: [
      "120 g de pechuga o pescado (él: 250 g de pechuga)",
      "Limón, pimentón, orégano, sal y aceite de oliva",
      "Lechuga, rúcula, tomate, zanahoria rallada, pepino",
    ],
    pasos: [
      "Condimentá el pollo con limón, pimentón, orégano y sal. Dejalo 10 minutos.",
      "Cocinalo en plancha bien caliente 5 a 6 minutos de cada lado.",
      "Si es pescado (merluza o salmón), 3 a 4 minutos de cada lado.",
      "Serví con la ensalada aliñada con aceite de oliva y limón.",
    ],
    nota: "Él suma 1 papa hervida o al microondas.",
  },
  "mie-6": {
    titulo: "Pollo con verduras asadas",
    ingredientes: [
      "120 g de pechuga (él: 250 g)",
      "Zapallo cabutia, zanahoria, berenjena, zapallito y morrón en cubos",
      "La parte verde del puerro o del verdeo",
      "Aceite de oliva, romero, tomillo, sal y pimienta",
    ],
    pasos: [
      "Cortá el pollo y las verduras en cubos parecidos.",
      "Mezclá todo en una fuente con aceite, hierbas, sal y pimienta.",
      "Horno a 200 °C unos 30 a 35 minutos, revolviendo a la mitad.",
      "Sumá lo verde del puerro en los últimos 10 minutos.",
    ],
    nota: "Él suma 1 taza de arroz. De postre, 1 taza de ananá.",
  },
  "jue-2": {
    titulo: "Lomo con salsa y puré de cabutia",
    ingredientes: [
      "120 g de lomo (él: 250 g). Cociná de más para el sándwich del viernes",
      "2 cdas de salsa barbacoa casera (ver Básicos)",
      "1 cdita de aceite de ajo, pimienta y sal",
      "Puré: cabutia hervida o al microondas, sal y nuez moscada (él: puré de papa)",
    ],
    pasos: [
      "Pincelá el lomo con el aceite de ajo y la barbacoa casera. Salpimentá.",
      "Envolvelo en papel aluminio formando un paquete.",
      "Horno a temperatura media 20 a 30 minutos según el grosor, o freidora de aire a 180 °C 15 a 20 minutos.",
      "Para el puré, pisá la cabutia cocida con sal y nuez moscada.",
    ],
    nota: "Cocinar lo justo ayuda a manejar la porción.",
  },
  "jue-6": {
    titulo: "Arrollado de acelga",
    ingredientes: [
      "1 atado de acelga o espinaca",
      "3 huevos",
      "2 cdas de queso por salud light rallado",
      "Sal, pimienta y nuez moscada",
      "Relleno: morrones grillados, jamón cocido (sin cebolla en los ingredientes) y queso",
    ],
    pasos: [
      "Cociná la acelga 5 minutos en microondas, escurrila bien y procesala con las yemas, el queso y los condimentos.",
      "Batí las claras a punto nieve y unilas suavemente a la mezcla, hasta que quede de un color parejo.",
      "Extendé sobre papel manteca en una placa y alisá.",
      "Horno a 190 °C, 12 minutos. Tapá con otro papel y dejá enfriar.",
      "Dalo vuelta, sacá el papel de abajo, rellená y enrollá.",
    ],
    nota: "Se come frío o con un toque de horno o microondas.",
  },
  "vie-2": {
    titulo: "Pollo a la mostaza",
    ingredientes: [
      "120 g de pechuga en cubos (él: 250 g)",
      "1 cda de mostaza",
      "1 cda de queso untable descremado",
      "Pimienta negra",
      "Ensalada de rúcula, albahaca y lechuga",
    ],
    pasos: [
      "Mezclá el pollo con la mostaza, el queso untable y la pimienta.",
      "Cociná en sartén antiadherente hasta que esté dorado y bien cocido.",
      "Serví con la ensalada de hojas verdes.",
    ],
    nota: "Día especial de proteínas y hoja verde: sin papa ni arroz, tampoco para él.",
  },
  "vie-6": {
    titulo: "Sándwich de lomo en pan nube",
    ingredientes: [
      "Pan nube (salen 4): 2 huevos, 2 cdas de queso crema, 1/2 cdita de polvo de hornear, pizca de sal",
      "100 g de lomo del jueves, cortado fino (él: 200 g, 2 sándwiches)",
      "Queso untable y rúcula",
    ],
    pasos: [
      "Separá claras y yemas. Mezclá las yemas con el queso crema y la sal.",
      "Batí las claras con el polvo de hornear a punto nieve firme.",
      "Uní las dos mezclas con movimientos envolventes, sin bajar el batido.",
      "Formá 4 discos sobre papel manteca: horno a 150 °C unos 20 minutos, o sartén tapada a fuego bajo 3 a 4 minutos por lado.",
      "Armá el sándwich con queso untable, rúcula y el lomo.",
    ],
    nota: "Opción fácil: lomo con ensalada de lechuga, albahaca y rúcula.",
  },
  "sab-2": {
    titulo: "Muffins de brócoli",
    ingredientes: [
      "1 taza de flores de brócoli cocido (sin tallo)",
      "1 huevo + 1 clara",
      "2 cdas de queso untable light",
      "Nuez moscada, pimienta y sal",
      "Opcional: un poco de queso por salud rallado arriba",
    ],
    pasos: [
      "Picá bien fino o procesá el brócoli.",
      "Mezclalo con el huevo, la clara, el queso untable y los condimentos.",
      "Repartí en moldes de muffin aceitados (salen 2 o 3).",
      "Horno a 180 °C 20 a 25 minutos, o freidora de aire 12 minutos.",
    ],
    nota: "Él suma 200 g de pollo. Opción fácil: omelette de zapallito o zanahoria + ensalada.",
  },
  "sab-6": {
    titulo: "Pizza",
    ingredientes: [
      "Prepizza sin TACC o de masa madre de fermentación larga",
      "Tomate triturado puro (sin cebolla ni ajo) con orégano y sal",
      "Mozzarella: máximo 50 g de queso por persona en el día",
      "Toppings: rúcula, tomate, aceitunas verdes, champiñones de lata",
      "Ella puede hacer la suya con atún al natural",
    ],
    pasos: [
      "Untá la prepizza con el tomate condimentado.",
      "Horno fuerte 8 a 10 minutos, hasta que el borde dore.",
      "Agregá la mozzarella y los toppings y volvé al horno hasta que se derrita.",
      "La rúcula va al final, cruda.",
    ],
    nota: "Ella: 2 porciones. Él: 3. Opción fácil: 2 rapiditas sin TACC rellenas con verduras y queso.",
  },
  "dom-2": {
    titulo: "Muslo a la parrilla con verduras asadas",
    ingredientes: [
      "1 muslo sin piel (él: 2) o un filete de pescado",
      "Limón, pimentón, orégano y sal",
      "Verduras: zapallo, berenjena, morrón y zapallito",
      "Ensalada de rúcula y tomate; aderezo de queso untable, mostaza, pimienta y limón",
    ],
    pasos: [
      "Sacale la piel al muslo antes de cocinarlo y condimentalo.",
      "Parrilla a fuego medio unos 35 a 40 minutos, dando vuelta, hasta que no salga jugo rosado.",
      "Asá las verduras en rodajas sobre la parrilla o en el horno.",
      "Si preferís algo más magro, hacé pechuga en un paquete de aluminio en la parrilla.",
    ],
    nota: "Sin apio en la ensalada, o como mucho 1/4 de rama. Él suma 1 papa a la parrilla.",
  },
  "dom-6": {
    titulo: "Wraps de huevo con verduras y pesto",
    ingredientes: [
      "2 huevos para 2 wraps (él: 3 huevos, 3 wraps)",
      "Relleno: rúcula, tomate, zanahoria rallada, morrón asado, queso untable",
      "Pesto sin ajo: 1 taza de albahaca, 5 nueces, 3 cdas de aceite, 1 cda de queso rallado, sal y unas gotas de agua",
    ],
    pasos: [
      "Procesá los ingredientes del pesto hasta que quede una pasta.",
      "Batí cada huevo con una pizca de sal.",
      "Sartén antiadherente apenas aceitada a fuego bajo: volcá un huevo y movela para que cubra todo el fondo, como un panqueque finito.",
      "Cuando cuaje (1 a 2 minutos) dalo vuelta unos segundos y sacalo.",
      "Untá con pesto, rellená y enrollá.",
    ],
    nota: "Opción fácil: huevo poché con semillas arriba + verduras crudas o cocidas.",
  },
};

// Preparaciones que se usan en varias recetas.
const BASICOS = [
  {
    titulo: "Salsa de yogur (para carnes, pescado y ensaladas)",
    texto: "Mezclá 1 yogur natural deslactosado sin azúcar con jugo de ½ limón, perejil o ciboulette picados, lo verde de 1 verdeo, sal, pimienta y 1 cdita de aceite de oliva (o de ajo). Para aderezo de ensalada, aflojala con un chorrito de agua. Dura 3 días en la heladera.",
  },
  {
    titulo: "Caldo casero sin cebolla ni ajo",
    texto: "Herví 1,5 litros de agua con 2 zanahorias, 1 trozo de zapallo, la parte verde de 1 puerro y de 2 verdeos, perejil, laurel y sal, durante 40 minutos. Colalo. Dura 4 días en la heladera o se puede freezar.",
  },
  {
    titulo: "Aceite de ajo",
    texto: "Calentá 1/2 taza de aceite de oliva con 3 o 4 dientes de ajo pelados y aplastados, a fuego bajo, de 10 a 15 minutos, sin que se quemen. Colá y tirá el ajo: el aceite queda con el gusto pero sin los FODMAP. Guardalo en la heladera y usalo dentro de los 4 días, o freezalo en cubeteras.",
  },
  {
    titulo: "Salsa barbacoa casera",
    texto: "Mezclá 3 cdas de tomate triturado, 1 cdita de pimentón ahumado, 1 cdita de mostaza, 1 cda de vinagre, edulcorante (sucralosa o stevia), sal y pimienta. Calentá 3 minutos para que espese.",
  },
];
