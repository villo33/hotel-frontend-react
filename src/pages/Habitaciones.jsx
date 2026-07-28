import HabitacionForm from "../components/HabitacionForm";
import HabitacionTable from "../components/HabitacionTable";

function Habitaciones({
  habitaciones,
  agregarHabitacion,
  eliminarHabitacion,
  editarHabitacion,
  actualizarHabitacion,
  habitacionEditar
}) {

  const disponibles = habitaciones.filter(h => h.estado === "Disponible").length;
  const ocupadas = habitaciones.filter(h => h.estado === "Ocupada").length;
  const limpieza = habitaciones.filter(h => h.estado === "Limpieza").length;
  const mantenimiento = habitaciones.filter(h => h.estado === "Mantenimiento").length;

  return (

    <main className="contenedor">

      <h1>Sistema de Gestión Hotelera</h1>

      <h2>🛏 Módulo de Habitaciones</h2>

      <p>
        Administre las habitaciones del hotel, su estado y disponibilidad.
      </p>

      <div className="estadisticas">

        <div className="card">
          <h3>Total</h3>
          <h2>{habitaciones.length}</h2>
        </div>

        <div className="card">
          <h3>Disponibles</h3>
          <h2>{disponibles}</h2>
        </div>

        <div className="card">
          <h3>Ocupadas</h3>
          <h2>{ocupadas}</h2>
        </div>

        <div className="card">
          <h3>Limpieza</h3>
          <h2>{limpieza}</h2>
        </div>

        <div className="card">
          <h3>Mantenimiento</h3>
          <h2>{mantenimiento}</h2>
        </div>

      </div>

      <HabitacionForm
        agregarHabitacion={agregarHabitacion}
        actualizarHabitacion={actualizarHabitacion}
        habitacionEditar={habitacionEditar}
      />

      <br />

      <HabitacionTable
        habitaciones={habitaciones}
        eliminarHabitacion={eliminarHabitacion}
        editarHabitacion={editarHabitacion}
      />

    </main>

  );

}

export default Habitaciones;