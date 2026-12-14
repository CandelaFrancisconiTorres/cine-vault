import { useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { buscarTitulos } from '../api/omdb-api';
import { useFetch } from '../hooks/useFetch';
import { useFavoritos } from '../hooks/useFavoritos';
import TarjetaTitulo from '../components/TarjetaTitulo';
import { Cargando, ErrorFeedback, VacioFeedback } from '../components/EstadoFeedback';

const RESULTADOS_POR_PAGINA = 10; // OMDb devuelve hasta 10 resultados por página

export default function Listado() {
  const [searchParams, setSearchParams] = useSearchParams();

  const busquedaQuery = searchParams.get('s') || 'matrix';
  const tipoQuery = searchParams.get('type') || '';
  const paginaQuery = Math.max(1, parseInt(searchParams.get('page') || '1', 10));

  const [busquedaInput, setBusquedaInput] = useState(busquedaQuery);

  useEffect(() => {
    setBusquedaInput(busquedaQuery);
  }, [busquedaQuery]);

  const { data, loading, error } = useFetch(
    (signal) => buscarTitulos({ s: busquedaQuery, type: tipoQuery, page: paginaQuery }, signal),
    [busquedaQuery, tipoQuery, paginaQuery]
  );

  const { esFavorito, toggleFavorito } = useFavoritos();

  const totalPaginas = Math.max(1, Math.ceil((data?.totalResults || 0) / RESULTADOS_POR_PAGINA));

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const nuevosParams = new URLSearchParams(searchParams);
    const limpio = busquedaInput.trim();
    if (limpio) {
      nuevosParams.set('s', limpio);
    } else {
      nuevosParams.set('s', 'matrix');
    }
    nuevosParams.set('page', '1');
    setSearchParams(nuevosParams);
  };

  const handleTipoChange = (e) => {
    const nuevoTipo = e.target.value;
    const nuevosParams = new URLSearchParams(searchParams);
    if (nuevoTipo) {
      nuevosParams.set('type', nuevoTipo);
    } else {
      nuevosParams.delete('type');
    }
    nuevosParams.set('page', '1');
    setSearchParams(nuevosParams);
  };

  const cambiarPagina = (nuevaPagina) => {
    const nuevosParams = new URLSearchParams(searchParams);
    nuevosParams.set('page', String(nuevaPagina));
    setSearchParams(nuevosParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="listado-seccion">
      <h2>Catálogo de Películas y Series</h2>

      <div className="controles-busqueda">
        <form onSubmit={handleSearchSubmit} className="form-busqueda">
          <input
            type="text"
            placeholder="Buscar por título (ej: Matrix, Batman, Dark)..."
            value={busquedaInput}
            onChange={(e) => setBusquedaInput(e.target.value)}
            aria-label="Buscar títulos por nombre"
          />
          <button type="submit" className="btn-accion">Buscar</button>
        </form>

        <div className="filtro-estado">
          <label htmlFor="type-select">Tipo:</label>
          <select id="type-select" value={tipoQuery} onChange={handleTipoChange}>
            <option value="">Todos</option>
            <option value="movie">Películas</option>
            <option value="series">Series</option>
            <option value="episode">Episodios</option>
          </select>
        </div>
      </div>

      {loading && <Cargando />}
      {error && <ErrorFeedback mensaje={error} />}

      {!loading && !error && data?.results?.length === 0 && (
        <VacioFeedback mensaje="No se encontraron títulos con esa búsqueda o filtro." />
      )}

      {!loading && !error && data?.results?.length > 0 && (
        <>
          <div className="grilla-personajes">
            {data.results.map((titulo) => (
              <TarjetaTitulo
                key={titulo.id}
                titulo={titulo}
                esFavorito={esFavorito(titulo.id)}
                onToggleFavorito={toggleFavorito}
              />
            ))}
          </div>

          <div className="paginacion">
            <button
              onClick={() => cambiarPagina(paginaQuery - 1)}
              disabled={paginaQuery <= 1}
              className="btn-accion"
            >
              Anterior
            </button>
            <span>Página {paginaQuery} de {totalPaginas}</span>
            <button
              onClick={() => cambiarPagina(paginaQuery + 1)}
              disabled={paginaQuery >= totalPaginas}
              className="btn-accion"
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </section>
  );
}