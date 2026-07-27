import { useState, useEffect } from "react";

function ReservaForm({
  agregarReserva,
  actualizarReserva,
  reservaEditar
}) {

  const [cliente, setCliente] = useState("");
  const [habitacion, setHabitacion] = useState("");
  const [entrada, setEntrada] = useState("");
  const [salida, setSalida] = useState("");

  useEffect(() => {

    if (reservaEditar) {
      setCliente(reservaEditar.cliente);
      setHabitacion(reservaEditar.habitacion);
      setEntrada(reservaEditar.entrada);
      setSalida(reservaEditar.salida);
    }

  }, [reservaEditar]);

  function guardarReserva(e) {

    e.preventDefault();

    const reserva = {
      id: reservaEditar ? reservaEditar.id : Date.now(),
      cliente,
      habitacion,
      entrada,
      salida
    };

    if (reservaEditar) {
      actualizarReserva(reserva);
    } else {
      agregarReserva(reserva);
    }

    setCliente("");
    setHabitacion("");
    setEntrada("");
    setSalida("");
  }

  return (

    <section>

      <h2>
        {reservaEditar ? "Editar Reserva" : "Registrar Reserva"}
      </h2>

      <form onSubmit={guardarReserva}>

        <label>Cliente</label>

        <input
          type="text"
          value={cliente}
          onChange={(e)=>setCliente(e.target.value)}
          required
        />

        <label>Habitación</label>

        <input
          type="text"
          value={habitacion}
          onChange={(e)=>setHabitacion(e.target.value)}
          required
        />

        <label>Fecha Entrada</label>

        <input
          type="date"
          value={entrada}
          onChange={(e)=>setEntrada(e.target.value)}
          required
        />

        <label>Fecha Salida</label>

        <input
          type="date"
          value={salida}
          onChange={(e)=>setSalida(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">

          {reservaEditar ? "Actualizar Reserva" : "Guardar Reserva"}

        </button>

      </form>

    </section>

  );

}

export default ReservaForm;