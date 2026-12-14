import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <h1>{import.meta.env.VITE_TITULO || 'Cine Vault'}</h1>
      </div>
      <nav className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'activo' : '')}>
          Portada
        </NavLink>
        <NavLink to="/titulos" className={({ isActive }) => (isActive ? 'activo' : '')}>
          Catálogo
        </NavLink>
        <NavLink to="/favoritos" className={({ isActive }) => (isActive ? 'activo' : '')}>
          Favoritos
        </NavLink>
      </nav>
    </header>
  );
}