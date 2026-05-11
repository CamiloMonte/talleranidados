export default function Male() {
    return (
        <div className="categoria-lista">
            <h3>Sección Masculina</h3>
            <table className="tabla-productos">
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Precio</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Camisa de cuadros</td>
                        <td>$25.00</td>
                    </tr>
                    <tr>
                        <td>Pantalón vaquero</td>
                        <td>$40.00</td>
                    </tr>
                    <tr>
                        <td>Zapatos de cuero</td>
                        <td>$60.00</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}