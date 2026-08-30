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

    <main className="pagina">

      <div className="encabezado-pagina">

        <p className="titulo-pequeno">
          CASA NOA · GESTIÓN HOTELERA
        </p>

        <h1>Módulo de Habitaciones</h1>

        <p className="descripcion-pagina">
          Administre las habitaciones del hotel, su estado y disponibilidad.
        </p>

      </div>


      <div className="estadisticas-habitaciones">

        <div className="estadistica-habitacion">
          <span className="icono-estadistica">⌂</span>
          <div>
            <p>Total</p>
            <strong>{habitaciones.length}</strong>
          </div>
        </div>

        <div className="estadistica-habitacion">
          <span className="icono-estadistica">✓</span>
          <div>
            <p>Disponibles</p>
            <strong>{disponibles}</strong>
          </div>
        </div>

        <div className="estadistica-habitacion">
          <span className="icono-estadistica">●</span>
          <div>
            <p>Ocupadas</p>
            <strong>{ocupadas}</strong>
          </div>
        </div>

        <div className="estadistica-habitacion">
          <span className="icono-estadistica">✦</span>
          <div>
            <p>Limpieza</p>
            <strong>{limpieza}</strong>
          </div>
        </div>

        <div className="estadistica-habitacion">
          <span className="icono-estadistica">⚙</span>
          <div>
            <p>Mantenimiento</p>
            <strong>{mantenimiento}</strong>
          </div>
        </div>

      </div>


      <HabitacionForm
        agregarHabitacion={agregarHabitacion}
        actualizarHabitacion={actualizarHabitacion}
        habitacionEditar={habitacionEditar}
      />


      <HabitacionTable
        habitaciones={habitaciones}
        eliminarHabitacion={eliminarHabitacion}
        editarHabitacion={editarHabitacion}
      />

    </main>

  );
}

export default Habitaciones;