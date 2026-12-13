// Archivo adaptado al esquema UX-DIU-Toolkit para ValoPulse
const journeyMap = {
  persona: "Carlos Mendoza (21 años - Jugador Competitivo)",
  escenario: "Acaba de perder 3 partidas seguidas en rango Platino y quiere descubrir qué está fallando en su juego.",
  fases: [
    {
      fase: "1. Descubrimiento y Acceso",
      objetivo: "Encontrar una herramienta web rápida para revisar sus últimas partidas sin instalar nada.",
      puntoContacto: "Buscador Google / Enlace compartido en Discord -> Home de ValoPulse",
      emocion: "Neutro / Esperanzado (3/5)",
      conflictos: "Miedo a que le pidan descargar un instalador o registrarse antes de ver sus datos."
    },
    {
      fase: "2. Búsqueda de Perfil",
      objetivo: "Introducir su Riot ID y localizar su historial reciente.",
      puntoContacto: "Barra de búsqueda central en la página principal de ValoPulse",
      emocion: "Positivo (4/5)",
      conflictos: "Posible error al escribir el #TAG o confusión si tiene el perfil privado en Riot."
    },
    {
      fase: "3. Exploración de Métricas",
      objetivo: "Analizar su rendimiento global, K/D, daño por ronda y mapas jugados.",
      puntoContacto: "Dashboard de Perfil de Jugador y pestaña de Mapas/Agentes",
      emocion: "Muy Positivo (5/5)",
      conflictos: "Si la API de Riot tarda en responder, podría pensar que la web se ha bloqueado si no ve feedback."
    },
    {
      fase: "4. Diagnóstico Táctico",
      objetivo: "Entender por qué está perdiendo rondas en defensa y recibir consejos accionables.",
      puntoContacto: "Módulo de Diagnóstico Táctico y Desglose de Partida",
      emocion: "Entusiasmado (5/5)",
      conflictos: "Encontrar algunas comparativas avanzadas bloqueadas bajo el plan ValoPulse Pro."
    },
    {
      fase: "5. Conversión / Recurrencia",
      objetivo: "Guardar su perfil como favorito o suscribirse a ValoPulse Pro para seguimiento continuo.",
      puntoContacto: "Botón 'Iniciar sesión con Riot' / Modal ValoPulse Pro",
      emocion: "Satisfecho (4/5)",
      conflictos: "Dudas sobre la facilidad para cancelar la suscripción mensual."
    }
  ]
};

export default journeyMap;
