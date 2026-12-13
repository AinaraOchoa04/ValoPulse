// Archivo adaptado al esquema UX-DIU-Toolkit para ValoPulse
const personas = [
  {
    id: 0,
    nombre: "Carlos Mendoza",
    edad: 21,
    ocupacion: "Estudiante de Ingeniería Informática y jugador competitivo",
    personalidad: "Analítico, competitivo, impaciente con interfaces lentas, perfeccionista",
    acercaDe: "Juega 2 o 3 partidas clasificatorias cada noche con su grupo de amigos. Quiere subir de Platino a Ascendente y busca entender por qué pierde rondas clave en defensa.",
    tecnologia: {
      usoInternet: "Alto",
      dispositivos: "PC Gaming (2 monitores) y Smartphone Android",
      experienciaTrackers: "Alta (ha usado Tracker.gg y Blitz.gg)"
    },
    necesidades: [
      "Consultar su daño medio por ronda (ADR) y porcentaje de victorias por mapa en menos de 10 segundos.",
      "Recibir recomendaciones tácticas concretas basadas en sus últimas 20 partidas.",
      "Consultar las estadísticas desde el móvil entre partidas sin que se trabe la web."
    ],
    frustraciones: [
      "Odia tener que descargar aplicaciones de escritorio que consumen memoria RAM y bajan los FPS.",
      "Se frustra cuando una web tarda más de 3 segundos en cargar o está llena de anuncios invasivos.",
      "No quiere ver solo tablas frías sin saber qué aspecto de su juego debe mejorar."
    ]
  },
  {
    id: 1,
    nombre: "Laura Sánchez",
    edad: 26,
    ocupacion: "Diseñadora Gráfica y jugadora casual/social",
    personalidad: "Creativa, visual, curiosa, prefiere interfaces limpias y guiadas",
    acercaDe: "Lleva 6 meses jugando a Valorant con compañeros de trabajo. No domina toda la jerga técnica de los eSports y quiere aprender qué agentes le funcionan mejor.",
    tecnologia: {
      usoInternet: "Alto",
      dispositivos: "MacBook Air y iPhone",
      experienciaTrackers: "Baja (primera vez que usa un tracker)"
    },
    necesidades: [
      "Entender de forma visual y sencilla con qué agente tiene mejor rendimiento.",
      "Iniciar sesión con un solo clic usando su cuenta de Riot sin rellenar formularios largos.",
      "Ver explicaciones claras de qué significa cada métrica sin tecnicismos."
    ],
    frustraciones: [
      "Abandona inmediatamente páginas recargadas llenas de números y siglas incomprensibles.",
      "Desconfía de webs que piden su contraseña de Riot directamente en lugar de usar OAuth oficial.",
      "Le molesta que le pidan tarjeta de crédito antes de poder probar la herramienta."
    ]
  }
];

export default personas;
