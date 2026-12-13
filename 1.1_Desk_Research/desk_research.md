# 1.1. Desk Research (Investigación de Escritorio)

Antes de diseñar la interfaz de **ValoPulse**, se ha realizado una investigación de escritorio dividida en tres pilares: patrones de diseño estándar, análisis competitivo (*Benchmarking*) y minería de opiniones reales de jugadores (*Review Mining*).

---

## 1. Patrones de Diseño (Design Patterns & Ley de Jakob)
Según la **Ley de Jakob**, los usuarios pasan la mayor parte de su tiempo en otras plataformas web, por lo que esperan que nuestra interfaz funcione de manera familiar y predecible:
* **Buscador central protagonista (Hero Search):** Al igual que en Google o en trackers consolidados, el elemento principal de la pantalla de inicio debe ser una barra de búsqueda única y clara donde introducir el identificador `Nombre#TAG`.
* **Navegación superior fija (Sticky Top Navbar):** Logotipo a la izquierda, secciones principales en el centro (*Inicio, Agentes, Mapas, Pro*) y el botón de autenticación (*Iniciar sesión con Riot*) en la esquina superior derecha.
* **Tarjetas de resumen de partidas (Match Cards):** Uso de codificación por color lateral (verde/cian para victoria, rojo para derrota) con el icono del agente a la izquierda, el marcador en el centro y las estadísticas K/D/A a la derecha.
* **Tema oscuro nativo (Dark Mode):** Estándar absoluto en plataformas de *gaming* y *eSports* para evitar fatiga ocular tras largas sesiones frente al monitor.

---

## 2. Benchmarking (Análisis de Competencia)

| Plataforma | Lo que hace MUY BIEN (Inspiración) | Lo que hace MUY MAL (Oportunidad de mejora) |
| :--- | :--- | :--- |
| **Tracker.gg** | Base de datos exhaustiva, actualización rápida tras cada partida y desglose claro de rondas. | Interfaz saturada de banners publicitarios intrusivos; exceso de tablas numéricas sin consejos prácticos. |
| **Blitz.gg** | Ofrece consejos tácticos automatizados y recomendaciones previas a la partida. | Obliga a instalar una app de escritorio pesada (Overwolf) que consume mucha RAM y baja los FPS del juego. |
| **Mobalytics** | Gran presentación visual y categorización del estilo de juego mediante gráficos radar. | Muro de pago muy agresivo desde el primer clic y tiempos de carga lentos en perfiles nuevos. |

---

## 3. Review Mining (Minería de Opiniones en Reddit y Foros)
Tras analizar reseñas y hilos en comunidades como `r/VALORANT` y `r/AgentAcademy`, las principales quejas de los usuarios hacia las herramientas actuales son:
1. *"No quiero instalar programas en segundo plano que me bajen los FPS mientras juego; prefiero mirarlo en el navegador o en el móvil."*
2. *"Me dan 50 números distintos (ACS, ADR, KAST, DDΔ), pero no me dicen qué estoy haciendo mal para no subir de rango."*
3. *"La publicidad en web ocupa media pantalla y hace que el móvil vaya lentísimo."*

**Conclusión para ValoPulse:** Diseñar una interfaz **100 % web y responsiva**, limpia de ruido visual, que traduzca los datos brutos en **3 consejos tácticos claros y accionables**.
