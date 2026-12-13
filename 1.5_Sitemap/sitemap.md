# 1.5. Sitemap (Arquitectura de la Información)

El siguiente diagrama representa la estructura jerárquica de páginas y vistas de **ValoPulse**, diferenciando las rutas públicas, las acciones condicionales para usuarios autenticados o suscriptores Pro, y los filtros interactivos disponibles:

![SiteMap](./diagrama.png)

### Leyenda de nodos:
* **`[Filtro]`**: Controles interactivos dentro de la vista para acotar los datos sin recargar la página.
* **`[Condic. Log]`**: Opciones visibles únicamente cuando el usuario ha iniciado sesión mediante *Riot Sign-On*.
* **`[Condic. Pro]`**: Funcionalidades exclusivas desbloqueadas para suscriptores activos de *ValoPulse Pro*.
