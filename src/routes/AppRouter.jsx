import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from '../components/NavBar';
import Footer from '../components/Footer';
import Portada from '../pages/Portada';
import Listado from '../pages/Listado';
import Detalle from '../pages/Detalle';
import Favoritos from '../pages/Favoritos';
import NoEncontrado from '../pages/NoEncontrado';

function LayoutPrincipal() {
  return (
    <div className="app-layout">
      <Navbar />
      <main className="contenido-principal">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutPrincipal />}>
          <Route path="/" element={<Portada />} />
          <Route path="/titulos" element={<Listado />} />
          <Route path="/titulos/:id" element={<Detalle />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="*" element={<NoEncontrado />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}