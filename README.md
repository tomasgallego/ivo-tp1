# CineLista — Catálogo de películas 🎬

Actividad diagnóstico de Frontend (5to año). Página web **estática** hecha con **Astro**, con un catálogo de películas que se puede buscar, filtrar y ordenar.

## Autoría

- **Nombre completo:** Tomás Gallego
- **Curso:** 5D TIC

## Temática

De las ideas de desarrollo propuestas en la consigna, se eligió la de **catálogo** (con la variante de películas): una grilla de películas armada con CSS Grid, con filtros por género, búsqueda por título y ordenamiento.

## ¿Qué es este proyecto?

Un catálogo de películas de una sola página (`index.astro`), organizado en 4 secciones:

1. **Hero** — presentación del sitio.
2. **Catálogo** — grid de películas con buscador, filtro por género y selector de orden (rating, año o título).
3. **Destacadas** — las 4 películas mejor puntuadas del catálogo.
4. **Sobre CineLista** — estadísticas del catálogo (cantidad de películas, géneros y rating promedio).

Al hacer click (o Enter) sobre cualquier película se abre un modal (`<dialog>` nativo) con su sinopsis completa, año, rating y géneros.

El catálogo se completa con datos de la API de **[TMDB](https://www.themoviedb.org/)** en el momento del build (no en el navegador), así que el sitio termina siendo 100% estático. Si no hay una API key configurada, o la API no responde, el proyecto usa automáticamente un catálogo local de respaldo (`src/data/fallback-movies.json`) para que el build nunca se rompa.

## Requisitos de la consigna

**Mínimos:**

- [x] 1 página principal (`src/pages/index.astro`)
- [x] Al menos 3 secciones (Hero, Catálogo, Destacadas y Sobre CineLista → 4 secciones)
- [x] Responsive básico (mobile-first, grid fluido, menú mobile)
- [x] Comportamiento con JavaScript (búsqueda en vivo, filtro por género, orden combinable, modal de detalle, menú mobile y toggle de tema)

**Opcionales resueltos:**

- [x] Componentes reutilizables (`Header`, `Hero`, `MovieCard`, `FilterBar`, `StatCard`, `Footer`, `ThemeToggle`)
- [x] Fetch de API externa (TMDB, en build time)
- [x] Dark mode (con persistencia en `localStorage` y sin flash al cargar)
- [x] Animaciones (transiciones en hover de cards, apertura del modal, cambio de tema)

**Opcionales no incluidos** (por decisión de diseño, no por limitación): librerías CSS de terceros —se hizo CSS a mano a propósito— e integración con otras librerías/frameworks.

## Herramientas usadas

- **[Astro](https://astro.build/)** — generador de sitios estáticos, con componentes `.astro` reutilizables.
- **HTML semántico** (`header`, `nav`, `main`, `section`, `article`, `footer`, `dialog`).
- **CSS** vanilla con variables (custom properties), Flexbox y CSS Grid — sin librerías, para practicar CSS "a mano". Incluye modo oscuro y diseño responsive (mobile-first).
- **JavaScript vanilla** (sin frameworks) para: búsqueda en vivo, filtro por género, orden combinable, contador de resultados, modal de detalle, menú mobile y toggle de tema oscuro con persistencia en `localStorage`.
- **[TMDB API](https://developer.themoviedb.org/docs)** — fuente de datos del catálogo (fetch en build time).

## Estructura del proyecto

```
src/
├── components/     # Header, Hero, MovieCard, FilterBar, StatCard, Footer, ThemeToggle
├── data/           # Catálogo de respaldo local (JSON)
├── layouts/        # Layout base (head, meta tags, script anti-flash de tema)
├── lib/            # Cliente de la API de TMDB (fetch + normalización + fallback)
├── pages/          # index.astro (única página)
└── styles/         # Estilos globales y variables de tema
```

## Cómo ejecutarlo

Requiere [Node.js](https://nodejs.org/) 18 o superior.

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar el servidor de desarrollo
npm run dev
```

Abrir `http://localhost:4321` en el navegador.

> **Nota:** el proyecto funciona igual sin configurar `.env` — en ese caso usa el catálogo local de respaldo en vez de consultar la API.

### Build de producción

```bash
npm run build     # genera el sitio estático en dist/
npm run preview   # sirve dist/ localmente para probarlo
```

## Deploy

Pensado para desplegarse en **Vercel** o **Netlify** como sitio estático (`npm run build` → carpeta `dist/`). Si se quiere usar la API real de TMDB en producción, hay que cargar la variable de entorno `TMDB_API_KEY` en la configuración del proveedor de hosting.
