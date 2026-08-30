import { Link } from "react-router-dom";

function Inicio() {
  return (
    <main className="inicio">

      <section className="inicio-hero">

        <div className="inicio-contenido">

          <p className="inicio-pequeno">
            SISTEMA DE GESTIÓN HOTELERA
          </p>

          <h1>
            Casa Noa
            <span>Colonial Rooms</span>
          </h1>

          <p className="inicio-descripcion">
            Administre de forma sencilla las reservas, habitaciones,
            pagos y reportes del hotel desde un solo lugar.
          </p>

        </div>

      </section>


      <section className="modulos">

        <p className="titulo-seccion">
          ADMINISTRACIÓN DEL HOTEL
        </p>

        <h2>
          ¿Qué desea administrar?
        </h2>

        <p className="texto-seccion">
          Seleccione una de las opciones disponibles para comenzar
          a gestionar la información del hotel.
        </p>


        <div className="modulos-grid">

          <article className="modulo-card">

            <div className="modulo-icono">
              📅
            </div>

            <h3>Reservas</h3>

            <p>
              Registrar, editar y eliminar las reservas
              del hotel.
            </p>

            <Link to="/reservas" className="modulo-boton">
              INGRESAR
            </Link>

          </article>


          <article className="modulo-card">

            <div className="modulo-icono">
              🛏
            </div>

            <h3>Habitaciones</h3>

            <p>
              Administrar la información y disponibilidad
              de las habitaciones.
            </p>

            <Link to="/habitaciones" className="modulo-boton">
              INGRESAR
            </Link>

          </article>


          <article className="modulo-card">

            <div className="modulo-icono">
              💳
            </div>

            <h3>Pagos</h3>

            <p>
              Llevar el control de los pagos realizados
              en el hotel.
            </p>

            <Link to="/pagos" className="modulo-boton">
              INGRESAR
            </Link>

          </article>


          <article className="modulo-card">

            <div className="modulo-icono">
              📊
            </div>

            <h3>Reportes</h3>

            <p>
              Consultar estadísticas y un resumen general
              de la información.
            </p>

            <Link to="/reportes" className="modulo-boton">
              INGRESAR
            </Link>

          </article>

        </div>

      </section>


      <section className="inicio-final">

        <p className="titulo-seccion">
          CASA NOA
        </p>

        <h2>
          Gestión sencilla para su hotel
        </h2>

        <p>
          Una herramienta diseñada para facilitar
          la administración de las operaciones hoteleras.
        </p>

      </section>

    </main>
  );
}

export default Inicio;