import { useState } from "react";
import { Link } from "react-router-dom";

function Recuperar() {

  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  function recuperarContrasena(e) {

    e.preventDefault();

    setMensaje("");
    setError("");

    if (!correo) {
      setError("Ingrese su correo electrónico.");
      return;
    }

    setMensaje(
      "Solicitud recibida. La recuperación de contraseña se conectará con Supabase."
    );
  }

  return (

    <main className="login-pagina">

      <div className="login-contenedor">

        <div className="login-logo">

          <h1>CASA NOA</h1>

          <span>COLONIAL ROOMS</span>

        </div>


        <div className="login-card">

          <div className="login-encabezado">

            <p>RECUPERACIÓN DE ACCESO</p>

            <h2>Recuperar contraseña</h2>

            <span>
              Ingrese el correo asociado a su cuenta.
            </span>

          </div>


          <form onSubmit={recuperarContrasena}>

            <div className="login-campo">

              <label>Correo electrónico</label>

              <input
                type="email"
                placeholder="Ingrese su correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
              />

            </div>


            {error && (

              <div className="login-error">
                {error}
              </div>

            )}


            {mensaje && (

              <div className="login-exito">
                {mensaje}
              </div>

            )}


            <button
              type="submit"
              className="login-boton"
            >
              RECUPERAR CONTRASEÑA
            </button>


            <div className="login-recuperar">

              <Link to="/login">
                Volver al inicio de sesión
              </Link>

            </div>

          </form>

        </div>


        <p className="login-pie">
          Sistema de Gestión Hotelera
        </p>

      </div>

    </main>

  );
}

export default Recuperar;