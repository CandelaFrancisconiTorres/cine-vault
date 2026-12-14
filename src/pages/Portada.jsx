import { Link } from 'react-router-dom';

export default function Portada() {
  return (
    <section className="portada">
      <div className="portada-contenido">
        <h2>Bienvenido a Cine Vault</h2>
        <p>
          Buscá películas y series en OMDb, filtrá por formato, consultá fichas técnicas
          y guardá tus favoritos en tu navegador.
        </p>
        <Link to="/titulos" className="btn-principal">
          Explorar Catálogo
        </Link>
      </div>
    </section>
  );
}