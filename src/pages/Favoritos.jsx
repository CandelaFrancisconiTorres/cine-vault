import { useFavoritos } from '../hooks/useFavoritos';
import TarjetaTitulo from '../components/TarjetaTitulo';
import { VacioFeedback } from '../components/EstadoFeedback';

export default function Favoritos() {
  const { favoritos, esFavorito, toggleFavorito } = useFavoritos();

  return (
    <section className="favoritos-seccion">
      <h2>Tus Títulos Favoritos</h2>
      {favoritos.length === 0 ? (
        <VacioFeedback mensaje="Aún no tenés películas o series marcadas como favoritas." />
      ) : (
        <div className="grilla-personajes">
          {favoritos.map((titulo) => (
            <TarjetaTitulo
              key={titulo.id}
              titulo={titulo}
              esFavorito={esFavorito(titulo.id)}
              onToggleFavorito={toggleFavorito}
            />
          ))}
        </div>
      )}
    </section>
  );
}