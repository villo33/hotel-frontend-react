import { useState, useEffect } from "react";

function PagoForm({

    agregarPago,
    actualizarPago,
    pagoEditar

}) {

    const [cliente, setCliente] = useState("");
    const [habitacion, setHabitacion] = useState("");
    const [metodo, setMetodo] = useState("");
    const [valor, setValor] = useState("");
    const [estado, setEstado] = useState("");

    useEffect(() => {

        if (pagoEditar) {

            setCliente(pagoEditar.cliente);
            setHabitacion(pagoEditar.habitacion);
            setMetodo(pagoEditar.metodo);
            setValor(pagoEditar.valor);
            setEstado(pagoEditar.estado);

        }

    }, [pagoEditar]);

    function guardar(e) {

        e.preventDefault();

        const nuevoPago = {

            id: pagoEditar ? pagoEditar.id : Date.now(),

            cliente,
            habitacion,
            metodo,
            valor,
            estado

        };

        if (pagoEditar) {

            actualizarPago(nuevoPago);

        } else {

            agregarPago(nuevoPago);

        }

        setCliente("");
        setHabitacion("");
        setMetodo("");
        setValor("");
        setEstado("");

    }

    return (

        <form onSubmit={guardar}>

            <h3>Registro de Pagos</h3>

            <input
                type="text"
                placeholder="Cliente"
                value={cliente}
                onChange={(e)=>setCliente(e.target.value)}
            />

            <br /><br />

            <input
                type="text"
                placeholder="Habitación"
                value={habitacion}
                onChange={(e)=>setHabitacion(e.target.value)}
            />

            <br /><br />

            <select
                value={metodo}
                onChange={(e)=>setMetodo(e.target.value)}
            >

                <option value="">Método de pago</option>

                <option>Efectivo</option>

                <option>Tarjeta Débito</option>

                <option>Tarjeta Crédito</option>

                <option>Transferencia Bancaria</option>

                <option>Nequi</option>

                <option>Daviplata</option>

            </select>

            <br /><br />

            <input
                type="number"
                placeholder="Valor"
                value={valor}
                onChange={(e)=>setValor(e.target.value)}
            />

            <br /><br />

            <select
                value={estado}
                onChange={(e)=>setEstado(e.target.value)}
            >

                <option value="">Estado</option>

                <option>Pagado</option>

                <option>Pendiente</option>

                <option>Parcial</option>

            </select>

            <br /><br />

            <button type="submit">

                {pagoEditar ? "Actualizar Pago" : "Registrar Pago"}

            </button>

        </form>

    );

}

export default PagoForm;