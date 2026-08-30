import { Link } from "react-router-dom";

function Navbar({ cerrarSesion }) {

  return (

    <header className="navbar">

      <div className="logo">

        CASA NOA

        <span>
          COLONIAL ROOMS
        </span>

      </div>


      <nav className="menu">

        <Link to="/">
          Inicio
        </Link>

        <Link to="/calendario">
          Calendario
        </Link>

        <Link to="/reservas">
          Reservas
        </Link>

        <Link to="/habitaciones">
          Habitaciones
        </Link>

        <Link to="/pagos">
          Pagos
        </Link>

        <Link to="/reportes">
          Reportes
        </Link>


        <button
          className="boton-cerrar-sesion"
          onClick={cerrarSesion}
        >
          Cerrar sesión
        </button>

      </nav>

    </header>

  );
}

export default Navbar;