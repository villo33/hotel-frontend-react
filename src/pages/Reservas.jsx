import ReservaForm from "../components/ReservaForm";
import ReservaTable from "../components/ReservaTable";

function Reservas({
  reservas,
  habitaciones,
  agregarReserva,
  eliminarReserva,
  editarReserva,
  actualizarReserva,
  reservaEditar
}) {

  return (

    <main className="pagina">

      <div className="encabezado-pagina">

        <p className="titulo-pequeno">
          CASA NOA · GESTIÓN HOTELERA
        </p>

        <h1>Módulo de Reservas</h1>

        <p className="descripcion-pagina">
          Administre las reservas del hotel de manera sencilla y organizada.
        </p>

      </div>

      <ReservaForm
        agregarReserva={agregarReserva}
        actualizarReserva={actualizarReserva}
        reservaEditar={reservaEditar}
        habitaciones={habitaciones}
        reservas={reservas}
      />

      <ReservaTable
        reservas={reservas}
        eliminarReserva={eliminarReserva}
        editarReserva={editarReserva}
      />

    </main>
  );
}

export default Reservas;