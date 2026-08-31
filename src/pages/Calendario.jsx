import { useMemo, useState, useEffect, useRef } from "react";

function Calendario({
    reservas = [],
    habitaciones = [],
    pagos = [],
    agregarReserva,
    agregarPago
}) {

    // =====================================================
    // FECHA ACTUAL
    // =====================================================

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    // =====================================================
    // CONFIGURACIÓN
    // =====================================================

    const cantidadDias = 31;
    const anchoDia = 110;

    const [fechaInicio, setFechaInicio] = useState(
        new Date(
            hoy.getFullYear(),
            hoy.getMonth(),
            hoy.getDate()
        )
    );

    const [fechaIr, setFechaIr] = useState("");

    const calendarioScrollRef = useRef(null);

    // =====================================================
    // SELECCIÓN DE FECHAS
    // =====================================================

    const [fechaSeleccionadaInicio, setFechaSeleccionadaInicio] =
        useState(null);

    const [fechaSeleccionadaFin, setFechaSeleccionadaFin] =
        useState(null);

    const [habitacionSeleccionada, setHabitacionSeleccionada] =
        useState(null);

    // =====================================================
    // NUEVA RESERVA
    // =====================================================

    const [nuevaReserva, setNuevaReserva] = useState(null);

    // =====================================================
    // RESERVA EXISTENTE
    // =====================================================

    const [reservaSeleccionada, setReservaSeleccionada] =
        useState(null);

    // =====================================================
    // PAGO
    // =====================================================

    const [mostrarPago, setMostrarPago] = useState(false);

    const [metodoPago, setMetodoPago] = useState("");

    const [valorPago, setValorPago] = useState("");

    // =====================================================
    // FECHAS DEL CALENDARIO
    // =====================================================

    const fechas = useMemo(() => {

        return Array.from(
            { length: cantidadDias },
            (_, index) => {

                const fecha = new Date(fechaInicio);

                fecha.setHours(0, 0, 0, 0);

                fecha.setDate(
                    fechaInicio.getDate() + index
                );

                return fecha;
            }
        );

    }, [fechaInicio]);

    // =====================================================
    // FECHA A TEXTO
    // =====================================================

    function fechaTexto(fecha) {

        if (!fecha) {
            return "";
        }

        const año = fecha.getFullYear();

        const mes = String(
            fecha.getMonth() + 1
        ).padStart(2, "0");

        const dia = String(
            fecha.getDate()
        ).padStart(2, "0");

        return `${año}-${mes}-${dia}`;
    }

    // =====================================================
    // TEXTO A FECHA
    // =====================================================

    function convertirFecha(texto) {

        if (!texto) {
            return null;
        }

        const [año, mes, dia] =
            texto.split("-").map(Number);

        const fecha = new Date(
            año,
            mes - 1,
            dia
        );

        fecha.setHours(0, 0, 0, 0);

        return fecha;
    }

    // =====================================================
    // NOMBRE DEL DÍA
    // =====================================================

    function nombreDia(fecha) {

        return fecha
            .toLocaleDateString(
                "es-CO",
                {
                    weekday: "short"
                }
            )
            .replace(".", "")
            .slice(0, 3);
    }

    // =====================================================
    // NOMBRE DEL MES
    // =====================================================

    function nombreMes(fecha) {

        return fecha
            .toLocaleDateString(
                "es-CO",
                {
                    month: "short"
                }
            )
            .replace(".", "");
    }

    // =====================================================
    // HOY
    // =====================================================

    function esHoy(fecha) {

        return (
            fechaTexto(fecha) ===
            fechaTexto(hoy)
        );
    }

    // =====================================================
    // NAVEGACIÓN
    // =====================================================

    function avanzar() {

        const nuevaFecha =
            new Date(fechaInicio);

        nuevaFecha.setDate(
            nuevaFecha.getDate() + 15
        );

        setFechaInicio(nuevaFecha);
    }

    function retroceder() {

        const nuevaFecha =
            new Date(fechaInicio);

        nuevaFecha.setDate(
            nuevaFecha.getDate() - 15
        );

        setFechaInicio(nuevaFecha);
    }

    function irHoy() {

        const fechaHoy = new Date(
            hoy.getFullYear(),
            hoy.getMonth(),
            hoy.getDate()
        );

        setFechaInicio(fechaHoy);

        setFechaIr(
            fechaTexto(fechaHoy)
        );

        // Limpiar selección

        setFechaSeleccionadaInicio(null);
        setFechaSeleccionadaFin(null);
        setHabitacionSeleccionada(null);
        setNuevaReserva(null);
        setReservaSeleccionada(null);
    }

    // =====================================================
    // IR A UNA FECHA
    // =====================================================

    function irAFecha() {

        if (!fechaIr) {
            return;
        }

        const fecha =
            convertirFecha(fechaIr);

        if (!fecha) {
            return;
        }

        setFechaInicio(fecha);

        // Limpiar selección

        setFechaSeleccionadaInicio(null);
        setFechaSeleccionadaFin(null);
        setHabitacionSeleccionada(null);
    }

    // =====================================================
    // BUSCAR RESERVA
    // =====================================================

    function obtenerReserva(habitacion, fecha) {

        const fechaActual =
            fechaTexto(fecha);

        return reservas.find((reserva) => {

            if (
                String(reserva.habitacion) !==
                String(habitacion.numero)
            ) {
                return false;
            }

            if (
                !reserva.entrada ||
                !reserva.salida
            ) {
                return false;
            }

            return (
                fechaActual >= reserva.entrada &&
                fechaActual < reserva.salida
            );
        });
    }

    // =====================================================
    // TOTAL PAGADO
    // =====================================================

    function obtenerTotalPagadoReserva(reserva) {

        if (!reserva) {
            return 0;
        }

        return pagos
            .filter(
                pago =>
                    String(pago.reservaId) ===
                    String(reserva.id)
            )
            .reduce(
                (total, pago) =>
                    total +
                    Number(pago.valor || 0),
                0
            );
    }

    // =====================================================
    // TOTAL RESERVA
    // =====================================================

    function obtenerTotalReserva(reserva) {

        if (!reserva) {
            return 0;
        }

        if (
            reserva.total !== undefined &&
            reserva.total !== null &&
            reserva.total !== ""
        ) {
            return Number(reserva.total);
        }

        const entrada =
            convertirFecha(reserva.entrada);

        const salida =
            convertirFecha(reserva.salida);

        if (!entrada || !salida) {
            return 0;
        }

        const noches =
            Math.round(
                (
                    salida - entrada
                ) /
                (1000 * 60 * 60 * 24)
            );

        return (
            noches *
            Number(reserva.precio || 0)
        );
    }

    // =====================================================
    // ESTADO DEL PAGO
    // =====================================================

    function obtenerEstadoPagoReserva(reserva) {

        if (!reserva) {
            return "Pendiente";
        }

        const totalReserva =
            obtenerTotalReserva(reserva);

        const totalPagado =
            obtenerTotalPagadoReserva(reserva);

        if (totalReserva <= 0) {
            return "Pendiente";
        }

        if (totalPagado >= totalReserva) {
            return "Pagado";
        }

        if (totalPagado > 0) {
            return "Parcial";
        }

        return "Pendiente";
    }

    // =====================================================
    // CLASE ESTADO RESERVA
    // =====================================================

    function claseEstadoReserva(estado) {

        switch (estado) {

            case "Confirmada":
                return "estado-confirmada";

            case "Check-in":
                return "estado-checkin";

            case "Check-out":
                return "estado-checkout";

            case "Cancelada":
                return "estado-cancelada";

            default:
                return "estado-pendiente";
        }
    }

    // =====================================================
    // CLASE ESTADO PAGO
    // =====================================================

    function claseEstadoPago(estado) {

        switch (estado) {

            case "Pagado":
                return "estado-pagado";

            case "Parcial":
                return "estado-parcial";

            case "Pendiente":
            default:
                return "estado-pago-pendiente";
        }
    }

    // =====================================================
    // COMPROBAR CONFLICTO
    // =====================================================

    function existeConflicto(
        habitacionNumero,
        entrada,
        salida,
        reservaExcluir = null
    ) {

        return reservas.some((reserva) => {

            // No comparar contra la misma reserva
            if (
                reservaExcluir &&
                String(reserva.id) ===
                String(reservaExcluir.id)
            ) {
                return false;
            }

            if (
                String(reserva.habitacion) !==
                String(habitacionNumero)
            ) {
                return false;
            }

            if (
                !reserva.entrada ||
                !reserva.salida
            ) {
                return false;
            }

            return (
                entrada < reserva.salida &&
                salida > reserva.entrada
            );
        });
    }

    // =====================================================
    // SELECCIONAR FECHA
    // =====================================================

    function seleccionarFecha(
        habitacion,
        fecha
    ) {

        const reservaExistente =
            obtenerReserva(
                habitacion,
                fecha
            );

        // =================================================
        // SI HAY UNA RESERVA
        // =================================================

        if (reservaExistente) {

            setReservaSeleccionada(
                reservaExistente
            );

            setNuevaReserva(null);

            setMostrarPago(false);

            setMetodoPago("");

            setValorPago("");

            setFechaSeleccionadaInicio(null);

            setFechaSeleccionadaFin(null);

            setHabitacionSeleccionada(null);

            return;
        }

        // =================================================
        // SI ESTAMOS CAMBIANDO DE HABITACIÓN
        // =================================================

        if (
            habitacionSeleccionada &&
            String(habitacionSeleccionada.id) !==
            String(habitacion.id)
        ) {

            setFechaSeleccionadaInicio(
                new Date(fecha)
            );

            setFechaSeleccionadaFin(null);

            setHabitacionSeleccionada(
                habitacion
            );

            setNuevaReserva(null);

            setReservaSeleccionada(null);

            return;
        }

        // =================================================
        // PRIMER CLIC
        //
        // EJEMPLO:
        // CLIC EN 5
        //
        // ENTRADA = 5
        // =================================================

        if (!fechaSeleccionadaInicio) {

            setFechaSeleccionadaInicio(
                new Date(fecha)
            );

            setFechaSeleccionadaFin(null);

            setHabitacionSeleccionada(
                habitacion
            );

            setNuevaReserva(null);

            setReservaSeleccionada(null);

            setMostrarPago(false);

            return;
        }

        // =================================================
        // SEGUNDO CLIC
        //
        // EJEMPLO:
        // PRIMER CLIC = 5
        // SEGUNDO CLIC = 8
        //
        // ENTRADA = 5
        // SALIDA = 8
        //
        // NOCHES = 3
        // =================================================

        let inicio =
            new Date(
                fechaSeleccionadaInicio
            );

        let fin =
            new Date(fecha);

        inicio.setHours(0, 0, 0, 0);
        fin.setHours(0, 0, 0, 0);

        // Si selecciona primero 8 y después 5,
        // se ordenan automáticamente.

        if (fin < inicio) {

            const temporal = inicio;

            inicio = fin;

            fin = temporal;
        }

        const entrada =
            fechaTexto(inicio);

        const salida =
            fechaTexto(fin);

        // =================================================
        // MISMO DÍA
        // =================================================

        if (entrada === salida) {

            alert(
                "La fecha de salida debe ser posterior a la entrada."
            );

            return;
        }

        // =================================================
        // COMPROBAR CONFLICTO
        // =================================================

        const conflicto =
            existeConflicto(
                habitacion.numero,
                entrada,
                salida
            );

        if (conflicto) {

            alert(
                "Las fechas seleccionadas incluyen una habitación ocupada."
            );

            return;
        }

        // =================================================
        // NOCHES
        // =================================================

        const noches =
            Math.round(
                (
                    fin - inicio
                ) /
                (1000 * 60 * 60 * 24)
            );

        // =================================================
        // CREAR PRE-RESERVA
        // =================================================

        setNuevaReserva({

            cliente: "",

            habitacion:
                habitacion.numero,

            entrada,

            salida,

            precio:
                habitacion.precio || "",

            noches,

            huespedes: 1,

            estado: "Pendiente",

            observaciones: ""
        });

        // Guardamos también el rango seleccionado
        // para que se vea visualmente.

        setFechaSeleccionadaInicio(
            inicio
        );

        setFechaSeleccionadaFin(
            fin
        );

        setHabitacionSeleccionada(
            habitacion
        );

        setReservaSeleccionada(null);
    }

    // =====================================================
    // ¿FECHA SELECCIONADA?
    // =====================================================

    function estaSeleccionada(
        fecha,
        habitacion
    ) {

        if (
            !fechaSeleccionadaInicio ||
            !habitacionSeleccionada
        ) {
            return false;
        }

        if (
            String(habitacionSeleccionada.id) !==
            String(habitacion.id)
        ) {
            return false;
        }

        const actual =
            fechaTexto(fecha);

        const inicio =
            fechaTexto(
                fechaSeleccionadaInicio
            );

        // Primer clic:
        // solamente se marca la entrada.

        if (!fechaSeleccionadaFin) {

            return (
                actual === inicio
            );
        }

        const fin =
            fechaTexto(
                fechaSeleccionadaFin
            );

        // La salida no se pinta como noche.
        // Se pintan solamente los días
        // desde entrada hasta el día anterior
        // a la salida.

        return (
            actual >= inicio &&
            actual < fin
        );
    }

    // =====================================================
    // ¿ES LA FECHA DE ENTRADA?
    // =====================================================

    function esFechaEntrada(
        fecha,
        habitacion
    ) {

        if (
            !fechaSeleccionadaInicio ||
            !habitacionSeleccionada
        ) {
            return false;
        }

        if (
            String(habitacionSeleccionada.id) !==
            String(habitacion.id)
        ) {
            return false;
        }

        return (
            fechaTexto(fecha) ===
            fechaTexto(
                fechaSeleccionadaInicio
            )
        );
    }

    // =====================================================
    // ¿ES LA FECHA DE SALIDA?
    // =====================================================

    function esFechaSalida(
        fecha,
        habitacion
    ) {

        if (
            !fechaSeleccionadaFin ||
            !habitacionSeleccionada
        ) {
            return false;
        }

        if (
            String(habitacionSeleccionada.id) !==
            String(habitacion.id)
        ) {
            return false;
        }

        return (
            fechaTexto(fecha) ===
            fechaTexto(
                fechaSeleccionadaFin
            )
        );
    }

    // =====================================================
    // POSICIÓN DE RESERVA
    // =====================================================

    function obtenerPosicionReserva(
        reserva
    ) {

        if (
            !reserva.entrada ||
            !reserva.salida
        ) {

            return {
                izquierda: 0,
                ancho: 0,
                inicioColumna: 0,
                finColumna: 0,
                dias: 0
            };
        }

        const entrada =
            convertirFecha(
                reserva.entrada
            );

        const salida =
            convertirFecha(
                reserva.salida
            );

        const inicioCalendario =
            new Date(fechaInicio);

        inicioCalendario.setHours(
            0,
            0,
            0,
            0
        );

        const columnaEntrada =
            Math.round(
                (
                    entrada -
                    inicioCalendario
                ) /
                (1000 * 60 * 60 * 24)
            );

        const columnaSalida =
            Math.round(
                (
                    salida -
                    inicioCalendario
                ) /
                (1000 * 60 * 60 * 24)
            );

        const anchoCalendario =
            cantidadDias * anchoDia;

        // =================================================
        // POSICIÓN
        // =================================================

        let izquierda =
            columnaEntrada *
            anchoDia;

        let derecha =
            columnaSalida *
            anchoDia;

        // =================================================
        // RECORTE VISUAL
        // =================================================

        izquierda =
            Math.max(
                izquierda,
                0
            );

        derecha =
            Math.min(
                derecha,
                anchoCalendario
            );

        const ancho =
            Math.max(
                derecha - izquierda,
                0
            );

        const noches =
            Math.max(
                columnaSalida -
                columnaEntrada,
                0
            );

        return {

            izquierda,

            ancho,

            inicioColumna:
                columnaEntrada,

            finColumna:
                columnaSalida,

            dias:
                noches
        };
    }

    // =====================================================
    // GUARDAR NUEVA RESERVA
    // =====================================================

    function guardarNuevaReserva(e) {

        e.preventDefault();

        if (
            !nuevaReserva.cliente.trim()
        ) {

            alert(
                "Ingrese el nombre del huésped."
            );

            return;
        }

        if (
            !nuevaReserva.entrada ||
            !nuevaReserva.salida
        ) {

            alert(
                "Seleccione las fechas de entrada y salida."
            );

            return;
        }

        if (
            nuevaReserva.salida <=
            nuevaReserva.entrada
        ) {

            alert(
                "La fecha de salida debe ser posterior a la entrada."
            );

            return;
        }

        if (
            Number(
                nuevaReserva.huespedes
            ) < 1
        ) {

            alert(
                "El número de huéspedes debe ser mínimo 1."
            );

            return;
        }

        if (
            Number(
                nuevaReserva.precio
            ) < 0
        ) {

            alert(
                "El precio no puede ser negativo."
            );

            return;
        }

        // =================================================
        // CONFLICTO
        // =================================================

        const conflicto =
            existeConflicto(
                nuevaReserva.habitacion,
                nuevaReserva.entrada,
                nuevaReserva.salida
            );

        if (conflicto) {

            alert(
                "La habitación ya está reservada durante esas fechas."
            );

            return;
        }

        // =================================================
        // NOCHES
        // =================================================

        const fechaEntrada =
            convertirFecha(
                nuevaReserva.entrada
            );

        const fechaSalida =
            convertirFecha(
                nuevaReserva.salida
            );

        const noches =
            Math.round(
                (
                    fechaSalida -
                    fechaEntrada
                ) /
                (1000 * 60 * 60 * 24)
            );

        // =================================================
        // TOTAL
        // =================================================

        const total =
            noches *
            Number(
                nuevaReserva.precio
            );

        // =================================================
        // RESERVA
        // =================================================

        const reserva = {

            id: Date.now(),

            cliente:
                nuevaReserva.cliente.trim(),

            habitacion:
                nuevaReserva.habitacion,

            entrada:
                nuevaReserva.entrada,

            salida:
                nuevaReserva.salida,

            precio:
                Number(
                    nuevaReserva.precio
                ),

            noches,

            total,

            huespedes:
                Number(
                    nuevaReserva.huespedes
                ),

            estado:
                nuevaReserva.estado,

            observaciones:
                nuevaReserva.observaciones.trim()
        };

        agregarReserva(reserva);

        // Limpiar todo

        setNuevaReserva(null);

        setHabitacionSeleccionada(null);

        setFechaSeleccionadaInicio(null);

        setFechaSeleccionadaFin(null);

        alert(
            "Reserva creada correctamente."
        );
    }

    // =====================================================
    // PAGOS DE LA RESERVA
    // =====================================================

    const pagosReserva =
        reservaSeleccionada
            ? pagos.filter(
                pago =>
                    String(
                        pago.reservaId
                    ) ===
                    String(
                        reservaSeleccionada.id
                    )
            )
            : [];

    // =====================================================
    // TOTAL PAGADO
    // =====================================================

    const totalPagado =
        pagosReserva.reduce(
            (total, pago) =>
                total +
                Number(
                    pago.valor || 0
                ),
            0
        );

    // =====================================================
    // TOTAL RESERVA
    // =====================================================

    const totalReserva =
        reservaSeleccionada
            ? obtenerTotalReserva(
                reservaSeleccionada
            )
            : 0;

    // =====================================================
    // SALDO
    // =====================================================

    const saldoPendiente =
        Math.max(
            totalReserva -
            totalPagado,
            0
        );

    // =====================================================
    // ESTADO PAGO
    // =====================================================

    const estadoPago =
        totalReserva <= 0
            ? "Pendiente"
            : totalPagado >=
                totalReserva
                ? "Pagado"
                : totalPagado > 0
                    ? "Parcial"
                    : "Pendiente";

    // =====================================================
    // REGISTRAR PAGO
    // =====================================================

    function registrarPago(e) {

        e.preventDefault();

        if (!reservaSeleccionada) {

            alert(
                "No hay una reserva seleccionada."
            );

            return;
        }

        if (!metodoPago) {

            alert(
                "Seleccione el método de pago."
            );

            return;
        }

        const valor =
            Number(valorPago);

        if (
            !valor ||
            valor <= 0
        ) {

            alert(
                "Ingrese un valor de pago válido."
            );

            return;
        }

        if (
            valor >
            saldoPendiente
        ) {

            alert(
                `El pago no puede superar el saldo pendiente de $${saldoPendiente.toLocaleString("es-CO")}.`
            );

            return;
        }

        const nuevoTotalPagado =
            totalPagado +
            valor;

        const nuevoEstado =
            nuevoTotalPagado >=
                totalReserva
                ? "Pagado"
                : "Parcial";

        const nuevoPago = {

            id: Date.now(),

            reservaId:
                reservaSeleccionada.id,

            cliente:
                reservaSeleccionada.cliente,

            habitacion:
                reservaSeleccionada.habitacion,

            metodo:
                metodoPago,

            valor,

            estado:
                nuevoEstado
        };

        if (
            typeof agregarPago ===
            "function"
        ) {

            agregarPago(
                nuevoPago
            );
        }

        setMetodoPago("");

        setValorPago("");

        setMostrarPago(false);

        alert(
            nuevoEstado === "Pagado"
                ? "Pago registrado correctamente. La reserva está totalmente pagada."
                : "Pago registrado correctamente. La reserva tiene un pago parcial."
        );
    }

    // =====================================================
    // IR AUTOMÁTICAMENTE A LA RESERVA
    // =====================================================

    useEffect(() => {

        if (
            !reservaSeleccionada?.entrada
        ) {
            return;
        }

        const entrada =
            convertirFecha(
                reservaSeleccionada.entrada
            );

        if (!entrada) {
            return;
        }

        const inicio =
            new Date(entrada);

        inicio.setDate(
            inicio.getDate() - 3
        );

        setFechaInicio(
            inicio
        );

        setFechaIr(
            fechaTexto(entrada)
        );

    }, [reservaSeleccionada]);

    // =====================================================
    // RENDER
    // =====================================================

    return (

        <main className="contenedor calendario">

            {/* =================================================
                TÍTULO
            ================================================= */}

            <div className="titulo-modulo">

                <p className="subtitulo-modulo">
                    CASA NOA COLONIAL ROOMS
                </p>

                <h1>
                    Calendario de Reservas
                </h1>

                <p className="descripcion-modulo">
                    Gestione las reservas directamente
                    desde el calendario del hotel.
                </p>

            </div>

            {/* =================================================
                CONTROLES
            ================================================= */}

            <div className="controles-calendario">

                <div className="navegacion-calendario">

                    <button
                        type="button"
                        className="boton-calendario"
                        onClick={retroceder}
                        title="Período anterior"
                    >
                        ←
                    </button>

                    <button
                        type="button"
                        className="boton-hoy"
                        onClick={irHoy}
                    >
                        Hoy
                    </button>

                    <button
                        type="button"
                        className="boton-calendario"
                        onClick={avanzar}
                        title="Siguiente período"
                    >
                        →
                    </button>

                </div>

                <div className="periodo-calendario">

                    {nombreMes(fechas[0])}
                    {" "}
                    {fechas[0].getFullYear()}

                    {" — "}

                    {nombreMes(
                        fechas[
                            fechas.length - 1
                        ]
                    )}
                    {" "}
                    {fechas[
                        fechas.length - 1
                    ].getFullYear()}

                </div>

                <div className="ir-fecha-calendario">

                    <label>
                        Ir a fecha
                    </label>

                    <input
                        type="date"
                        value={fechaIr}
                        onChange={(e) =>
                            setFechaIr(
                                e.target.value
                            )
                        }
                    />

                    <button
                        type="button"
                        className="boton-ir-fecha"
                        onClick={irAFecha}
                    >
                        Ir
                    </button>

                </div>

            </div>

            {/* =================================================
                CALENDARIO
            ================================================= */}

            <section className="tarjeta-calendario">

                <div
                    className="calendario-scroll"
                    ref={calendarioScrollRef}
                >

                    <div className="calendario-grid">

                        {/* =================================================
                            ESQUINA
                        ================================================= */}

                        <div className="calendario-esquina">
                            HABITACIÓN
                        </div>

                        {/* =================================================
                            DÍAS
                        ================================================= */}

                        {fechas.map(
                            (fecha) => (

                                <div
                                    key={
                                        fechaTexto(
                                            fecha
                                        )
                                    }
                                    className={
                                        esHoy(fecha)
                                            ? "calendario-dia dia-hoy"
                                            : "calendario-dia"
                                    }
                                >

                                    <span>
                                        {nombreDia(
                                            fecha
                                        )}
                                    </span>

                                    <strong>
                                        {fecha.getDate()}
                                    </strong>

                                    <small>
                                        {nombreMes(
                                            fecha
                                        )}
                                    </small>

                                </div>

                            )
                        )}

                        {/* =================================================
                            HABITACIONES
                        ================================================= */}

                        {habitaciones.map(
                            (habitacion) => (

                                <div
                                    className="fila-habitacion"
                                    key={
                                        habitacion.id
                                    }
                                >

                                    {/* =================================================
                                        NOMBRE
                                    ================================================= */}

                                    <div className="nombre-habitacion">

                                        <strong>
                                            Hab.{" "}
                                            {
                                                habitacion.numero
                                            }
                                        </strong>

                                        <span>
                                            {
                                                habitacion.tipo
                                            }
                                        </span>

                                    </div>

                                    {/* =================================================
                                        DÍAS
                                    ================================================= */}

                                    <div
                                        className="dias-habitacion"
                                        style={{
                                            gridTemplateColumns:
                                                `repeat(${cantidadDias}, ${anchoDia}px)`,

                                            position:
                                                "relative",

                                            minWidth:
                                                `${cantidadDias * anchoDia}px`
                                        }}
                                    >

                                        {/* =================================================
                                            CELDAS
                                        ================================================= */}

                                        {fechas.map(
                                            (fecha) => {

                                                const seleccionada =
                                                    estaSeleccionada(
                                                        fecha,
                                                        habitacion
                                                    );

                                                const esEntrada =
                                                    esFechaEntrada(
                                                        fecha,
                                                        habitacion
                                                    );

                                                const esSalida =
                                                    esFechaSalida(
                                                        fecha,
                                                        habitacion
                                                    );

                                                return (

                                                    <div
                                                        key={
                                                            fechaTexto(
                                                                fecha
                                                            )
                                                        }
                                                        className={`
                                                            celda-dia
                                                            ${
                                                                esHoy(
                                                                    fecha
                                                                )
                                                                    ? "dia-actual"
                                                                    : ""
                                                            }
                                                            ${
                                                                seleccionada
                                                                    ? "celda-seleccionada"
                                                                    : ""
                                                            }
                                                            ${
                                                                esEntrada
                                                                    ? "celda-entrada"
                                                                    : ""
                                                            }
                                                            ${
                                                                esSalida
                                                                    ? "celda-salida"
                                                                    : ""
                                                            }
                                                        `}
                                                        onClick={() =>
                                                            seleccionarFecha(
                                                                habitacion,
                                                                fecha
                                                            )
                                                        }
                                                    >

                                                        {/* Indicador de entrada */}

                                                        {esEntrada && (
                                                            <span className="indicador-entrada">
                                                                Entrada
                                                            </span>
                                                        )}

                                                        {/* Indicador de salida */}

                                                        {esSalida && (
                                                            <span className="indicador-salida">
                                                                Salida
                                                            </span>
                                                        )}

                                                    </div>

                                                );
                                            }
                                        )}

                                        {/* =================================================
                                            LÍNEAS VERTICALES
                                            
                                            IMPORTANTE:
                                            zIndex 2
                                            Las reservas están por encima.
                                        ================================================= */}

                                        {fechas.map(
                                            (
                                                fecha,
                                                index
                                            ) => (

                                                <div
                                                    key={
                                                        `division-${fechaTexto(
                                                            fecha
                                                        )}`
                                                    }
                                                    className="division-dia-calendario"
                                                    style={{
                                                        position:
                                                            "absolute",

                                                        left:
                                                            `${index * anchoDia}px`,

                                                        top:
                                                            0,

                                                        bottom:
                                                            0,

                                                        width:
                                                            "1px",

                                                        zIndex:
                                                            2,

                                                        pointerEvents:
                                                            "none"
                                                    }}
                                                />

                                            )
                                        )}

                                        {/* =================================================
                                            BARRAS DE RESERVA
                                        ================================================= */}

                                        {reservas
                                            .filter(
                                                (reserva) =>
                                                    String(
                                                        reserva.habitacion
                                                    ) ===
                                                    String(
                                                        habitacion.numero
                                                    )
                                            )
                                            .map(
                                                (reserva) => {

                                                    const posicion =
                                                        obtenerPosicionReserva(
                                                            reserva
                                                        );

                                                    if (
                                                        posicion.dias <=
                                                        0
                                                    ) {
                                                        return null;
                                                    }

                                                    const estadoPagoReserva =
                                                        obtenerEstadoPagoReserva(
                                                            reserva
                                                        );

                                                    return (

                                                        <div
                                                            key={
                                                                reserva.id
                                                            }
                                                            className={`
                                                                barra-reserva
                                                                ${claseEstadoReserva(
                                                                    reserva.estado
                                                                )}
                                                            `}
                                                            style={{
                                                                position:
                                                                    "absolute",

                                                                left:
                                                                    `${posicion.izquierda}px`,

                                                                width:
                                                                    `${posicion.ancho}px`,

                                                                top:
                                                                    "6px",

                                                                bottom:
                                                                    "6px",

                                                                zIndex:
                                                                    10,

                                                                boxSizing:
                                                                    "border-box",

                                                                overflow:
                                                                    "hidden"
                                                            }}
                                                            onClick={(
                                                                e
                                                            ) => {

                                                                e.stopPropagation();

                                                                setReservaSeleccionada(
                                                                    reserva
                                                                );

                                                                setNuevaReserva(
                                                                    null
                                                                );

                                                                setMostrarPago(
                                                                    false
                                                                );

                                                                setMetodoPago(
                                                                    ""
                                                                );

                                                                setValorPago(
                                                                    ""
                                                                );

                                                                setFechaSeleccionadaInicio(
                                                                    null
                                                                );

                                                                setFechaSeleccionadaFin(
                                                                    null
                                                                );

                                                                setHabitacionSeleccionada(
                                                                    null
                                                                );
                                                            }}
                                                        >

                                                            <strong>
                                                                {
                                                                    reserva.cliente
                                                                }
                                                            </strong>

                                                            <span>
                                                                {
                                                                    reserva.entrada
                                                                }
                                                                {" → "}
                                                                {
                                                                    reserva.salida
                                                                }
                                                            </span>

                                                            <span
                                                                className={`
                                                                    barra-estado-reserva
                                                                    ${claseEstadoReserva(
                                                                        reserva.estado
                                                                    )}
                                                                `}
                                                            >
                                                                {
                                                                    reserva.estado ||
                                                                    "Pendiente"
                                                                }
                                                            </span>

                                                            <span
                                                                className={`
                                                                    barra-estado-pago
                                                                    ${claseEstadoPago(
                                                                        estadoPagoReserva
                                                                    )}
                                                                `}
                                                            >
                                                                💰{" "}
                                                                {
                                                                    estadoPagoReserva
                                                                }
                                                            </span>

                                                        </div>

                                                    );
                                                }
                                            )}

                                    </div>

                                </div>

                            )
                        )}

                        {/* =================================================
                            SIN HABITACIONES
                        ================================================= */}

                        {habitaciones.length === 0 && (

                            <div className="calendario-vacio">

                                <div>

                                    <div className="icono-vacio">
                                        🛏
                                    </div>

                                    <h3>
                                        No hay habitaciones registradas
                                    </h3>

                                    <p>
                                        Registre habitaciones
                                        para comenzar a utilizar
                                        el calendario.
                                    </p>

                                </div>

                            </div>

                        )}

                    </div>

                </div>

            </section>

            {/* =================================================
                NUEVA RESERVA
            ================================================= */}

            {nuevaReserva && (

                <section className="panel-nueva-reserva">

                    <div className="panel-titulo">

                        <div>

                            <p className="section-title">
                                NUEVA RESERVA
                            </p>

                            <h2>
                                Registrar reserva
                            </h2>

                        </div>

                        <button
                            type="button"
                            className="boton-cerrar-detalle"
                            onClick={() => {

                                setNuevaReserva(
                                    null
                                );

                                setFechaSeleccionadaInicio(
                                    null
                                );

                                setFechaSeleccionadaFin(
                                    null
                                );

                                setHabitacionSeleccionada(
                                    null
                                );

                            }}
                        >
                            ×
                        </button>

                    </div>

                    {/* RESUMEN DE FECHAS */}

                    <div className="resumen-fechas-seleccionadas">

                        <div>
                            <span>
                                Entrada
                            </span>

                            <strong>
                                {nuevaReserva.entrada}
                            </strong>
                        </div>

                        <div>
                            <span>
                                Salida
                            </span>

                            <strong>
                                {nuevaReserva.salida}
                            </strong>
                        </div>

                        <div>
                            <span>
                                Noches
                            </span>

                            <strong>
                                {nuevaReserva.noches}
                            </strong>
                        </div>

                    </div>

                    <form
                        className="form-calendario"
                        onSubmit={
                            guardarNuevaReserva
                        }
                    >

                        <div className="campo">

                            <label>
                                Nombre del huésped
                            </label>

                            <input
                                type="text"
                                placeholder="Nombre completo"
                                value={
                                    nuevaReserva.cliente
                                }
                                onChange={(e) =>
                                    setNuevaReserva({
                                        ...nuevaReserva,
                                        cliente:
                                            e.target.value
                                    })
                                }
                                required
                            />

                        </div>

                        <div className="campo">

                            <label>
                                Habitación
                            </label>

                            <input
                                type="text"
                                value={
                                    nuevaReserva.habitacion
                                }
                                disabled
                            />

                        </div>

                        <div className="campo">

                            <label>
                                Entrada
                            </label>

                            <input
                                type="date"
                                value={
                                    nuevaReserva.entrada
                                }
                                disabled
                            />

                        </div>

                        <div className="campo">

                            <label>
                                Salida
                            </label>

                            <input
                                type="date"
                                min={
                                    nuevaReserva.entrada
                                }
                                value={
                                    nuevaReserva.salida
                                }
                                onChange={(e) =>
                                    setNuevaReserva({
                                        ...nuevaReserva,
                                        salida:
                                            e.target.value
                                    })
                                }
                                required
                            />

                        </div>

                        <div className="campo">

                            <label>
                                Precio por noche
                            </label>

                            <input
                                type="number"
                                min="0"
                                value={
                                    nuevaReserva.precio
                                }
                                onChange={(e) =>
                                    setNuevaReserva({
                                        ...nuevaReserva,
                                        precio:
                                            e.target.value
                                    })
                                }
                                required
                            />

                        </div>

                        <div className="campo">

                            <label>
                                Noches
                            </label>

                            <input
                                type="number"
                                value={
                                    nuevaReserva.noches
                                }
                                disabled
                            />

                        </div>

                        <div className="campo">

                            <label>
                                Total de la reserva
                            </label>

                            <input
                                type="text"
                                value={
                                    `$${(
                                        Number(
                                            nuevaReserva.noches ||
                                            0
                                        ) *
                                        Number(
                                            nuevaReserva.precio ||
                                            0
                                        )
                                    ).toLocaleString(
                                        "es-CO"
                                    )}`
                                }
                                disabled
                            />

                        </div>

                        <div className="campo">

                            <label>
                                Número de huéspedes
                            </label>

                            <input
                                type="number"
                                min="1"
                                value={
                                    nuevaReserva.huespedes
                                }
                                onChange={(e) =>
                                    setNuevaReserva({
                                        ...nuevaReserva,
                                        huespedes:
                                            e.target.value
                                    })
                                }
                                required
                            />

                        </div>

                        <div className="campo">

                            <label>
                                Estado
                            </label>

                            <select
                                value={
                                    nuevaReserva.estado
                                }
                                onChange={(e) =>
                                    setNuevaReserva({
                                        ...nuevaReserva,
                                        estado:
                                            e.target.value
                                    })
                                }
                            >

                                <option>
                                    Pendiente
                                </option>

                                <option>
                                    Confirmada
                                </option>

                                <option>
                                    Check-in
                                </option>

                                <option>
                                    Check-out
                                </option>

                                <option>
                                    Cancelada
                                </option>

                            </select>

                        </div>

                        <div
                            className="campo"
                            style={{
                                gridColumn:
                                    "1 / -1"
                            }}
                        >

                            <label>
                                Observaciones
                            </label>

                            <textarea
                                placeholder="Observaciones de la reserva..."
                                rows="3"
                                value={
                                    nuevaReserva.observaciones
                                }
                                onChange={(e) =>
                                    setNuevaReserva({
                                        ...nuevaReserva,
                                        observaciones:
                                            e.target.value
                                    })
                                }
                            />

                        </div>

                        <button
                            className="boton-principal"
                            type="submit"
                        >
                            Crear Reserva
                        </button>

                    </form>

                </section>

            )}

            {/* =================================================
                DETALLE DE RESERVA
            ================================================= */}

            {reservaSeleccionada && (

                <section className="detalle-reserva-calendario">

                    <div>

                        <p className="section-title">
                            RESERVA
                        </p>

                        <h2>
                            {
                                reservaSeleccionada.cliente
                            }
                        </h2>

                    </div>

                    <div className="detalle-grid">

                        <div>
                            <span>
                                Habitación
                            </span>

                            <strong>
                                Hab.{" "}
                                {
                                    reservaSeleccionada.habitacion
                                }
                            </strong>
                        </div>

                        <div>
                            <span>
                                Entrada
                            </span>

                            <strong>
                                {
                                    reservaSeleccionada.entrada
                                }
                            </strong>
                        </div>

                        <div>
                            <span>
                                Salida
                            </span>

                            <strong>
                                {
                                    reservaSeleccionada.salida
                                }
                            </strong>
                        </div>

                        <div>
                            <span>
                                Huéspedes
                            </span>

                            <strong>
                                {
                                    reservaSeleccionada.huespedes ||
                                    1
                                }
                            </strong>
                        </div>

                        <div>
                            <span>
                                Estado de reserva
                            </span>

                            <strong
                                className={
                                    claseEstadoReserva(
                                        reservaSeleccionada.estado
                                    )
                                }
                            >
                                {
                                    reservaSeleccionada.estado ||
                                    "Pendiente"
                                }
                            </strong>
                        </div>

                        <div>
                            <span>
                                Precio por noche
                            </span>

                            <strong>
                                $
                                {Number(
                                    reservaSeleccionada.precio ||
                                    0
                                ).toLocaleString(
                                    "es-CO"
                                )}
                            </strong>
                        </div>

                        <div>
                            <span>
                                Noches
                            </span>

                            <strong>
                                {
                                    reservaSeleccionada.noches ||
                                    Math.round(
                                        (
                                            convertirFecha(
                                                reservaSeleccionada.salida
                                            ) -
                                            convertirFecha(
                                                reservaSeleccionada.entrada
                                            )
                                        ) /
                                        (1000 * 60 * 60 * 24)
                                    )
                                }
                            </strong>
                        </div>

                        <div>
                            <span>
                                Total reserva
                            </span>

                            <strong>
                                $
                                {totalReserva.toLocaleString(
                                    "es-CO"
                                )}
                            </strong>
                        </div>

                        <div>
                            <span>
                                Total pagado
                            </span>

                            <strong>
                                $
                                {totalPagado.toLocaleString(
                                    "es-CO"
                                )}
                            </strong>
                        </div>

                        <div>
                            <span>
                                Saldo pendiente
                            </span>

                            <strong>
                                $
                                {saldoPendiente.toLocaleString(
                                    "es-CO"
                                )}
                            </strong>
                        </div>

                        <div>

                            <span>
                                Estado del pago
                            </span>

                            <strong
                                className={`
                                    estado-pago-grande
                                    ${claseEstadoPago(
                                        estadoPago
                                    )}
                                `}
                            >
                                {estadoPago}
                            </strong>

                        </div>

                    </div>

                    {/* =================================================
                        PAGOS
                    ================================================= */}

                    {pagosReserva.length > 0 && (

                        <div className="lista-pagos">

                            <h3>
                                Pagos registrados
                            </h3>

                            {pagosReserva.map(
                                (pago) => (

                                    <div
                                        className="pago-item"
                                        key={
                                            pago.id
                                        }
                                    >

                                        <div>

                                            <strong>
                                                $
                                                {Number(
                                                    pago.valor ||
                                                    0
                                                ).toLocaleString(
                                                    "es-CO"
                                                )}
                                            </strong>

                                            <span>
                                                {
                                                    pago.metodo
                                                }
                                            </span>

                                        </div>

                                        <strong
                                            className={`
                                                estado-pago-item
                                                ${claseEstadoPago(
                                                    pago.estado
                                                )}
                                            `}
                                        >
                                            {
                                                pago.estado
                                            }
                                        </strong>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                    {/* =================================================
                        REGISTRAR PAGO
                    ================================================= */}

                    {saldoPendiente > 0 &&
                        !mostrarPago && (

                            <button
                                type="button"
                                className="boton-principal"
                                onClick={() =>
                                    setMostrarPago(
                                        true
                                    )
                                }
                            >
                                💳 Registrar pago
                            </button>

                        )}

                    {/* =================================================
                        FORMULARIO PAGO
                    ================================================= */}

                    {mostrarPago &&
                        saldoPendiente > 0 && (

                            <form
                                className="form-pago-calendario"
                                onSubmit={
                                    registrarPago
                                }
                            >

                                <h3>
                                    Registrar pago
                                </h3>

                                <div className="campo-pago">

                                    <label>
                                        Saldo pendiente
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            `$${saldoPendiente.toLocaleString("es-CO")}`
                                        }
                                        disabled
                                    />

                                </div>

                                <div className="campo-pago">

                                    <label>
                                        Método de pago
                                    </label>

                                    <select
                                        value={
                                            metodoPago
                                        }
                                        onChange={(e) =>
                                            setMetodoPago(
                                                e.target.value
                                            )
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

                                <div className="campo-pago">

                                    <label>
                                        Valor del pago
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        max={
                                            saldoPendiente
                                        }
                                        placeholder="Ingrese el valor"
                                        value={
                                            valorPago
                                        }
                                        onChange={(e) =>
                                            setValorPago(
                                                e.target.value
                                            )
                                        }
                                        required
                                    />

                                </div>

                                <div className="campo-pago">

                                    <label>
                                        Saldo después del pago
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            `$${Math.max(
                                                saldoPendiente -
                                                Number(
                                                    valorPago ||
                                                    0
                                                ),
                                                0
                                            ).toLocaleString(
                                                "es-CO"
                                            )}`
                                        }
                                        disabled
                                    />

                                </div>

                                <div className="campo-pago">

                                    <label>
                                        Estado después del pago
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            Number(
                                                valorPago ||
                                                0
                                            ) >=
                                                saldoPendiente
                                                ? "Pagado"
                                                : Number(
                                                    valorPago ||
                                                    0
                                                ) > 0
                                                    ? "Parcial"
                                                    : estadoPago
                                        }
                                        disabled
                                    />

                                </div>

                                <div className="botones-pago">

                                    <button
                                        className="boton-principal"
                                        type="submit"
                                    >
                                        Confirmar pago
                                    </button>

                                    <button
                                        type="button"
                                        className="boton-cancelar-pago"
                                        onClick={() => {

                                            setMostrarPago(
                                                false
                                            );

                                            setMetodoPago(
                                                ""
                                            );

                                            setValorPago(
                                                ""
                                            );

                                        }}
                                    >
                                        Cancelar
                                    </button>

                                </div>

                            </form>

                        )}

                    {/* =================================================
                        CERRAR
                    ================================================= */}

                    <button
                        type="button"
                        className="boton-cerrar-detalle"
                        onClick={() => {

                            setReservaSeleccionada(
                                null
                            );

                            setMostrarPago(
                                false
                            );

                            setMetodoPago(
                                ""
                            );

                            setValorPago(
                                ""
                            );

                        }}
                    >
                        Cerrar
                    </button>

                </section>

            )}

        </main>
    );
}

export default Calendario;