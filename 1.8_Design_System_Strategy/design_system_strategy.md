# 1.8. Design System & Strategy

Antes de pasar al prototipado final de alta fidelidad (Hi-Fi) en Figma y a la programación en React, se define la estrategia de producto, identidad visual, guía de estilo y diseño defensivo de **ValoPulse**.

---

## 1. Feature Prioritization (Matriz MoSCoW)
Para asegurar un lanzamiento ágil y viable en su primera versión (MVP), las funcionalidades se priorizan en cuatro niveles:

* **MUST HAVE (Imprescindibles en v1.0):**
  * Búsqueda pública de perfiles por `Riot ID` (`Nombre#TAG`).
  * Historial de las últimas 20 partidas y vista detallada por partida.
  * Cálculo automático de métricas avanzadas (`ADR`, `KAST%`, `HS%`).
  * Motor básico de consejos tácticos personalizados.
  * Autenticación mediante *Riot Sign-On (OAuth 2.0)*.
* **SHOULD HAVE (Importantes para v1.1):**
  * Desglose detallado por Agentes y Mapas (Atacante vs. Defensor).
  * Pasarela de suscripción *ValoPulse Pro* (Stripe) y eliminación de anuncios.
* **COULD HAVE (Deseables a medio plazo):**
  * Comparador avanzado de métricas frente a rangos Inmortal/Radiante.
  * Informes semanales automatizados por correo electrónico.
* **WON'T HAVE (Descartadas en esta fase):**
  * Aplicación de escritorio (*overlay* dentro del juego) para evitar penalizar el rendimiento del PC.
  * Chat social interno entre jugadores.

---

## 2. Branding y Logotipo
La identidad de marca de **ValoPulse** transmite precisión táctica, dinamismo competitivo y claridad analítica. El isotipo fusiona una **V** geométrica afilada con una onda de **pulso cardíaco (ECG)** y un punto de mira táctico.

![Logotipo ValoPulse](./assets/logo_valopulse.jpg)

---

## 3. UI Guidelines (Guía de Estilo)

### Paleta de Colores
| Rol del Color | Muestra / Nombre | Código HEX | Uso en la Interfaz |
| :--- | :--- | :---: | :--- |
| **Fondo Principal** | Tactical Obsidian | `#0F1923` | Fondo general de la aplicación web. |
| **Superficie / Tarjetas** | Slate Armor | `#1A2634` | Contenedores, tarjetas de partidas y modales. |
| **Acento Primario** | Radiant Crimson | `#FF4655` | Botones principales (CTA), derrotas y alertas de error. |
| **Acento Secundario** | Pulse Cyan | `#00F0FF` | Victorias, indicadores positivos y líneas de gráficos. |
| **Texto Principal** | Pure White | `#FFFFFF` | Títulos, cifras clave y etiquetas activas. |
| **Texto Secundario** | Steel Muted | `#9AA5B1` | Subtítulos, fechas y descripciones complementarias. |

### Tipografía y Espaciado
* **Tipografía de Títulos:** `Rajdhani` o `Montserrat` (Bold / Uppercase) para transmitir estética *eSports* moderna.
* **Tipografía de Cuerpo y Datos:** `Inter` u `Open Sans` (Regular / Medium / SemiBold), con números tabulares (`tabular-nums`) para que las columnas de estadísticas alineen perfectamente.
* **Sistema de Espaciado (Rejilla base de 8px):** Márgenes y rellenos múltiplos de `8px` (`8px`, `16px`, `24px`, `32px`, `48px`), con bordes redondeados sutiles (`6px` en tarjetas y `4px` en botones) para mantener una apariencia táctica y afilada.

---

## 4. Diseño Defensivo y Patrones de Estado
Se han diseñado explícitamente los estados límite para evitar la frustración del usuario ante fallos de red, errores tipográficos o tiempos de espera de la API de Riot Games:

1. **Error 404 / Perfil no encontrado:** Mensaje claro indicando que el `Riot ID` no existe o es privado, con un botón directo para volver al buscador.
2. **Validación de formulario con error:** Borde en color `#FF4655`, mensaje explicativo inmediato debajo del campo indicando el formato obligatorio (`Nombre#TAG`) y bloqueo preventivo del botón de envío.
3. **Pantalla de carga (*Skeleton Screens*):** Bloques animados que replican la estructura de las tarjetas mientras se sincronizan las partidas con Riot Games, acompañados de un mensaje de estado en tiempo real.

![Diseño Defensivo ValoPulse](./assets/diseno_defensivo_estados.png)

---

## 5. Preparación para Diseño Hi-Fi (Figma)
Con todos los tokens de color, componentes atómicos (botones, *badges* de rango, tarjetas de partida, *inputs* con estados de error) y flujos validados en este sistema de diseño, el proyecto queda listo para su ensamblaje final en **Figma** como prototipo interactivo de alta fidelidad.
