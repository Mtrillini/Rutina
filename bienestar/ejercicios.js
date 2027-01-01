// Ejercicios generales de la solapa Bienestar. Lo personal (plan, tareas, qué se registra) NO va acá:
// este repo es público. Eso vive en Supabase, fila "bienestar" (ver el comentario al inicio de app.js).
// min: minutos del temporizador.
const EJERCICIOS = [
  { id: "pausa-pie", nombre: "Pausa activa de pie", dura: "Unos 4 minutos", min: 4, pasos: [
    "Levantate despacio de la silla y caminá por el ambiente o el pasillo entre 60 y 90 segundos.",
    "Elevación de talones: con los dos pies apoyados y una mano en algo firme si hace falta, subí lento a puntas, sostené un segundo y bajá controlado. 10 repeticiones.",
    "Marcha suave en el lugar: alterná las rodillas, sin subirlas mucho, durante 30 segundos.",
    "Hombros: 5 círculos hacia atrás y 5 hacia adelante, sin forzar. Después abrí y cerrá los brazos 5 veces.",
    "Opcional, pantorrillas: manos en la pared, un pie atrás con el talón en el piso y la rodilla cómoda. 15 segundos por lado, sin rebotes.",
  ], cuidado: "Si te mareás o algo duele, pará." },
  { id: "pausa-sentada", nombre: "Pausa activa sentada", dura: "Unos 2 minutos", min: 2, pasos: [
    "Sentate con la espalda apoyada, los pies en el piso y las piernas sin cruzar.",
    "Subí los dos talones dejando las puntas apoyadas, y bajá. 10 veces.",
    "Subí las puntas dejando los talones apoyados, y bajá. 10 veces.",
    "Extendé una rodilla y después la otra, suave y sin bloquearla. 5 por lado.",
    "Círculos de tobillo: 5 por sentido con cada pie.",
    "Cuando puedas, levantate y caminá: la versión sentada no reemplaza del todo a la de pie.",
  ], cuidado: "No hagas ejercicios de pie en un vehículo en movimiento." },
  { id: "bombeo", nombre: "Bombeo de tobillos y pantorrillas", dura: "3 a 5 minutos", min: 4, pasos: [
    "Flexión y extensión, 20 repeticiones: sentada con las piernas extendidas o acostada, llevá las puntas hacia la cara hasta sentir una tensión leve y después hacia adelante. Ida y vuelta es una repetición. Lento y respirando normal.",
    "Círculos, 5 a 10 por sentido con cada pie: levantá apenas el pie o apoyá el talón en un almohadón y dibujá círculos sin mover toda la pierna.",
    "Talones sentada, 10 a 15 repeticiones: pies al ancho de caderas y rodillas a 90°. Subí los talones sin despegar las puntas y bajá lento.",
    "Puntas sentada, 10 a 15 repeticiones: con los talones apoyados, levantá los dedos y la parte de adelante del pie, y bajá lento.",
  ], cuidado: "Si estás cansada, hacé menos. No lo hagas si una pierna se hinchó de golpe o está caliente, roja o dolorida: eso necesita atención médica urgente." },
  { id: "pies-viaje", nombre: "Pies y tobillos en el viaje", dura: "Unos 4 minutos, sentada", min: 4, pasos: [
    "Acomodate con la espalda apoyada, las piernas sin cruzar y los dos pies en el piso. Dejá los tobillos libres, sin el bolso encima.",
    "Talones, 15 veces: con las puntas apoyadas, subí los dos talones todo lo que te resulte cómodo, sostené un segundo y bajá lento. Tenés que sentir que trabaja la pantorrilla.",
    "Puntas, 15 veces: con los talones apoyados, levantá los dedos y la parte de adelante del pie hacia la canilla, sostené un segundo y bajá lento.",
    "Ida y vuelta, 20 veces: despegá apenas un pie del piso, llevá la punta hacia vos y después hacia adelante, como si pisaras y soltaras un pedal. Después, el otro pie.",
    "Círculos, 5 para cada lado con cada pie: dibujá el círculo con la punta, moviendo solo el tobillo.",
    "Dedos, 10 veces: dentro del zapato, encogé los dedos y después estiralos.",
    "Respirá normal todo el tiempo. Si el viaje es largo, repetí la ronda a los 45 o 60 minutos.",
  ], cuidado: "Siempre sentada, nunca de pie con el vehículo en movimiento. Tiene que sentirse suave: si duele o se acalambra, pará. No lo hagas si una pierna se hinchó de golpe o está caliente, roja o dolorida: eso necesita atención médica urgente." },
  { id: "elevacion", nombre: "Elevación de piernas", dura: "15 a 20 minutos", min: 15, pasos: [
    "Acostate boca arriba o recostate cómoda.",
    "Apoyá las pantorrillas sobre almohadones. Si te resulta cómodo, que queden un poco más altas que el corazón.",
    "No dejes presión detrás de las rodillas ni tensión en el abdomen o la espalda.",
    "Respirá natural. También podés apoyar las piernas en la pared, sin forzar.",
    "Para terminar, bajá las piernas de a poco y levantate despacio.",
  ], cuidado: "Cortá si sentís dolor, hormigueo que no se va, falta de aire o mareo." },
  { id: "respiracion", nombre: "Respiración diafragmática", dura: "5 minutos", min: 5, pasos: [
    "Sentate con la espalda apoyada o acostate con las piernas flexionadas.",
    "Poné una mano en el pecho y la otra debajo de las costillas, sin apretar.",
    "Inhalá suave por la nariz 3 o 4 segundos y dejá que las costillas de abajo y el abdomen se expandan solos.",
    "Soltá el aire lento por la nariz o la boca 5 o 6 segundos, sin hundir el abdomen a la fuerza.",
    "Seguí 5 minutos. Si te quedás sin aire, acortá los tiempos.",
  ], cuidado: "Si te mareás, pará y respirá normal." },
  { id: "caminata", nombre: "Caminata después de comer", dura: "10 a 15 minutos", min: 10, pasos: [
    "Salí a un ritmo cómodo, en el que puedas hablar sin agitarte.",
    "Brazos sueltos y pasos naturales.",
    "Si no podés salir, caminá unos minutos adentro.",
  ], cuidado: "Si algo duele, bajá el ritmo o pará." },
];
if (typeof module !== "undefined") module.exports = { EJERCICIOS };
