import { photo } from "@/lib/mocks/seed";
import type { Listing, User } from "@/lib/types";

/**
 * Publicaciones de ejemplo repartidas por todos los estados: entre 3 y 5 en cada uno.
 * El reparto es fijo a propósito: todos los navegadores ven los mismos datos.
 * Las coordenadas son de ciudades reales y caen dentro del encuadre inicial de su estado
 * (`src/lib/venezuela-states.ts`), también en el teléfono. Personas, correos y teléfonos son inventados.
 */
type Item = Pick<
  Listing,
  "title" | "description" | "type" | "category" | "photos" | "wantedInExchange" | "loanDuration"
>;

const ITEMS = {
  laptopEstudio: {
    title: "Laptop para estudiar",
    description:
      "Prende rápido y sirve para clases, videollamadas y documentos. La batería aguanta unas dos horas. Incluye el cargador.",
    type: "trueque",
    category: "electronica",
    photos: [photo.laptopDesk],
    wantedInExchange: "Un teléfono Android que funcione, o una bicicleta.",
  },
  laptopRepuesto: {
    title: "Laptop para repuestos",
    description:
      "No enciende, pero la pantalla y el teclado están buenos. Ideal para alguien que repara equipos.",
    type: "regalo",
    category: "electronica",
    photos: [photo.laptop],
  },
  laptopCurso: {
    title: "Laptop para un curso corto",
    description:
      "La presto a quien esté haciendo un curso o preparando una entrevista. Se entrega sin claves y con su cargador.",
    type: "prestamo",
    category: "electronica",
    photos: [photo.laptopDesk],
    loanDuration: "Dos semanas",
  },
  cablesRed: {
    title: "Cables de red de varios tamaños",
    description:
      "Son unos doce cables, casi todos de dos metros. Quedaron de una oficina que cerró. Todos probados.",
    type: "regalo",
    category: "electronica",
    photos: [photo.router],
  },
  cablesRollo: {
    title: "Cables de red por regletas",
    description:
      "Tengo cables de red de sobra y me hacen falta regletas con protector. Puedes escoger los que necesites.",
    type: "trueque",
    category: "electronica",
    photos: [photo.router],
    wantedInExchange: "Una o dos regletas con protector de voltaje.",
  },
  monitorCasa: {
    title: "Computadora de escritorio todo en uno",
    description:
      "Pantalla grande y teclado incluido. Es de hace unos años, pero va bien para navegar y hacer tareas.",
    type: "trueque",
    category: "electronica",
    photos: [photo.monitor],
    wantedInExchange: "Una laptop pequeña, aunque sea más vieja.",
  },
  monitorTaller: {
    title: "Equipo de escritorio para un taller",
    description:
      "Lo presto a quien dé un taller o una clase en la comunidad. Lo llevo y lo dejo instalado.",
    type: "prestamo",
    category: "electronica",
    photos: [photo.monitor],
    loanDuration: "Un fin de semana",
  },
  monitorFalla: {
    title: "Computadora con falla de encendido",
    description:
      "A veces prende y a veces no. Si sabes de electrónica, seguro la recuperas. La pantalla está sana.",
    type: "regalo",
    category: "electronica",
    photos: [photo.monitor],
  },
  mesaRedonda: {
    title: "Mesa redonda blanca",
    description:
      "Mesa de comedor para cuatro personas, con patas de madera. Tiene un par de rayones que casi no se ven.",
    type: "trueque",
    category: "muebles",
    photos: [photo.table],
    wantedInExchange: "Un escritorio para trabajar en casa.",
  },
  mesaRegalo: {
    title: "Mesa redonda que ya no cabe",
    description:
      "Nos mudamos a un sitio más pequeño y no entra. Está firme. Hay que venir con carro, porque no se desarma.",
    type: "regalo",
    category: "muebles",
    photos: [photo.table],
  },
  mesaFiesta: {
    title: "Mesa y sillas para una reunión",
    description:
      "Si tienes un cumpleaños o una reunión y te falta puesto, te presto la mesa con sus sillas blancas.",
    type: "prestamo",
    category: "muebles",
    photos: [photo.table],
    loanDuration: "Un fin de semana",
  },
  sillasColores: {
    title: "Dos sillas de colores",
    description:
      "Una amarilla y una gris, con patas de metal. Cómodas y livianas. Se entregan juntas.",
    type: "regalo",
    category: "muebles",
    photos: [photo.chairs],
  },
  sillasTrueque: {
    title: "Sillas modernas en buen estado",
    description:
      "Las compré para un local que no llegó a abrir. Casi no se usaron.",
    type: "trueque",
    category: "muebles",
    photos: [photo.chairs],
    wantedInExchange: "Un ventilador de pedestal, o una mesa plegable.",
  },
  sillasEvento: {
    title: "Sillas para un evento pequeño",
    description:
      "Presto varias sillas para charlas, ferias o reuniones de vecinos. Solo pido que vuelvan limpias.",
    type: "prestamo",
    category: "muebles",
    photos: [photo.chairs],
    loanDuration: "Tres días",
  },
  bibliotecaMadera: {
    title: "Biblioteca grande de madera",
    description:
      "Ocupa una pared completa. Se desarma por módulos y hacen falta dos personas para cargarla. Los libros no van incluidos.",
    type: "regalo",
    category: "muebles",
    photos: [photo.shelf],
  },
  bibliotecaTrueque: {
    title: "Repisas de madera por módulos",
    description:
      "Son módulos cuadrados que puedes armar como quieras. La madera está sana y sin comején.",
    type: "trueque",
    category: "muebles",
    photos: [photo.shelf],
    wantedInExchange: "Una cama individual o un colchón en buen estado.",
  },
  sofaVerde: {
    title: "Sofá verde de tres puestos",
    description:
      "Tela aterciopelada y patas de madera. Muy cómodo. Tuvimos un gato y hay un hilo jalado en un costado.",
    type: "trueque",
    category: "muebles",
    photos: [photo.sofa],
    wantedInExchange: "Dos sillones individuales, o una nevera pequeña.",
  },
  sofaRegalo: {
    title: "Sofá para quien esté armando su casa",
    description:
      "Lo regalamos a alguien que esté empezando. Está limpio y firme. Tienes que venir a buscarlo.",
    type: "regalo",
    category: "muebles",
    photos: [photo.sofa],
  },
  lamparaEscritorio: {
    title: "Lámpara de escritorio",
    description:
      "Brazo ajustable y pantalla de metal gris. Le puse un bombillo LED nuevo.",
    type: "regalo",
    category: "hogar",
    photos: [photo.lamp],
  },
  lamparaLectura: {
    title: "Lámpara para leer de noche",
    description:
      "Da buena luz sin molestar a los demás. El interruptor está algo duro, pero funciona.",
    type: "trueque",
    category: "hogar",
    photos: [photo.lamp],
    wantedInExchange: "Una licuadora o una sanduchera que sirva.",
  },
  lamparaEstudio: {
    title: "Lámpara para época de exámenes",
    description:
      "La presto a estudiantes que necesiten buena luz para trasnochar. La devuelves cuando termines.",
    type: "prestamo",
    category: "hogar",
    photos: [photo.lamp],
    loanDuration: "Un mes",
  },
  plantaSabila: {
    title: "Matica en su matero",
    description:
      "Es resistente y casi no pide agua. Va con el matero color menta. Buena para empezar.",
    type: "regalo",
    category: "hogar",
    photos: [photo.plants],
  },
  plantaHijos: {
    title: "Hijos de suculenta",
    description:
      "Mi planta sacó varios hijos y los cambio por otras maticas. Van en vasitos con tierra, el matero de la foto se queda.",
    type: "trueque",
    category: "hogar",
    photos: [photo.plants],
    wantedInExchange: "Cualquier planta que no tenga, o materos vacíos.",
  },
  franelasVerdes: {
    title: "Franelas verdes, talla M",
    description:
      "Son cinco franelas de algodón, casi iguales. Sirven de uniforme para un equipo o un negocio.",
    type: "regalo",
    category: "ropa",
    photos: [photo.clothes],
  },
  franelasTrueque: {
    title: "Franelas de algodón sin estampado",
    description:
      "Quedaron de un pedido que se canceló. Son nuevas, tallas M y L.",
    type: "trueque",
    category: "ropa",
    photos: [photo.clothes],
    wantedInExchange: "Telas, hilos o cierres para coser.",
  },
  ropaActividad: {
    title: "Franelas para una actividad",
    description:
      "Presto un lote de franelas del mismo color para jornadas, coros o equipos. Se devuelven lavadas.",
    type: "prestamo",
    category: "ropa",
    photos: [photo.clothes],
    loanDuration: "Una semana",
  },
  ropaTrabajo: {
    title: "Ropa para trabajar",
    description:
      "Varias franelas usadas en buen estado, sin huecos. Buenas para el taller, la obra o el conuco.",
    type: "regalo",
    category: "ropa",
    photos: [photo.clothes],
  },
  taladroInalambrico: {
    title: "Taladro inalámbrico",
    description:
      "Trae la batería y un juego básico de mechas. Sirve para madera, bloque y drywall.",
    type: "prestamo",
    category: "herramientas",
    photos: [photo.drill],
    loanDuration: "Tres días",
  },
  taladroTrueque: {
    title: "Taladro rojo con batería",
    description:
      "Lo uso muy poco. La batería carga bien y tiene buena fuerza.",
    type: "trueque",
    category: "herramientas",
    photos: [photo.drill],
    wantedInExchange: "Una lijadora o una caladora.",
  },
  taladroSemana: {
    title: "Taladro para arreglos de la casa",
    description:
      "Para colgar repisas, cortinas o cuadros. Si no lo has usado antes, te explico en cinco minutos.",
    type: "prestamo",
    category: "herramientas",
    photos: [photo.drill],
    loanDuration: "Una semana",
  },
  alicatesLote: {
    title: "Lote de alicates y pinzas",
    description:
      "Hay de corte, de punta y de presión. Algunos tienen óxido por fuera, pero abren y cierran bien.",
    type: "regalo",
    category: "herramientas",
    photos: [photo.tools],
  },
  herramientasMano: {
    title: "Herramientas de mano",
    description:
      "Alicates, tijeras y pinzas de varios tamaños. Dime qué vas a hacer y te aparto las que te sirvan.",
    type: "prestamo",
    category: "herramientas",
    photos: [photo.tools],
    loanDuration: "Cinco días",
  },
  herramientasTrueque: {
    title: "Pinzas y alicates repetidos",
    description:
      "Heredé las herramientas de mi abuelo y tengo muchas repetidas. Cambio las que no uso.",
    type: "trueque",
    category: "herramientas",
    photos: [photo.tools],
    wantedInExchange: "Un martillo y un nivel, o una caja de herramientas.",
  },
  escombroLimpio: {
    title: "Escombro limpio para rellenar",
    description:
      "Restos de pared y friso de una remodelación. Sin basura ni cabillas. Hay que traer sacos o camioneta.",
    type: "regalo",
    category: "escombros",
    photos: [photo.rubble],
  },
  maderaObra: {
    title: "Madera que quedó de una obra",
    description:
      "Listones y tablas de varios largos. Algunas tienen clavos. Sirven para encofrar o para hacer un gallinero.",
    type: "regalo",
    category: "escombros",
    photos: [photo.rubble],
  },
  bloquesObra: {
    title: "Restos de bloque por arena",
    description:
      "Me quedaron bloques enteros y picados después de tumbar una pared. Los cambio para terminar el friso.",
    type: "trueque",
    category: "escombros",
    photos: [photo.rubble],
    wantedInExchange: "Unos sacos de arena lavada o de cemento.",
  },
  biciPaseo: {
    title: "Bicicleta de paseo",
    description:
      "Cuadro claro, asiento de cuero y frenos ajustados. Le cambié los cauchos este año.",
    type: "trueque",
    category: "otros",
    photos: [photo.bike],
    wantedInExchange: "Una guitarra, o un teléfono que funcione.",
  },
  biciPrestamo: {
    title: "Bicicleta para moverte por la zona",
    description:
      "La presto a quien necesite resolver el transporte unos días. Incluye candado y bomba de aire.",
    type: "prestamo",
    category: "otros",
    photos: [photo.bike],
    loanDuration: "Una semana",
  },
  biciRegalo: {
    title: "Bicicleta para reparar",
    description:
      "Le hace falta cadena y ajustar los frenos. El cuadro y los rines están derechos.",
    type: "regalo",
    category: "otros",
    photos: [photo.bike],
  },
  librosNegocios: {
    title: "Libros de negocios en inglés",
    description:
      "Son ocho libros sobre emprender y manejar un equipo. Están subrayados en algunas partes.",
    type: "regalo",
    category: "otros",
    photos: [photo.books],
  },
  librosTrueque: {
    title: "Libros por otros libros",
    description:
      "Ya los leí todos. Son de empresa y crecimiento personal, en inglés. Se cambian juntos o por separado.",
    type: "trueque",
    category: "otros",
    photos: [photo.books],
    wantedInExchange: "Novelas en español, o libros infantiles.",
  },
  librosPrestamo: {
    title: "Libros para emprender",
    description:
      "Presto los que quieras de la foto. Llévate uno, lo lees con calma y luego vienes por otro.",
    type: "prestamo",
    category: "otros",
    photos: [photo.books],
    loanDuration: "Un mes por libro",
  },
} satisfies Record<string, Item>;

