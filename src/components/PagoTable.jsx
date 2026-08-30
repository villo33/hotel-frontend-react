function PagoTable({
    pagos,
    eliminarPago,
    editarPago
}) {

    if (pagos.length === 0) {

        return (

            <div className="tabla-vacia">

                <div className="icono-vacio">
                    💳
                </div>

                <h3>Listado de Pagos</h3>

                <p>
                    No hay pagos registrados actualmente.
                </p>

            </div>

        );

    }


    return (

        <div className="tabla-pagos">

            <h3>Listado de Pagos</h3>

            <div className="tabla-scroll">

                <table>

                    <thead>

                        <tr>

                            <th>Reserva</th>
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

                                <td>
                                    #
                                    {String(
                                        pago.reservaId || pago.id
                                    ).slice(-5)}
                                </td>


                                <td>
                                    {pago.cliente}
                                </td>


                                <td>
                                    Hab. {pago.habitacion}
                                </td>


                                <td>
                                    {pago.metodo}
                                </td>


                                <td className="valor-pago">

                                    $
                                    {Number(
                                        pago.valor
                                    ).toLocaleString("es-CO")}

                                </td>


                                <td>

                                    <span
                                        className={`estado-pago ${pago.estado
                                            .toLowerCase()
                                            .replace("í", "i")}`}
                                    >

                                        {pago.estado}

                                    </span>

                                </td>


                                <td>

                                    <button
                                        className="btn-editar"
                                        onClick={() =>
                                            editarPago(pago)
                                        }
                                    >

                                        ✏️ Editar

                                    </button>


                                    <button
                                        className="btn-eliminar"
                                        onClick={() =>
                                            eliminarPago(pago.id)
                                        }
                                    >

                                        🗑 Eliminar

                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default PagoTable;