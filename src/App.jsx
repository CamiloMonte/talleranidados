import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './page/Home';
import Products from './page/Products';
import Male from './page/Male';
import Female from './page/Female';
import Contacts from './page/Contacts';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Ruta Padre: Layout contiene el Navbar, Header y Footer */}
                <Route path="/" element={<Layout />}>

                    {/* Rutas Principales */}
                    <Route index element={<Home />} />
                    <Route path="contacts" element={<Contacts />} />

                    {/* Ruta con Anidamiento */}
                    <Route path="products" element={<Products />}>

                        {  /* Rutas Hijas */}
                        <Route path="male" element={<Male />} />
                        <Route path="female" element={<Female />} />
                    </Route>

                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;