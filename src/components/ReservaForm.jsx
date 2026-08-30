import { useState, useEffect } from "react";

function ReservaForm({
  agregarReserva,
  actualizarReserva,
  reservaEditar,
  habitaciones = [],
  reservas = []
}) {

  const [cliente, setCliente] = useState("");
  const [habitacion, setHabitacion] = useState("");
  const [entrada, setEntrada] = useState("");
  const [salida, setSalida] = useState("");

  // =====================================
  // CARGAR DATOS CUANDO SE EDITA
  // =====================================

  useEffect(() => {

    if (reservaEditar) {

      setCliente(reservaEditar.cliente || "");
      setHabitacion(String(reservaEditar.habitacion || ""));
      setEntrada(reservaEditar.entrada || "");
      setSalida(reservaEditar.salida || "");

    } else {

      setCliente("");
      setHabitacion("");
      setEntrada("");
      setSalida("");

    }

  }, [reservaEditar]);

  // =====================================
  // CALCULAR NOCHES
  // =====================================

  function calcularNoches() {

    if (!entrada || !salida) {
      return 0;
    }

    const fechaEntrada = new Date(`${entrada}T00:00:00`);
    const fechaSalida = new Date(`${salida}T00:00:00`);

    const diferencia =
      fechaSalida.getTime() - fechaEntrada.getTime();

    const noches =
      Math.ceil(diferencia / (1000 * 60 * 60 * 24));

    return noches > 0 ? noches : 0;
  }

  const noches = calcularNoches();

  // =====================================
  // HABITACIÓN SELECCIONADA
  // =====================================

  const habitacionSeleccionada = habitaciones.find(
    h => String(h.numero) === String(habitacion)
  );

  // =====================================
  // CALCULAR TOTAL
  // =====================================

  const precioNoche = habitacionSeleccionada
    ? Number(habitacionSeleccionada.precio)
    : 0;

  const total = noches * precioNoche;

  // =====================================
  // COMPROBAR DISPONIBILIDAD
  // =====================================

  function habitacionDisponible(habitacionActual) {

    // No mostrar habitaciones que estén
    // en mantenimiento, limpieza u ocupadas
    if (habitacionActual.estado !== "Disponible") {
      return false;
    }

    // Si no hay fechas todavía,
    // solamente revisamos el estado
    if (!entrada || !salida) {
      return true;
    }

    const fechaEntradaNueva = new Date(`${entrada}T00:00:00`);
    const fechaSalidaNueva = new Date(`${salida}T00:00:00`);

    // Revisar todas las reservas existentes
    const tieneCruce = reservas.some(reserva => {

      // En edición no debemos compararnos
      // contra la misma reserva
      if (
        reservaEditar &&
        reserva.id === reservaEditar.id
      ) {
        return false;
      }

      // Comprobar que sea la misma habitación
      if (
        String(reserva.habitacion) !==
        String(habitacionActual.numero)
      ) {
        return false;
      }

      const fechaEntradaReserva =
        new Date(`${reserva.entrada}T00:00:00`);

      const fechaSalidaReserva =
        new Date(`${reserva.salida}T00:00:00`);

      // Hay cruce cuando las fechas se superponen
      return (
        fechaEntradaNueva < fechaSalidaReserva &&
        fechaSalidaNueva > fechaEntradaReserva
      );

    });

    return !tieneCruce;
  }

  // =====================================
  // GUARDAR RESERVA
  // =====================================

  function guardarReserva(e) {

    e.preventDefault();

    // Validar fechas
    if (entrada >= salida) {

      alert(
        "La fecha de salida debe ser posterior a la fecha de entrada."
      );

      return;
    }

    // Validar que exista habitación
    if (!habitacionSeleccionada) {

      alert(
        "Seleccione una habitación."
      );

      return;
    }

    // Validar disponibilidad
    if (!habitacionDisponible(habitacionSeleccionada)) {

      alert(
        "La habitación seleccionada no está disponible para esas fechas."
      );

      return;
    }

    const reserva = {

      id: reservaEditar
        ? reservaEditar.id
        : Date.now(),

      cliente,

      habitacion:
        habitacionSeleccionada.numero,

      entrada,

      salida,

      noches,

      precioNoche,

      total,

      estado: reservaEditar?.estado || "Reservada"

    };

    if (reservaEditar) {

      actualizarReserva(reserva);

    } else {

      agregarReserva(reserva);

    }

    // Limpiar formulario
    setCliente("");
    setHabitacion("");
    setEntrada("");
    setSalida("");

  }

  return (

    <section className="tarjeta-formulario">

      <div className="titulo-formulario">

        <div className="icono-formulario">
          {reservaEditar ? "✎" : "⌂"}
        </div>

        <div>

          <p className="etiqueta-seccion">
            RESERVAS
          </p>

          <h2>
            {reservaEditar
              ? "Editar Reserva"
              : "Registrar Reserva"}
          </h2>

        </div>

      </div>

      <form
        className="formulario-reserva"
        onSubmit={guardarReserva}
      >

        {/* CLIENTE */}

        <div className="campo">

          <label>Cliente</label>

          <input
            type="text"
            placeholder="Nombre del cliente"
            value={cliente}
            onChange={(e) =>
              setCliente(e.target.value)
            }
            required
          />

        </div>


        {/* FECHA DE ENTRADA */}

        <div className="campo">

          <label>Fecha de entrada</label>

          <input
            type="date"
            value={entrada}
            onChange={(e) =>
              setEntrada(e.target.value)
            }
            required
          />

        </div>


        {/* FECHA DE SALIDA */}

        <div className="campo">

          <label>Fecha de salida</label>

          <input
            type="date"
            value={salida}
            min={entrada || undefined}
            onChange={(e) =>
              setSalida(e.target.value)
            }
            required
          />

        </div>


        {/* HABITACIÓN */}

        <div className="campo">

          <label>Habitación</label>

          <select
            value={habitacion}
            onChange={(e) =>
              setHabitacion(e.target.value)
            }
            required
          >

            <option value="">
              Seleccione habitación
            </option>

            {habitaciones.map((h) => {

              const disponible =
                habitacionDisponible(h);

              return (

                <option
                  key={h.id}
                  value={h.numero}
                  disabled={!disponible}
                >

                  Hab. {h.numero}
                  {" · "}
                  {h.tipo}
                  {" · "}
                  {disponible
                    ? "Disponible"
                    : h.estado !== "Disponible"
                      ? h.estado
                      : "No disponible en estas fechas"}

                </option>

              );

            })}

          </select>

        </div>


        {/* INFORMACIÓN DE RESERVA */}

        {habitacionSeleccionada && noches > 0 && (

          <div className="resumen-reserva">

            <div>
              <span>Precio por noche</span>

              <strong>
                $
                {precioNoche.toLocaleString("es-CO")}
              </strong>
            </div>

            <div>
              <span>Noches</span>

              <strong>
                {noches}
              </strong>
            </div>

            <div>
              <span>Total</span>

              <strong>
                $
                {total.toLocaleString("es-CO")}
              </strong>
            </div>

          </div>

        )}


        {/* MENSAJE SI NO HAY HABITACIONES */}

        {habitaciones.length === 0 && (

          <div className="mensaje-reserva">

            <strong>
              No hay habitaciones registradas.
            </strong>

            <p>
              Registre primero las habitaciones
              desde el módulo Habitaciones.
            </p>

          </div>

        )}


        {/* BOTÓN */}

        <div className="contenedor-boton">

          <button
            className="boton-principal"
            type="submit"
            disabled={habitaciones.length === 0}
          >

            {reservaEditar
              ? "Actualizar Reserva"
              : "Guardar Reserva"}

          </button>

        </div>

      </form>

    </section>

  );
}

export default ReservaForm;