// Días y ejercicios de la rutina. Lo usan rutina/index.html y el resumen de Inicio.
// dia: día de la semana en que toca (1 = lunes, 3 = miércoles).
const RUTINA = {
  L:{
    dia:1,
    titulo:"Lunes · Semana 3",
    nombre:"Glúteos y piernas",
    ejercicios:[
      {n:"Hip thrust en máquina", note:"",                           s:5, r:"6",    c:"7", u:"ladrillos"},
      {n:"Sentadilla",            note:"Anotá cuántas hiciste en total", s:4, r:"6-8", c:"10", u:"kg x lado", total:true},
      {n:"Glúteo en máquina",     note:"",                           s:3, r:"15",   c:"25", u:"kg"},
      {n:"Glúteo en máquina parada", note:"",                        s:2, r:"20",   c:"2", u:"ladrillos"},
      {n:"Camilla de isquios",    note:"",                           s:3, r:"12",   c:"4", u:"ladrillos"},
      {n:"Dorsalera al pecho",    note:"",                           s:3, r:"10",   c:"5", u:"ladrillos"},
      {n:"Press de hombro sentada", note:"",                         s:3, r:"6",    c:"1", u:"ladrillo"},
      {n:"Cinta",                 note:"Al final",                   s:1, r:"15 min", c:"15", u:"min"},
    ]
  },
  D2:{
    dia:3,
    titulo:"Miércoles",
    nombre:"Isquios y hombros",
    ejercicios:[
      {n:"Camilla de isquios",    note:"",                           s:4, r:"10",   c:"3", u:"ladrillos"},
      {n:"Isquios parada",        note:"",                           s:4, r:"12",   c:"2", u:"ladrillos"},
      {n:"Estocadas en Smith",    note:"6 con cada pierna",          s:4, r:"6",    c:"2.5", u:"kg"},
      {n:"Abductores en máquina", note:"",                           s:3, r:"15",   c:"",  u:"kg"},
      {n:"Press de hombro en máquina", note:"",                      s:4, r:"6",    c:"1", u:"ladrillo"},
      {n:"Vuelo lateral",         note:"",                           s:3, r:"12",   c:"2.5", u:"kg"},
    ]
  }
};

// ---------- fechas ----------
// Las sesiones se guardan como "AAAA-MM-DD". Se leen siempre como fecha local: con new Date("AAAA-MM-DD")
// quedan en UTC y en Argentina caen el día anterior.
function fechaISO(d){return [d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,"0")).join("-");}
function fechaLocal(iso){const [a,m,d]=String(iso).slice(0,10).split("-").map(Number);return new Date(a,m-1,d);}
// Lunes de la semana de esa fecha.
function semanaDe(d){return fechaISO(new Date(d.getFullYear(),d.getMonth(),d.getDate()-(d.getDay()+6)%7));}

// Día de rutina que corresponde mostrar: el de hoy si toca y no está hecho; si no, el que quedó empezado; si no, el próximo.
function diaQueToca(datos,hoy=new Date()){
  const ids=Object.keys(RUTINA), hechas=(datos&&datos.done)||{};
  const listo=((datos&&datos.history)||[]).some(f=>String(f).slice(0,10)===fechaISO(hoy));
  const deHoy=ids.find(id=>RUTINA[id].dia===hoy.getDay());
  if(deHoy&&!listo)return deHoy;
  const empezado=ids.find(id=>Object.keys(hechas).some(k=>hechas[k]&&k.startsWith(id+"-")));
  if(empezado)return empezado;
  const faltan=id=>(RUTINA[id].dia-hoy.getDay()+6)%7; // 0 = mañana
  return ids.reduce((a,b)=>faltan(b)<faltan(a)?b:a);
}
