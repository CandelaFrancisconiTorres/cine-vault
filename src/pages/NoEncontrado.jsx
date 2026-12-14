import { Link } from 'react-router-dom';

export default function NoEncontrado() {
  return (
    <section className="portada">
      <div className="portada-contenido">
        <h2>404 · Página no encontrada</h2>
        <p>El título o la ruta que estás buscando no existe en Cine Vault.</p>
        <Link to="/" className="btn-principal">
          Volver a la Portada
        </Link>
      </div>
    </section>
  );
}