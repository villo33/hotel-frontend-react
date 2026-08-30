import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function Login() {
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [error, setError] = useState("");

  async function iniciarSesion(e) {
    e.preventDefault();

    setError("");

    if (!usuario || !contrasena) {
      setError("Por favor complete todos los campos.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: usuario,
      password: contrasena,
    });

    if (error) {
      setError("Correo o contraseña incorrectos.");
      return;
    }

    navigate("/");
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
            <p>ADMINISTRACIÓN DEL HOTEL</p>

            <h2>Iniciar sesión</h2>

            <span>
              Ingrese sus datos para acceder al sistema.
            </span>
          </div>

          <form onSubmit={iniciarSesion}>

            <div className="login-campo">

              <label>Correo electrónico</label>

              <input
                type="email"
                placeholder="Ingrese su correo"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                autoComplete="email"
              />

            </div>

            <div className="login-campo">

              <label>Contraseña</label>

              <div className="login-password">

                <input
                  type={mostrarContrasena ? "text" : "password"}
                  placeholder="Ingrese su contraseña"
                  value={contrasena}
                  onChange={(e) => setContrasena(e.target.value)}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  onClick={() =>
                    setMostrarContrasena(!mostrarContrasena)
                  }
                >
                  {mostrarContrasena ? "Ocultar" : "Ver"}
                </button>

              </div>

            </div>

            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-boton"
            >
              INGRESAR AL SISTEMA
            </button>

            <div className="login-recuperar">

              <Link to="/recuperar">
                ¿Olvidó su contraseña?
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

export default Login;