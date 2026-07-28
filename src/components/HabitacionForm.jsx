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

        <form onSubmit={manejarSubmit}>

            <h3>Registro de Habitaciones</h3>

            <input
                type="text"
                placeholder="Número"
                value={numero}
                onChange={(e) => setNumero(e.target.value)}
            />

            <br /><br />

            <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
            >

                <option value="">Seleccione tipo</option>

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

            <br /><br />

            <input
                type="number"
                placeholder="Precio"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
            />

            <br /><br />

            <select
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
            >

                <option value="">Estado</option>

                <option>Disponible</option>

                <option>Ocupada</option>

                <option>Limpieza</option>

                <option>Mantenimiento</option>

            </select>

            <br /><br />

            <button type="submit">

                {habitacionEditar ? "Actualizar Habitación" : "Guardar Habitación"}

            </button>

        </form>

    );

}

export default HabitacionForm;