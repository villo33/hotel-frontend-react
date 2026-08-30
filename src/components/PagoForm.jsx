import { useState, useEffect } from "react";

function PagoForm({
    agregarPago,
    actualizarPago,
    pagoEditar,
    reservas = [],
    pagos = []
}) {

    const [reservaId, setReservaId] = useState("");
    const [metodo, setMetodo] = useState("");
    const [valor, setValor] = useState("");

    // =====================================
    // CARGAR PAGO PARA EDITAR
    // =====================================

    useEffect(() => {

        if (pagoEditar) {

            setReservaId(
                String(pagoEditar.reservaId || "")
            );

            setMetodo(
                pagoEditar.metodo || ""
            );

            setValor(
                pagoEditar.valor || ""
            );

        } else {

            setReservaId("");
            setMetodo("");
            setValor("");

        }

    }, [pagoEditar]);


    // =====================================
    // RESERVA SELECCIONADA
    // =====================================

    const reservaSeleccionada = reservas.find(
        r => String(r.id) === String(reservaId)
    );


    // =====================================
    // CALCULAR PAGOS DE LA RESERVA
    // =====================================

    const pagosDeReserva = pagos.filter(
        p =>
            String(p.reservaId) ===
            String(reservaId) &&
            (!pagoEditar || p.id !== pagoEditar.id)
    );


    const totalPagado = pagosDeReserva.reduce(
        (total, pago) =>
            total + Number(pago.valor || 0),
        0
    );


    const totalReserva = reservaSeleccionada
        ? Number(reservaSeleccionada.total || 0)
        : 0;


    const saldoAntesDelPago =
        totalReserva - totalPagado;


    const valorActual =
        Number(valor || 0);


    const saldoDespuesDelPago =
        saldoAntesDelPago - valorActual;


    // =====================================
    // ESTADO AUTOMÁTICO
    // =====================================

    let estado = "Pendiente";

    if (valorActual > 0) {

        if (saldoDespuesDelPago <= 0) {
            estado = "Pagado";
        } else {
            estado = "Parcial";
        }

    } else if (totalPagado > 0) {

        if (totalPagado >= totalReserva) {
            estado = "Pagado";
        } else {
            estado = "Parcial";
        }

    }


    // =====================================
    // GUARDAR
    // =====================================

    function guardar(e) {

        e.preventDefault();


        if (!reservaSeleccionada) {

            alert(
                "Seleccione una reserva."
            );

            return;
        }


        if (!metodo) {

            alert(
                "Seleccione el método de pago."
            );

            return;
        }


        if (valorActual <= 0) {

            alert(
                "Ingrese un valor de pago válido."
            );

            return;
        }


        if (valorActual > saldoAntesDelPago) {

            alert(
                `El pago no puede superar el saldo pendiente de $${saldoAntesDelPago.toLocaleString("es-CO")}.`
            );

            return;
        }


        const nuevoPago = {

            id: pagoEditar
                ? pagoEditar.id
                : Date.now(),

            reservaId:
                reservaSeleccionada.id,

            cliente:
                reservaSeleccionada.cliente,

            habitacion:
                reservaSeleccionada.habitacion,

            metodo,

            valor:
                valorActual,

            estado

        };


        if (pagoEditar) {

            actualizarPago(nuevoPago);

        } else {

            agregarPago(nuevoPago);

        }


        setReservaId("");
        setMetodo("");
        setValor("");

    }


    return (

        <form
            className="pago-form"
            onSubmit={guardar}
        >

            <h3>

                {pagoEditar
                    ? "Editar información del pago"
                    : "Registrar nuevo pago"}

            </h3>


            <div className="form-grid">


                {/* RESERVA */}

                <div className="campo">

                    <label>
                        Reserva
                    </label>

                    <select
                        value={reservaId}
                        onChange={(e) =>
                            setReservaId(e.target.value)
                        }
                        required
                    >

                        <option value="">
                            Seleccione una reserva
                        </option>

                        {reservas.map((reserva) => {

                            return (

                                <option
                                    key={reserva.id}
                                    value={reserva.id}
                                >

                                    #{String(reserva.id).slice(-5)}
                                    {" · "}
                                    {reserva.cliente}
                                    {" · Hab. "}
                                    {reserva.habitacion}

                                </option>

                            );

                        })}

                    </select>

                </div>


                {/* CLIENTE */}

                <div className="campo">

                    <label>
                        Cliente
                    </label>

                    <input
                        type="text"
                        value={
                            reservaSeleccionada
                                ? reservaSeleccionada.cliente
                                : ""
                        }
                        readOnly
                        placeholder="Se obtiene de la reserva"
                    />

                </div>


                {/* HABITACIÓN */}

                <div className="campo">

                    <label>
                        Habitación
                    </label>

                    <input
                        type="text"
                        value={
                            reservaSeleccionada
                                ? `Hab. ${reservaSeleccionada.habitacion}`
                                : ""
                        }
                        readOnly
                        placeholder="Se obtiene de la reserva"
                    />

                </div>


                {/* TOTAL RESERVA */}

                <div className="campo">

                    <label>
                        Total de la reserva
                    </label>

                    <input
                        type="text"
                        value={
                            reservaSeleccionada
                                ? `$${totalReserva.toLocaleString("es-CO")}`
                                : ""
                        }
                        readOnly
                        placeholder="$0"
                    />

                </div>


                {/* TOTAL PAGADO */}

                <div className="campo">

                    <label>
                        Total pagado
                    </label>

                    <input
                        type="text"
                        value={
                            reservaSeleccionada
                                ? `$${totalPagado.toLocaleString("es-CO")}`
                                : ""
                        }
                        readOnly
                        placeholder="$0"
                    />

                </div>


                {/* SALDO */}

                <div className="campo">

                    <label>
                        Saldo pendiente
                    </label>

                    <input
                        type="text"
                        value={
                            reservaSeleccionada
                                ? `$${Math.max(
                                    saldoAntesDelPago,
                                    0
                                ).toLocaleString("es-CO")}`
                                : ""
                        }
                        readOnly
                        placeholder="$0"
                    />

                </div>


                {/* MÉTODO */}

                <div className="campo">

                    <label>
                        Método de pago
                    </label>

                    <select
                        value={metodo}
                        onChange={(e) =>
                            setMetodo(e.target.value)
                        }
                        required
                    >

                        <option value="">
                            Seleccione método
                        </option>

                        <option>
                            Efectivo
                        </option>

                        <option>
                            Tarjeta Débito
                        </option>

                        <option>
                            Tarjeta Crédito
                        </option>

                        <option>
                            Transferencia Bancaria
                        </option>

                        <option>
                            Nequi
                        </option>

                        <option>
                            Daviplata
                        </option>

                    </select>

                </div>


                {/* VALOR */}

                <div className="campo">

                    <label>
                        Valor del pago
                    </label>

                    <input
                        type="number"
                        min="1"
                        max={
                            saldoAntesDelPago > 0
                                ? saldoAntesDelPago
                                : undefined
                        }
                        placeholder="Valor del pago"
                        value={valor}
                        onChange={(e) =>
                            setValor(e.target.value)
                        }
                        required
                    />

                </div>

            </div>


            {/* RESUMEN */}

            {reservaSeleccionada && (

                <div className="resumen-pago">

                    <div>

                        <span>
                            Total
                        </span>

                        <strong>
                            $
                            {totalReserva.toLocaleString("es-CO")}
                        </strong>

                    </div>


                    <div>

                        <span>
                            Este pago
                        </span>

                        <strong>
                            $
                            {valorActual.toLocaleString("es-CO")}
                        </strong>

                    </div>


                    <div>

                        <span>
                            Saldo restante
                        </span>

                        <strong>
                            $
                            {Math.max(
                                saldoDespuesDelPago,
                                0
                            ).toLocaleString("es-CO")}
                        </strong>

                    </div>


                    <div>

                        <span>
                            Estado
                        </span>

                        <strong>
                            {estado}
                        </strong>

                    </div>

                </div>

            )}


            <button
                className="boton-pago"
                type="submit"
                disabled={
                    reservas.length === 0
                }
            >

                {pagoEditar
                    ? "Actualizar Pago"
                    : "Registrar Pago"}

            </button>


            {reservas.length === 0 && (

                <p className="mensaje-pago">

                    No existen reservas registradas.
                    Primero debe crear una reserva.

                </p>

            )}

        </form>

    );

}

export default PagoForm;