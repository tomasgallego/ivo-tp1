// Capa de datos del catálogo.
//
// Esta función corre en build time (dentro del frontmatter de index.astro),
// NUNCA en el navegador del usuario. Por eso la API key puede vivir tranquila
// en una variable de entorno: no termina en el HTML ni en el JS del cliente.
//
// Si no hay API key configurada, o si TMDB no responde (sin conexión, rate
// limit, key inválida, etc.), se usa un dataset local de respaldo para que
// el sitio siempre pueda buildearse y mostrarse correctamente.

import fallbackMovies from '../data/fallback-movies.json';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500';

/**
 * Trae películas populares desde TMDB (o el fallback local si algo falla)
 * ya normalizadas al formato que usan los componentes del sitio.
 * @returns {Promise<Array>}
 */
export async function getMovies() {
  const apiKey = import.meta.env.TMDB_API_KEY;

  if (!apiKey) {
    console.warn(
      '[tmdb] No se encontró TMDB_API_KEY en el entorno. Usando catálogo de respaldo local.'
    );
    return fallbackMovies;
  }

  try {
    const [genresMap, page1, page2] = await Promise.all([
      getGenresMap(apiKey),
      fetchPopularPage(apiKey, 1),
      fetchPopularPage(apiKey, 2),
    ]);

    const rawMovies = [...page1, ...page2];

    return rawMovies.map((movie) => normalizeMovie(movie, genresMap));
  } catch (error) {
    console.warn(
      '[tmdb] Falló el fetch a la API de TMDB, se usa el catálogo de respaldo local:',
      error.message
    );
    return fallbackMovies;
  }
}

async function fetchPopularPage(apiKey, page) {
  const url = `${TMDB_BASE_URL}/movie/popular?language=es-ES&page=${page}`;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });

  if (!response.ok) {
    throw new Error(`TMDB respondió ${response.status} en /movie/popular`);
  }

  const data = await response.json();
  return data.results ?? [];
}

async function getGenresMap(apiKey) {
  const url = `${TMDB_BASE_URL}/genre/movie/list?language=es-ES`;
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });

  if (!response.ok) {
    throw new Error(`TMDB respondió ${response.status} en /genre/movie/list`);
  }

  const data = await response.json();
  const map = new Map();
  for (const genre of data.genres ?? []) {
    map.set(genre.id, genre.name);
  }
  return map;
}

function normalizeMovie(movie, genresMap) {
  const genreNames = (movie.genre_ids ?? [])
    .map((id) => genresMap.get(id))
    .filter(Boolean);

  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview || 'Sin sinopsis disponible.',
    posterUrl: movie.poster_path ? `${POSTER_BASE_URL}${movie.poster_path}` : null,
    rating: Math.round((movie.vote_average ?? 0) * 10) / 10,
    year: movie.release_date ? Number(movie.release_date.slice(0, 4)) : null,
    genres: genreNames.length > 0 ? genreNames : ['Sin clasificar'],
  };
}