export const stateUsers: User[] = [
  {
    id: "usr_yusneidy",
    name: "Yusneidy Guapo",
    phone: "+584241110009",
    email: "yusneidy@correo.ve",
    city: "Puerto Ayacucho",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 3,
    registeredAt: "2026-02-11T14:00:00.000Z",
  },
  {
    id: "usr_ramon",
    name: "Ramón Guevara",
    phone: "+584241110010",
    email: "ramon@correo.ve",
    city: "Barcelona",
    zone: "Nueva Barcelona",
    reputation: 0,
    completedDeliveries: 12,
    registeredAt: "2025-07-08T14:00:00.000Z",
  },
  {
    id: "usr_eliezer",
    name: "Eliezer Silva",
    phone: "+584241110011",
    email: "eliezer@correo.ve",
    city: "San Fernando de Apure",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 5,
    registeredAt: "2025-11-02T14:00:00.000Z",
  },
  {
    id: "usr_gabriela",
    name: "Gabriela Tovar",
    phone: "+584241110012",
    email: "gabriela@correo.ve",
    city: "Maracay",
    zone: "El Limón",
    reputation: 0,
    completedDeliveries: 14,
    registeredAt: "2025-05-23T14:00:00.000Z",
  },
  {
    id: "usr_wilmer",
    name: "Wilmer Quintero",
    phone: "+584241110013",
    email: "wilmer@correo.ve",
    city: "Barinas",
    zone: "Alto Barinas",
    reputation: 0,
    completedDeliveries: 7,
    registeredAt: "2025-10-15T14:00:00.000Z",
  },
  {
    id: "usr_oriana",
    name: "Oriana Bermúdez",
    phone: "+584241110014",
    email: "oriana@correo.ve",
    city: "Ciudad Guayana",
    zone: "Alta Vista",
    reputation: 0,
    completedDeliveries: 16,
    registeredAt: "2025-03-30T14:00:00.000Z",
  },
  {
    id: "usr_jesus",
    name: "Jesús Farfán",
    phone: "+584241110015",
    email: "jesus@correo.ve",
    city: "San Carlos",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 4,
    registeredAt: "2026-01-20T14:00:00.000Z",
  },
  {
    id: "usr_milagros",
    name: "Milagros Zapata",
    phone: "+584241110016",
    email: "milagros@correo.ve",
    city: "Tucupita",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 2,
    registeredAt: "2026-04-06T14:00:00.000Z",
  },
  {
    id: "usr_daniela",
    name: "Daniela Istúriz",
    phone: "+584241110017",
    email: "daniela@correo.ve",
    city: "Caracas",
    zone: "La Candelaria",
    reputation: 0,
    completedDeliveries: 21,
    registeredAt: "2025-01-17T14:00:00.000Z",
  },
  {
    id: "usr_luisana",
    name: "Luisana Chirinos",
    phone: "+584241110018",
    email: "luisana@correo.ve",
    city: "Punto Fijo",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 8,
    registeredAt: "2025-08-29T14:00:00.000Z",
  },
  {
    id: "usr_jose",
    name: "José Requena",
    phone: "+584241110019",
    email: "jose@correo.ve",
    city: "San Juan de los Morros",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 6,
    registeredAt: "2025-12-04T14:00:00.000Z",
  },
  {
    id: "usr_kevin",
    name: "Kevin Mayora",
    phone: "+584241110020",
    email: "kevin@correo.ve",
    city: "Catia La Mar",
    zone: "Playa Grande",
    reputation: 0,
    completedDeliveries: 9,
    registeredAt: "2025-09-12T14:00:00.000Z",
  },
  {
    id: "usr_mariangel",
    name: "Mariángel Colmenárez",
    phone: "+584241110021",
    email: "mariangel@correo.ve",
    city: "Barquisimeto",
    zone: "Del Este",
    reputation: 0,
    completedDeliveries: 19,
    registeredAt: "2025-02-25T14:00:00.000Z",
  },
  {
    id: "usr_alejandro",
    name: "Alejandro Uzcátegui",
    phone: "+584241110022",
    email: "alejandro@correo.ve",
    city: "Mérida",
    zone: "Milla",
    reputation: 0,
    completedDeliveries: 13,
    registeredAt: "2025-06-18T14:00:00.000Z",
  },
  {
    id: "usr_andreina",
    name: "Andreína Palacios",
    phone: "+584241110023",
    email: "andreina@correo.ve",
    city: "Guarenas",
    zone: "Trapichito",
    reputation: 0,
    completedDeliveries: 17,
    registeredAt: "2025-04-03T14:00:00.000Z",
  },
  {
    id: "usr_carlos",
    name: "Carlos Marcano",
    phone: "+584241110024",
    email: "carlos@correo.ve",
    city: "Maturín",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 10,
    registeredAt: "2025-07-31T14:00:00.000Z",
  },
  {
    id: "usr_fabiola",
    name: "Fabiola Salazar",
    phone: "+584241110025",
    email: "fabiola@correo.ve",
    city: "Porlamar",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 11,
    registeredAt: "2025-10-01T14:00:00.000Z",
  },
  {
    id: "usr_yorman",
    name: "Yorman Escalona",
    phone: "+584241110026",
    email: "yorman@correo.ve",
    city: "Acarigua",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 7,
    registeredAt: "2025-11-19T14:00:00.000Z",
  },
  {
    id: "usr_rosangela",
    name: "Rosángela Patiño",
    phone: "+584241110027",
    email: "rosangela@correo.ve",
    city: "Cumaná",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 5,
    registeredAt: "2026-01-28T14:00:00.000Z",
  },
  {
    id: "usr_leonardo",
    name: "Leonardo Chacón",
    phone: "+584241110028",
    email: "leonardo@correo.ve",
    city: "San Cristóbal",
    zone: "Barrio Obrero",
    reputation: 0,
    completedDeliveries: 15,
    registeredAt: "2025-03-14T14:00:00.000Z",
  },
  {
    id: "usr_betania",
    name: "Betania Briceño",
    phone: "+584241110029",
    email: "betania@correo.ve",
    city: "Valera",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 6,
    registeredAt: "2025-12-16T14:00:00.000Z",
  },
  {
    id: "usr_hector",
    name: "Héctor Parra",
    phone: "+584241110030",
    email: "hector@correo.ve",
    city: "San Felipe",
    zone: "Centro",
    reputation: 0,
    completedDeliveries: 4,
    registeredAt: "2026-03-09T14:00:00.000Z",
  },
  {
    id: "usr_maria",
    name: "María Urdaneta",
    phone: "+584241110031",
    email: "maria@correo.ve",
    city: "Maracaibo",
    zone: "Santa Lucía",
    reputation: 0,
    completedDeliveries: 20,
    registeredAt: "2025-02-08T14:00:00.000Z",
  },
];

