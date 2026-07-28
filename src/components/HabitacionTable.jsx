function HabitacionTable({

    habitaciones,
    eliminarHabitacion,
    editarHabitacion

}) {

    if (habitaciones.length === 0) {

        return (

            <div>

                <h3>Listado de Habitaciones</h3>

                <p>No hay habitaciones registradas.</p>

            </div>

        );

    }

    return (

        <div>

            <h3>Listado de Habitaciones</h3>

            <table border="1" width="100%">

                <thead>

                    <tr>

                        <th>Número</th>
                        <th>Tipo</th>
                        <th>Precio</th>
                        <th>Estado</th>
                        <th>Acciones</th>

                    </tr>

                </thead>

                <tbody>

                    {habitaciones.map((habitacion) => (

                        <tr key={habitacion.id}>

                            <td>{habitacion.numero}</td>

                            <td>{habitacion.tipo}</td>

                            <td>${habitacion.precio}</td>

                            <td>{habitacion.estado}</td>

                            <td>

                                <button
                                    onClick={() => editarHabitacion(habitacion)}
                                >
                                    ✏️ Editar
                                </button>

                                {" "}

                                <button
                                    onClick={() => eliminarHabitacion(habitacion.id)}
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

export default HabitacionTable;