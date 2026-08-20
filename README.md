# CineLista — Catálogo de películas 🎬

Actividad diagnóstico de Frontend (5to año). Página web **estática** hecha con **Astro**, con un catálogo de películas que se puede buscar, filtrar y ordenar.

## ¿Qué es este proyecto?

Un catálogo de películas de una sola página (`index.astro`), organizado en 4 secciones:

1. **Hero** — presentación del sitio.
2. **Catálogo** — grid de películas con buscador, filtro por género y selector de orden (rating, año o título).
3. **Destacadas** — las 4 películas mejor puntuadas del catálogo.
4. **Sobre el proyecto** — estadísticas del catálogo (cantidad de películas, géneros y rating promedio).

Al hacer click (o Enter) sobre cualquier película se abre un modal (`<dialog>` nativo) con su sinopsis completa, año, rating y géneros.

El catálogo se completa con datos de la API de **[TMDB](https://www.themoviedb.org/)** en el momento del build (no en el navegador), así que el sitio termina siendo 100% estático. Si no hay una API key configurada, o la API no responde, el proyecto usa automáticamente un catálogo local de respaldo (`src/data/fallback-movies.json`) para que el build nunca se rompa.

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

# 2. (Opcional) configurar la API key de TMDB
cp .env.example .env
# Editar .env y completar TMDB_API_KEY con el "API Read Access Token
# (v4 auth)" (el token largo, no el "API Key" corto) que se obtiene
# gratis en https://www.themoviedb.org/settings/api

# 3. Levantar el servidor de desarrollo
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
