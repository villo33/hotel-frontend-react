import { useState, useEffect } from "react";

function HabitacionForm({

  agregarHabitacion,
  actualizarHabitacion,
  habitacionEditar

}) {

  const [numero, setNumero] = useState("");
  const [tipo, setTipo] = useState("");
  const [precio, setPrecio] = useState("");
  const [estado, setEstado] = useState("");

  useEffect(() => {

    if (habitacionEditar) {

      setNumero(habitacionEditar.numero);
      setTipo(habitacionEditar.tipo);
      setPrecio(habitacionEditar.precio);
      setEstado(habitacionEditar.estado);

    }

  }, [habitacionEditar]);

  function manejarSubmit(e) {

    e.preventDefault();

    const nuevaHabitacion = {

      id: habitacionEditar
        ? habitacionEditar.id
        : Date.now(),

      numero,
      tipo,
      precio,
      estado

    };

    if (habitacionEditar) {

      actualizarHabitacion(nuevaHabitacion);

    } else {

      agregarHabitacion(nuevaHabitacion);

    }

    setNumero("");
    setTipo("");
    setPrecio("");
    setEstado("");

  }

  return (

    <section className="tarjeta-formulario">

      <div className="titulo-formulario">

        <div className="icono-formulario">
          {habitacionEditar ? "✎" : "⌂"}
        </div>

        <div>

          <p className="etiqueta-seccion">
            HABITACIONES
          </p>

          <h2>
            {habitacionEditar
              ? "Editar Habitación"
              : "Registrar Habitación"}
          </h2>

        </div>

      </div>


      <form
        className="formulario-reserva"
        onSubmit={manejarSubmit}
      >

        <div className="campo">

          <label>Número de habitación</label>

          <input
            type="text"
            placeholder="Ej. 101"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            required
          />

        </div>


        <div className="campo">

          <label>Tipo de habitación</label>

          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            required
          >

            <option value="">
              Seleccione tipo
            </option>

            <option>Sencilla</option>
            <option>Doble</option>
            <option>Suite</option>
            <option>Familiar</option>
            <option>King Room</option>
            <option>Deluxe Queen</option>
            <option>Superior King</option>
            <option>Deluxe DBL with Balcony</option>
            <option>Family Suite</option>

          </select>

        </div>


        <div className="campo">

          <label>Precio por noche</label>

          <input
            type="number"
            placeholder="Ej. 250000"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
          />

        </div>


        <div className="campo">

          <label>Estado</label>

          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            required
          >

            <option value="">
              Seleccione estado
            </option>

            <option>Disponible</option>
            <option>Ocupada</option>
            <option>Limpieza</option>
            <option>Mantenimiento</option>

          </select>

        </div>


        <div className="contenedor-boton">

          <button
            className="boton-principal"
            type="submit"
          >

            {habitacionEditar
              ? "Actualizar Habitación"
              : "Guardar Habitación"}

          </button>

        </div>

      </form>

    </section>

  );
}

export default HabitacionForm;