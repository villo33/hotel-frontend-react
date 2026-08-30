function ReservaTable({
  reservas,
  eliminarReserva,
  editarReserva
}) {

  return (

    <section className="tarjeta-listado">

      <div className="titulo-listado">

        <div>

          <p className="etiqueta-seccion">
            GESTIÓN
          </p>

          <h2>Listado de Reservas</h2>

        </div>

        <div className="contador-reservas">

          {reservas.length} reserva
          {reservas.length !== 1 ? "s" : ""}

        </div>

      </div>


      {reservas.length === 0 ? (

        <div className="sin-reservas">

          <div className="icono-vacio">
            ♡
          </div>

          <h3>No hay reservas registradas</h3>

          <p>
            Las reservas que registre aparecerán aquí.
          </p>

        </div>

      ) : (

        <div className="tabla-contenedor">

          <table className="tabla-reservas">

            <thead>

              <tr>

                <th>ID</th>

                <th>Cliente</th>

                <th>Habitación</th>

                <th>Entrada</th>

                <th>Salida</th>

                <th>Noches</th>

                <th>Total</th>

                <th>Estado</th>

                <th>Acciones</th>

              </tr>

            </thead>

            <tbody>

              {reservas.map((reserva) => (

                <tr key={reserva.id}>

                  <td className="id-reserva">
                    #{String(reserva.id).slice(-5)}
                  </td>

                  <td className="cliente-reserva">
                    {reserva.cliente}
                  </td>

                  <td>

                    <span className="habitacion">
                      Hab. {reserva.habitacion}
                    </span>

                  </td>

                  <td>
                    {reserva.entrada}
                  </td>

                  <td>
                    {reserva.salida}
                  </td>

                  <td>
                    {reserva.noches || "-"}
                  </td>

                  <td>

                    {reserva.total
                      ? `$${Number(reserva.total).toLocaleString("es-CO")}`
                      : "-"
                    }

                  </td>

                  <td>

                    <span className="estado-reserva">
                      {reserva.estado || "Reservada"}
                    </span>

                  </td>

                  <td className="acciones">

                    <button
                      className="boton-editar"
                      onClick={() =>
                        editarReserva(reserva)
                      }
                    >
                      Editar
                    </button>

                    <button
                      className="boton-eliminar"
                      onClick={() =>
                        eliminarReserva(reserva.id)
                      }
                    >
                      Eliminar
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </section>

  );
}

export default ReservaTable;