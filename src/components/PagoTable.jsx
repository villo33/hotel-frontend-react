function PagoTable({

    pagos,
    eliminarPago,
    editarPago

}) {

    if (pagos.length === 0) {

        return (

            <div>

                <h3>Listado de Pagos</h3>

                <p>No hay pagos registrados.</p>

            </div>

        );

    }

    return (

        <div>

            <h3>Listado de Pagos</h3>

            <table border="1" width="100%">

                <thead>

                    <tr>

                        <th>Cliente</th>

                        <th>Habitación</th>

                        <th>Método</th>

                        <th>Valor</th>

                        <th>Estado</th>

                        <th>Acciones</th>

                    </tr>

                </thead>

                <tbody>

                    {pagos.map((pago) => (

                        <tr key={pago.id}>

                            <td>{pago.cliente}</td>

                            <td>{pago.habitacion}</td>

                            <td>{pago.metodo}</td>

                            <td>${pago.valor}</td>

                            <td>{pago.estado}</td>

                            <td>

                                <button
                                    onClick={() => editarPago(pago)}
                                >
                                    ✏️ Editar
                                </button>

                                {" "}

                                <button
                                    onClick={() => eliminarPago(pago.id)}
                                >
                                    🗑 Eliminar
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default PagoTable;