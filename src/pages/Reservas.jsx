import ReservaForm from "../components/ReservaForm";
import ReservaTable from "../components/ReservaTable";

function Reservas({
  reservas,
  agregarReserva,
  eliminarReserva,
  editarReserva,
  actualizarReserva,
  reservaEditar
}) {

  return (
    <main>

      <h2>Módulo de Reservas</h2>

      <p>Administración de las reservas del hotel.</p>

      <ReservaForm
        agregarReserva={agregarReserva}
        actualizarReserva={actualizarReserva}
        reservaEditar={reservaEditar}
      />

      <br />

      <ReservaTable
        reservas={reservas}
        eliminarReserva={eliminarReserva}
        editarReserva={editarReserva}
      />

    </main>
  );
}

export default Reservas;