type Place = {
  ownerId: string;
  item: keyof typeof ITEMS;
  city: string;
  zone: string;
  latitude: number;
  longitude: number;
};

/** Por slug de estado. */
const PLACES: Record<string, Place[]> = {
  amazonas: [
    { ownerId: "usr_yusneidy", item: "mesaRedonda", city: "Puerto Ayacucho", zone: "Centro", latitude: 5.6639, longitude: -67.6236 },
    { ownerId: "usr_yusneidy", item: "plantaSabila", city: "Puerto Ayacucho", zone: "Monte Bello", latitude: 5.653, longitude: -67.612 },
    { ownerId: "usr_yusneidy", item: "monitorTaller", city: "San Fernando de Atabapo", zone: "Centro", latitude: 4.0456, longitude: -67.699 },
  ],
  anzoategui: [
    { ownerId: "usr_ramon", item: "biciPaseo", city: "Barcelona", zone: "Nueva Barcelona", latitude: 10.1205, longitude: -64.69 },
    { ownerId: "usr_ramon", item: "bibliotecaMadera", city: "Puerto La Cruz", zone: "Centro", latitude: 10.2105, longitude: -64.632 },
    { ownerId: "usr_ramon", item: "laptopCurso", city: "Lechería", zone: "Casco Central", latitude: 10.185, longitude: -64.693 },
    { ownerId: "usr_ramon", item: "taladroTrueque", city: "El Tigre", zone: "Pueblo Nuevo", latitude: 8.8875, longitude: -64.2454 },
    { ownerId: "usr_ramon", item: "escombroLimpio", city: "Anaco", zone: "Centro", latitude: 9.4389, longitude: -64.4728 },
  ],
  apure: [
    { ownerId: "usr_eliezer", item: "plantaHijos", city: "San Fernando de Apure", zone: "Centro", latitude: 7.89, longitude: -67.474 },
    { ownerId: "usr_eliezer", item: "herramientasMano", city: "Biruaca", zone: "Centro", latitude: 7.8414, longitude: -67.5158 },
    { ownerId: "usr_eliezer", item: "biciRegalo", city: "Elorza", zone: "Centro", latitude: 7.0587, longitude: -69.497 },
  ],
  aragua: [
    { ownerId: "usr_gabriela", item: "cablesRollo", city: "Maracay", zone: "El Limón", latitude: 10.3, longitude: -67.63 },
    { ownerId: "usr_gabriela", item: "ropaTrabajo", city: "Maracay", zone: "Base Aragua", latitude: 10.256, longitude: -67.583 },
    { ownerId: "usr_gabriela", item: "lamparaEstudio", city: "Turmero", zone: "Centro", latitude: 10.2283, longitude: -67.4749 },
    { ownerId: "usr_gabriela", item: "bibliotecaTrueque", city: "Cagua", zone: "Centro", latitude: 10.1866, longitude: -67.4596 },
    { ownerId: "usr_gabriela", item: "taladroSemana", city: "La Victoria", zone: "Centro", latitude: 10.227, longitude: -67.3315 },
  ],
  barinas: [
    { ownerId: "usr_wilmer", item: "sillasTrueque", city: "Barinas", zone: "Alto Barinas", latitude: 8.605, longitude: -70.245 },
    { ownerId: "usr_wilmer", item: "ropaActividad", city: "Barinas", zone: "Centro", latitude: 8.6226, longitude: -70.2075 },
    { ownerId: "usr_wilmer", item: "laptopRepuesto", city: "Barinitas", zone: "Centro", latitude: 8.7617, longitude: -70.412 },
    { ownerId: "usr_wilmer", item: "herramientasTrueque", city: "Sabaneta", zone: "Centro", latitude: 8.7525, longitude: -69.9325 },
  ],
  bolivar: [
    { ownerId: "usr_oriana", item: "sofaRegalo", city: "Ciudad Guayana", zone: "Alta Vista", latitude: 8.29, longitude: -62.735 },
    { ownerId: "usr_oriana", item: "monitorCasa", city: "Ciudad Guayana", zone: "San Félix", latitude: 8.36, longitude: -62.65 },
    { ownerId: "usr_oriana", item: "taladroInalambrico", city: "Ciudad Bolívar", zone: "Casco Histórico", latitude: 8.138, longitude: -63.55 },
    { ownerId: "usr_oriana", item: "maderaObra", city: "Upata", zone: "Centro", latitude: 8.0162, longitude: -62.4056 },
    { ownerId: "usr_oriana", item: "librosTrueque", city: "Santa Elena de Uairén", zone: "Centro", latitude: 4.6023, longitude: -61.11 },
  ],
  carabobo: [
    { ownerId: "usr_pablo", item: "librosNegocios", city: "Guacara", zone: "Centro", latitude: 10.2261, longitude: -67.877 },
    { ownerId: "usr_diego", item: "sofaVerde", city: "San Diego", zone: "Los Jarales", latitude: 10.2547, longitude: -67.9537 },
    { ownerId: "usr_andres", item: "mesaFiesta", city: "Tocuyito", zone: "Centro", latitude: 10.1136, longitude: -68.0677 },
  ],
  cojedes: [
    { ownerId: "usr_jesus", item: "laptopEstudio", city: "San Carlos", zone: "Centro", latitude: 9.6612, longitude: -68.5827 },
    { ownerId: "usr_jesus", item: "librosPrestamo", city: "Tinaquillo", zone: "Centro", latitude: 9.9186, longitude: -68.3047 },
    { ownerId: "usr_jesus", item: "mesaRegalo", city: "Tinaco", zone: "Centro", latitude: 9.7, longitude: -68.4333 },
  ],
  "delta-amacuro": [
    { ownerId: "usr_milagros", item: "alicatesLote", city: "Tucupita", zone: "Centro", latitude: 9.0586, longitude: -62.05 },
    { ownerId: "usr_milagros", item: "biciPrestamo", city: "Tucupita", zone: "Paloma", latitude: 9.04, longitude: -62.08 },
    { ownerId: "usr_milagros", item: "franelasTrueque", city: "Tucupita", zone: "Hacienda del Medio", latitude: 9.07, longitude: -62.065 },
  ],
  "distrito-capital": [
    { ownerId: "usr_daniela", item: "lamparaLectura", city: "Caracas", zone: "La Candelaria", latitude: 10.506, longitude: -66.903 },
    { ownerId: "usr_daniela", item: "monitorFalla", city: "Caracas", zone: "Los Chaguaramos", latitude: 10.488, longitude: -66.883 },
    { ownerId: "usr_daniela", item: "sillasEvento", city: "Caracas", zone: "El Paraíso", latitude: 10.487, longitude: -66.93 },
    { ownerId: "usr_daniela", item: "bloquesObra", city: "Caracas", zone: "Catia", latitude: 10.515, longitude: -66.943 },
    { ownerId: "usr_daniela", item: "franelasVerdes", city: "Caracas", zone: "Montalbán", latitude: 10.474, longitude: -66.956 },
  ],
  falcon: [
    { ownerId: "usr_luisana", item: "cablesRed", city: "Coro", zone: "Casco Histórico", latitude: 11.4045, longitude: -69.6734 },
    { ownerId: "usr_luisana", item: "sillasColores", city: "Punto Fijo", zone: "Centro", latitude: 11.6956, longitude: -70.199 },
    { ownerId: "usr_luisana", item: "lamparaEscritorio", city: "La Vela de Coro", zone: "Centro", latitude: 11.454, longitude: -69.569 },
    { ownerId: "usr_luisana", item: "taladroTrueque", city: "Tucacas", zone: "Centro", latitude: 10.789, longitude: -68.327 },
  ],
  guarico: [
    { ownerId: "usr_jose", item: "sillasEvento", city: "San Juan de los Morros", zone: "Centro", latitude: 9.9115, longitude: -67.3538 },
    { ownerId: "usr_jose", item: "lamparaLectura", city: "Calabozo", zone: "Centro", latitude: 8.9242, longitude: -67.4293 },
    { ownerId: "usr_jose", item: "franelasVerdes", city: "Valle de la Pascua", zone: "Centro", latitude: 9.2155, longitude: -66.0073 },
    { ownerId: "usr_jose", item: "librosPrestamo", city: "Altagracia de Orituco", zone: "Centro", latitude: 9.8601, longitude: -66.3814 },
  ],
  "la-guaira": [
    { ownerId: "usr_kevin", item: "biciPaseo", city: "Catia La Mar", zone: "Playa Grande", latitude: 10.598, longitude: -67.023 },
    { ownerId: "usr_kevin", item: "bibliotecaMadera", city: "Maiquetía", zone: "Centro", latitude: 10.595, longitude: -66.956 },
    { ownerId: "usr_kevin", item: "taladroInalambrico", city: "Macuto", zone: "Centro", latitude: 10.6035, longitude: -66.891 },
    { ownerId: "usr_kevin", item: "bloquesObra", city: "Naiguatá", zone: "Centro", latitude: 10.615, longitude: -66.739 },
  ],
  lara: [
    { ownerId: "usr_mariangel", item: "laptopCurso", city: "Barquisimeto", zone: "Del Este", latitude: 10.067, longitude: -69.29 },
    { ownerId: "usr_mariangel", item: "sofaRegalo", city: "Barquisimeto", zone: "Centro", latitude: 10.0678, longitude: -69.322 },
    { ownerId: "usr_mariangel", item: "plantaHijos", city: "Cabudare", zone: "La Piedad", latitude: 10.0336, longitude: -69.2629 },
    { ownerId: "usr_mariangel", item: "ropaActividad", city: "Quíbor", zone: "Centro", latitude: 9.9281, longitude: -69.6201 },
    { ownerId: "usr_mariangel", item: "librosTrueque", city: "Carora", zone: "Zona Colonial", latitude: 10.1753, longitude: -70.081 },
  ],
  merida: [
    { ownerId: "usr_alejandro", item: "librosNegocios", city: "Mérida", zone: "Milla", latitude: 8.605, longitude: -71.14 },
    { ownerId: "usr_alejandro", item: "sillasTrueque", city: "Mérida", zone: "La Pedregosa", latitude: 8.58, longitude: -71.185 },
    { ownerId: "usr_alejandro", item: "herramientasMano", city: "Ejido", zone: "Centro", latitude: 8.5479, longitude: -71.2406 },
    { ownerId: "usr_alejandro", item: "laptopRepuesto", city: "Tovar", zone: "Centro", latitude: 8.3317, longitude: -71.7547 },
    { ownerId: "usr_alejandro", item: "franelasTrueque", city: "El Vigía", zone: "Centro", latitude: 8.6135, longitude: -71.657 },
  ],
  miranda: [
    { ownerId: "usr_andreina", item: "bibliotecaTrueque", city: "Guarenas", zone: "Trapichito", latitude: 10.47, longitude: -66.615 },
    { ownerId: "usr_andreina", item: "biciRegalo", city: "Guatire", zone: "Centro", latitude: 10.472, longitude: -66.542 },
    { ownerId: "usr_andreina", item: "taladroSemana", city: "Santa Teresa del Tuy", zone: "Centro", latitude: 10.233, longitude: -66.664 },
    { ownerId: "usr_andreina", item: "maderaObra", city: "Ocumare del Tuy", zone: "Centro", latitude: 10.1182, longitude: -66.7751 },
    { ownerId: "usr_andreina", item: "cablesRollo", city: "Higuerote", zone: "Centro", latitude: 10.479, longitude: -66.102 },
  ],
  monagas: [
    { ownerId: "usr_carlos", item: "monitorFalla", city: "Maturín", zone: "Centro", latitude: 9.7457, longitude: -63.1832 },
    { ownerId: "usr_carlos", item: "mesaRedonda", city: "Maturín", zone: "Tipuro", latitude: 9.78, longitude: -63.2 },
    { ownerId: "usr_carlos", item: "biciPrestamo", city: "Punta de Mata", zone: "Centro", latitude: 9.6923, longitude: -63.62 },
    { ownerId: "usr_carlos", item: "ropaTrabajo", city: "Caripe", zone: "Centro", latitude: 10.1716, longitude: -63.499 },
  ],
  "nueva-esparta": [
    { ownerId: "usr_fabiola", item: "alicatesLote", city: "Porlamar", zone: "Centro", latitude: 10.9577, longitude: -63.8697 },
    { ownerId: "usr_fabiola", item: "mesaFiesta", city: "Pampatar", zone: "Centro", latitude: 10.999, longitude: -63.8 },
    { ownerId: "usr_fabiola", item: "laptopEstudio", city: "La Asunción", zone: "Centro", latitude: 11.0333, longitude: -63.8628 },
    { ownerId: "usr_fabiola", item: "plantaSabila", city: "Juan Griego", zone: "Centro", latitude: 11.081, longitude: -63.962 },
  ],
  portuguesa: [
    { ownerId: "usr_yorman", item: "sillasColores", city: "Acarigua", zone: "Centro", latitude: 9.5545, longitude: -69.1956 },
    { ownerId: "usr_yorman", item: "herramientasTrueque", city: "Araure", zone: "Centro", latitude: 9.5815, longitude: -69.238 },
    { ownerId: "usr_yorman", item: "monitorTaller", city: "Guanare", zone: "Centro", latitude: 9.0436, longitude: -69.7489 },
    { ownerId: "usr_yorman", item: "lamparaEscritorio", city: "Turén", zone: "Centro", latitude: 9.333, longitude: -69.116 },
  ],
  sucre: [
    { ownerId: "usr_rosangela", item: "mesaRegalo", city: "Cumaná", zone: "Centro", latitude: 10.453, longitude: -64.17 },
    { ownerId: "usr_rosangela", item: "lamparaEstudio", city: "Carúpano", zone: "Centro", latitude: 10.664, longitude: -63.254 },
    { ownerId: "usr_rosangela", item: "monitorCasa", city: "Cariaco", zone: "Centro", latitude: 10.495, longitude: -63.552 },
  ],
  tachira: [
    { ownerId: "usr_leonardo", item: "sofaVerde", city: "San Cristóbal", zone: "Barrio Obrero", latitude: 7.775, longitude: -72.22 },
    { ownerId: "usr_leonardo", item: "cablesRed", city: "San Cristóbal", zone: "La Concordia", latitude: 7.755, longitude: -72.23 },
    { ownerId: "usr_leonardo", item: "escombroLimpio", city: "Táriba", zone: "Centro", latitude: 7.8188, longitude: -72.2243 },
    { ownerId: "usr_leonardo", item: "taladroSemana", city: "Rubio", zone: "Centro", latitude: 7.701, longitude: -72.356 },
    { ownerId: "usr_leonardo", item: "librosTrueque", city: "La Grita", zone: "Centro", latitude: 8.133, longitude: -71.983 },
  ],
  trujillo: [
    { ownerId: "usr_betania", item: "taladroTrueque", city: "Valera", zone: "Centro", latitude: 9.3178, longitude: -70.6036 },
    { ownerId: "usr_betania", item: "monitorTaller", city: "Trujillo", zone: "Centro", latitude: 9.366, longitude: -70.436 },
    { ownerId: "usr_betania", item: "sillasColores", city: "Boconó", zone: "Centro", latitude: 9.253, longitude: -70.252 },
  ],
  yaracuy: [
    { ownerId: "usr_hector", item: "librosNegocios", city: "San Felipe", zone: "Centro", latitude: 10.3399, longitude: -68.7425 },
    { ownerId: "usr_hector", item: "bibliotecaTrueque", city: "Chivacoa", zone: "Centro", latitude: 10.1603, longitude: -68.895 },
    { ownerId: "usr_hector", item: "laptopCurso", city: "Nirgua", zone: "Centro", latitude: 10.15, longitude: -68.565 },
  ],
  zulia: [
    { ownerId: "usr_maria", item: "mesaFiesta", city: "Maracaibo", zone: "Santa Lucía", latitude: 10.65, longitude: -71.605 },
    { ownerId: "usr_maria", item: "plantaHijos", city: "Maracaibo", zone: "La Limpia", latitude: 10.66, longitude: -71.665 },
    { ownerId: "usr_maria", item: "cablesRed", city: "San Francisco", zone: "Centro", latitude: 10.556, longitude: -71.65 },
    { ownerId: "usr_maria", item: "ropaActividad", city: "Cabimas", zone: "Centro", latitude: 10.401, longitude: -71.446 },
    { ownerId: "usr_maria", item: "bloquesObra", city: "Machiques", zone: "Centro", latitude: 10.06, longitude: -72.552 },
  ],
};

const LATEST = Date.UTC(2026, 11, 20, 18);
const HOUR = 60 * 60 * 1000;

export const stateListings: Listing[] = Object.entries(PLACES).flatMap(([slug, places], stateIndex) =>
  places.map(({ item, ...place }, index) => ({
    id: `lst_${slug}_${index + 1}`,
    ...ITEMS[item],
    ...place,
    status: "disponible" as const,
    // Fechas repartidas por las últimas semanas, sin depender del reloj.
    publishedAt: new Date(LATEST - (index * 131 + stateIndex * 7) * HOUR).toISOString(),
  })),
);
