import { Link } from "react-router-dom";

function Navbar() {

  return (

    <header>

      <h1>🏨 Sistema Hotelero</h1>

      <p>Gestión Integral del Hotel</p>

      <nav>

        <Link to="/">Inicio</Link>{" | "}

        <Link to="/reservas">Reservas</Link>{" | "}

        <Link to="/habitaciones">Habitaciones</Link>{" | "}

        <Link to="/pagos">Pagos</Link>{" | "}

        <Link to="/reportes">Reportes</Link>

      </nav>

    </header>

  );

}

export default Navbar;