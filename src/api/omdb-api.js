const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export async function buscarTitulos(params = {}, signal) {
  if (!API_KEY) {
    throw new Error('Falta configurar VITE_OMDB_API_KEY en las variables de entorno.');
  }

  const query = (params.s || '').trim() || 'movie';
  const urlParams = new URLSearchParams();
  urlParams.append('apikey', API_KEY);
  urlParams.append('s', query);
  urlParams.append('page', String(params.page || 1));

  if (params.type) {
    urlParams.append('type', params.type); // 'movie', 'series' o 'episode'
  }

  const response = await fetch(`${BASE_URL}?${urlParams.toString()}`, { signal });

  if (!response.ok) {
    throw new Error(`Error en la API: ${response.status}`);
  }

  const data = await response.json();

  if (data.Response === 'False') {
    const msg = data.Error || 'No se encontraron resultados';
    if (msg.toLowerCase().includes('not found')) {
      return { results: [], totalResults: 0 };
    }
    throw new Error(msg);
  }

  const total = Number(data.totalResults || 0);
  const results = (data.Search || []).map((item) => ({
    id: item.imdbID,
    title: item.Title,
    year: item.Year,
    type: item.Type,
    poster: item.Poster && item.Poster !== 'N/A' ? item.Poster : null,
  }));

  return { results, totalResults: total };
}

export async function obtenerDetalleTitulo(imdbID, signal) {
  if (!API_KEY) {
    throw new Error('Falta configurar VITE_OMDB_API_KEY en las variables de entorno.');
  }

  const urlParams = new URLSearchParams({
    apikey: API_KEY,
    i: imdbID,
    plot: 'full',
  });

  const response = await fetch(`${BASE_URL}?${urlParams.toString()}`, { signal });

  if (!response.ok) {
    const error = new Error('Título no encontrado');
    error.status = response.status;
    throw error;
  }

  const data = await response.json();

  if (data.Response === 'False') {
    const error = new Error(data.Error || 'Título no encontrado');
    error.status = 404;
    throw error;
  }

  return {
    id: data.imdbID,
    title: data.Title,
    year: data.Year,
    type: data.Type,
    rated: data.Rated,
    released: data.Released,
    runtime: data.Runtime,
    genre: data.Genre,
    director: data.Director,
    writer: data.Writer,
    actors: data.Actors,
    plot: data.Plot,
    language: data.Language,
    country: data.Country,
    imdbRating: data.imdbRating,
    poster: data.Poster && data.Poster !== 'N/A' ? data.Poster : null,
  };
}