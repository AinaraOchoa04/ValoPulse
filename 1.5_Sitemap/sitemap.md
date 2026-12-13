# 1.5. Sitemap (Arquitectura de la Información)

El siguiente diagrama representa la estructura jerárquica de páginas y vistas de **ValoPulse**, diferenciando las rutas públicas, las acciones condicionales para usuarios autenticados o suscriptores Pro, y los filtros interactivos disponibles:

```text
                                 ┌─────────────────────────┐
                                 │     PÁGINA PRINCIPAL    │
                                 │  (Buscador por Riot ID) │
                                 └────────────┬────────────┘
                                              │
       ┌──────────────┬──────────────┬────────┴────────┬──────────────┬──────────────┐
       ▼              ▼              ▼                 ▼              ▼              ▼
┌─────────────┐ ┌───────────┐ ┌─────────────┐  ┌──────────────┐ ┌───────────┐ ┌───────────┐
│   PERFIL    │ │  AGENTES  │ │    MAPAS    │  │ VALOPULSE    │ │   AYUDA   │ │  INICIAR  │
│  JUGADOR    │ │  (Meta)   │ │   (Meta)    │  │     PRO      │ │ / GLOSARIO│ │  SESIÓN   │
└──────┬──────┘ └─────┬─────┘ └──────┬──────┘  └──────┬───────┘ └───────────┘ └─────┬─────┘
       │              │              │                │                             │
       │        ┌─────┴─────┐  ┌─────┴─────┐    ┌─────┴─────┐                 ┌─────┴─────┐
       │        │ [Filtro]  │  │ [Filtro]  │    │[Condic.Pro]│                 │[Condic.Log]│
       │        │  Por Rol  │  │ Por Rango │    │ Contratar /│                 │ MI CUENTA │
       │        └───────────┘  └───────────┘    │  Gestionar │                 └─────┬─────┘
       │                                        └────────────┘                       │
       ├───────────────────┬───────────────────┬──────────────────┐            ┌─────┴─────┐
       ▼                   ▼                   ▼                  ▼            │Preferencias│
┌─────────────┐     ┌─────────────┐     ┌─────────────┐    ┌─────────────┐     │y Cerrar   │
│  HISTORIAL  │     │ DIAGNÓSTICO │     │ESTADÍSTICAS │    │ COMPARADOR  │     │  Sesión   │
│  PARTIDAS   │     │   TÁCTICO   │     │AGENTE / MAPA│    │ RANGO ALTO  │     └───────────┘
└──────┬──────┘     └─────────────┘     └─────────────┘    │[Condic. Pro]│
       │                                                   └─────────────┘
       ├─► [Filtro] Modo de juego (Competitivo / Normal / Premier)
       │
       ▼
┌─────────────┐
│   DETALLE   │
│ DE PARTIDA  │
└──────┬──────┘
       ├─► Tabla de rendimiento (10 jugadores)
       ├─► Duelos directos (Head-to-Head)
       └─► Economía y eventos por ronda
```

### Leyenda de nodos:
* **`[Filtro]`**: Controles interactivos dentro de la vista para acotar los datos sin recargar la página.
* **`[Condic. Log]`**: Opciones visibles únicamente cuando el usuario ha iniciado sesión mediante *Riot Sign-On*.
* **`[Condic. Pro]`**: Funcionalidades exclusivas desbloqueadas para suscriptores activos de *ValoPulse Pro*.
