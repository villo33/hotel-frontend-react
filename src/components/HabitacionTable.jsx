function HabitacionTable({

  habitaciones,
  eliminarHabitacion,
  editarHabitacion

}) {

  return (

    <section className="tarjeta-listado">

      <div className="titulo-listado">

        <div>

          <p className="etiqueta-seccion">
            GESTIÓN
          </p>

          <h2>Listado de Habitaciones</h2>

        </div>

        <div className="contador-reservas">

          {habitaciones.length} habitación
          {habitaciones.length !== 1 ? "es" : ""}

        </div>

      </div>


      {habitaciones.length === 0 ? (

        <div className="sin-reservas">

          <div className="icono-vacio">
            ⌂
          </div>

          <h3>No hay habitaciones registradas</h3>

          <p>
            Las habitaciones que registre aparecerán aquí.
          </p>

        </div>

      ) : (

        <div className="tabla-contenedor">

          <table className="tabla-reservas">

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

                  <td className="numero-habitacion">
                    {habitacion.numero}
                  </td>

                  <td className="cliente-reserva">
                    {habitacion.tipo}
                  </td>

                  <td>
                    ${Number(habitacion.precio).toLocaleString("es-CO")}
                  </td>

                  <td>

                    <span
                      className={`estado-habitacion estado-${habitacion.estado
                        .toLowerCase()
                        .replace("ó", "o")}`}
                    >
                      {habitacion.estado}
                    </span>

                  </td>

                  <td className="acciones">

                    <button
                      className="boton-editar"
                      onClick={() => editarHabitacion(habitacion)}
                    >
                      Editar
                    </button>

                    <button
                      className="boton-eliminar"
                      onClick={() => eliminarHabitacion(habitacion.id)}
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

export default HabitacionTable;