import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="layout-container">
      <Header />
      <Navbar />
      {/* Este Outlet renderizará las páginas principales (Home, Productos, Contacto) */}
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}