function ReservaTable({

  reservas,

  eliminarReserva,

  editarReserva

}) {

  return (

    <section>

      <h2>Listado de Reservas</h2>

      {reservas.length === 0 ? (

        <p>No existen reservas registradas.</p>

      ) : (

        <table>

          <thead>

            <tr>

              <th>ID</th>

              <th>Cliente</th>

              <th>Habitación</th>

              <th>Entrada</th>

              <th>Salida</th>

              <th>Acciones</th>

            </tr>

          </thead>

          <tbody>

            {reservas.map((reserva) => (

              <tr key={reserva.id}>

                <td>{reserva.id}</td>

                <td>{reserva.cliente}</td>

                <td>{reserva.habitacion}</td>

                <td>{reserva.entrada}</td>

                <td>{reserva.salida}</td>

                <td>

                  <button
                    onClick={() => editarReserva(reserva)}
                  >
                    Editar
                  </button>

                  {" "}

                  <button
                    onClick={() => eliminarReserva(reserva.id)}
                  >
                    Eliminar
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </section>

  );

}

export default ReservaTable;