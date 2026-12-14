import { Link } from 'react-router-dom';

const POSTER_FALLBACK =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420"><rect width="300" height="420" fill="%231d0538"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%2300ff66" font-family="sans-serif" font-size="18">Sin póster</text></svg>';

export default function TarjetaTitulo({ titulo, esFavorito, onToggleFavorito }) {
  const etiquetaTipo =
    titulo.type === 'series' ? 'Serie' : titulo.type === 'episode' ? 'Episodio' : 'Película';

  return (
    <article className="tarjeta-personaje">
      <Link to={`/titulos/${titulo.id}`} className="tarjeta-link">
        <img
          src={titulo.poster || POSTER_FALLBACK}
          alt={`Póster de ${titulo.title}`}
          loading="lazy"
        />
        <div className="tarjeta-info">
          <h3>{titulo.title}</h3>
          <p className="estado-item">
            <span className="status-dot alive"></span>
            {etiquetaTipo} · {titulo.year}
          </p>
        </div>
      </Link>
      <button
        type="button"
        className={`btn-favorito ${esFavorito ? 'activo' : ''}`}
        onClick={() => onToggleFavorito(titulo)}
        aria-pressed={esFavorito}
        aria-label={
          esFavorito
            ? `Quitar ${titulo.title} de favoritos`
            : `Marcar ${titulo.title} como favorito`
        }
      >
        {esFavorito ? '★' : '☆'}
      </button>
    </article>
  );
}