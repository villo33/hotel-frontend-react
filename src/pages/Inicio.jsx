import { Link } from "react-router-dom";

function Inicio() {
  return (
    <main>

      <h2>🏨 Bienvenido al Sistema Hotelero</h2>

      <p>
        Administre de forma fácil las reservas, habitaciones,
        pagos y reportes del hotel.
      </p>

      <div className="dashboard">

        <div className="card">
          <h3>📅 Reservas</h3>
          <p>Registrar, editar y eliminar reservas.</p>

          <Link to="/reservas">
            <button>Ingresar</button>
          </Link>
        </div>

        <div className="card">
          <h3>🛏 Habitaciones</h3>
          <p>Administración de habitaciones.</p>

          <Link to="/habitaciones">
            <button>Ingresar</button>
          </Link>
        </div>

        <div className="card">
          <h3>💳 Pagos</h3>
          <p>Control de pagos realizados.</p>

          <Link to="/pagos">
            <button>Ingresar</button>
          </Link>
        </div>

        <div className="card">
          <h3>📊 Reportes</h3>
          <p>Visualización de estadísticas.</p>

          <Link to="/reportes">
            <button>Ingresar</button>
          </Link>
        </div>

      </div>

    </main>
  );
}

export default Inicio;