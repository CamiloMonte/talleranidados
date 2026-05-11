import { Link, Outlet } from 'react-router-dom';
export default function Products() {
    return (
        <div className="productos-container">
            <h2>Catálogo de Productos</h2>

            {/* Navegación secundaria para rutas anidadas */}
            <nav className="sub-navbar">
                <ul>
                    <li><Link to="male">Sección Hombre</Link></li>
                    <li><Link to="female">Sección Mujer</Link></li>
                </ul>
            </nav>

            <div className="productos-content">
                { }
                <Outlet />
            </div>
        </div>
    );
}