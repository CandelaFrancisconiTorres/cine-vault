import { useParams, useNavigate } from 'react-router-dom';
import { obtenerDetalleTitulo } from '../api/omdb-api';
import { useFetch } from '../hooks/useFetch';
import { useFavoritos } from '../hooks/useFavoritos';
import { Cargando } from '../components/EstadoFeedback';
import NoEncontrado from './NoEncontrado';

const POSTER_FALLBACK =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="350" height="500" viewBox="0 0 350 500"><rect width="350" height="500" fill="%231d0538"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%2300ff66" font-family="sans-serif" font-size="20">Sin póster</text></svg>';

export default function Detalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { favoritos, esFavorito, toggleFavorito } = useFavoritos();

  const tituloEnFavoritos = favoritos.find((item) => item.id === id);

  const { data: tituloApi, loading, error } = useFetch(
    (signal) => obtenerDetalleTitulo(id, signal),
    [id]
  );

  const titulo = tituloApi || tituloEnFavoritos;

  if (loading && !tituloEnFavoritos) return <Cargando />;

  if ((error || !titulo) && !tituloEnFavoritos) {
    if (!navigator.onLine) {
      return (
        <section className="detalle-seccion" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <h2>🔌 Estás sin conexión</h2>
          <p style={{ margin: '1rem 0', color: '#94a3b8' }}>
            No se pudo cargar la información en línea de este título. Si lo tenés guardado en favoritos, podés verlo desde ahí.
          </p>
          <button onClick={() => navigate(-1)} className="btn-accion">
            ← Volver atrás
          </button>
        </section>
      );
    }
    return <NoEncontrado />;
  }

  const favoritoActivo = titulo ? esFavorito(titulo.id) : false;

  return (
    <section className="detalle-seccion">
      <button
        onClick={() => navigate(-1)}
        className="btn-accion btn-volver"
        style={{ marginBottom: '1.5rem' }}
      >
        ← Volver atrás
      </button>

      {titulo && (
        <div className="detalle-card">
          <img
            src={titulo.poster || POSTER_FALLBACK}
            alt={`Póster de ${titulo.title}`}
          />
          <div className="detalle-info">
            <h2>{titulo.title}</h2>
            {titulo.plot && <p>{titulo.plot}</p>}
            <ul>
              <li><strong>Año:</strong> {titulo.year || 'N/D'}</li>
              <li><strong>Tipo:</strong> {titulo.type || 'N/D'}</li>
              {titulo.genre && <li><strong>Género:</strong> {titulo.genre}</li>}
              {titulo.director && <li><strong>Dirección:</strong> {titulo.director}</li>}
              {titulo.actors && <li><strong>Elenco:</strong> {titulo.actors}</li>}
              {titulo.runtime && <li><strong>Duración:</strong> {titulo.runtime}</li>}
              {titulo.imdbRating && <li><strong>IMDb:</strong> ⭐ {titulo.imdbRating}</li>}
            </ul>
            <button
              type="button"
              className={`btn-favorito-detalle ${favoritoActivo ? 'activo' : ''}`}
              onClick={() => toggleFavorito(titulo)}
              aria-pressed={favoritoActivo}
              style={{ marginTop: '1rem' }}
            >
              {favoritoActivo ? '★ Quitar de Favoritos' : '☆ Marcar como Favorito'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}