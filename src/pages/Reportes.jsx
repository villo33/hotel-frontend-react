function Reportes({
    reservas = [],
    habitaciones = [],
    pagos = []
}) {

    // =====================================
    // RESERVAS
    // =====================================

    const totalReservas = reservas.length;

    const reservasActivas = reservas.filter(
        reserva =>
            reserva.estado === "Reservada" ||
            reserva.estado === "Check-in"
    ).length;


    // =====================================
    // HABITACIONES
    // =====================================

    const totalHabitaciones = habitaciones.length;

    const disponibles = habitaciones.filter(
        habitacion =>
            habitacion.estado === "Disponible"
    ).length;

    const ocupadas = habitaciones.filter(
        habitacion =>
            habitacion.estado === "Ocupada"
    ).length;

    const limpieza = habitaciones.filter(
        habitacion =>
            habitacion.estado === "Limpieza"
    ).length;

    const mantenimiento = habitaciones.filter(
        habitacion =>
            habitacion.estado === "Mantenimiento"
    ).length;


    // =====================================
    // PAGOS
    // =====================================

    const totalPagos = pagos.length;


    // Dinero recibido
    const ingresos = pagos.reduce(
        (total, pago) =>
            total + Number(pago.valor || 0),
        0
    );


    // =====================================
    // TOTAL DE LAS RESERVAS
    // =====================================

    const valorReservas = reservas.reduce(
        (total, reserva) =>
            total + Number(reserva.total || 0),
        0
    );


    // =====================================
    // DINERO PENDIENTE
    // =====================================

    const dineroPendiente =
        Math.max(valorReservas - ingresos, 0);


    // =====================================
    // PORCENTAJE DE OCUPACIÓN
    // =====================================

    const porcentajeOcupacion =
        totalHabitaciones > 0
            ? Math.round(
                (ocupadas / totalHabitaciones) * 100
            )
            : 0;


    return (

        <main className="contenedor reportes">

            <div className="titulo-modulo">

                <p className="subtitulo-modulo">
                    CASA NOA COLONIAL ROOMS
                </p>

                <h1>Panel de Reportes</h1>

                <p className="descripcion-modulo">
                    Panel administrativo con estadísticas generales del hotel.
                </p>

            </div>


            {/* =====================================
                ESTADÍSTICAS PRINCIPALES
            ===================================== */}

            <div className="estadisticas">


                {/* RESERVAS */}

                <div className="card reporte-card">

                    <div className="icon-reporte">
                        📅
                    </div>

                    <h3>Total Reservas</h3>

                    <h1>
                        {totalReservas}
                    </h1>

                    <p>
                        Reservas registradas
                    </p>

                </div>


                {/* HABITACIONES */}

                <div className="card reporte-card">

                    <div className="icon-reporte">
                        🛏
                    </div>

                    <h3>Total Habitaciones</h3>

                    <h1>
                        {totalHabitaciones}
                    </h1>

                    <p>
                        Habitaciones registradas
                    </p>

                </div>


                {/* PAGOS */}

                <div className="card reporte-card">

                    <div className="icon-reporte">
                        💳
                    </div>

                    <h3>Total Pagos</h3>

                    <h1>
                        {totalPagos}
                    </h1>

                    <p>
                        Pagos registrados
                    </p>

                </div>


                {/* INGRESOS */}

                <div className="card reporte-card">

                    <div className="icon-reporte">
                        💰
                    </div>

                    <h3>Ingresos</h3>

                    <h1>
                        ${ingresos.toLocaleString("es-CO")}
                    </h1>

                    <p>
                        Dinero recibido
                    </p>

                </div>

            </div>


            {/* =====================================
                RESUMEN DEL HOTEL
            ===================================== */}

            <section className="resumen-reportes">

                <p className="section-title">
                    INFORMACIÓN GENERAL
                </p>

                <h2>
                    Resumen del hotel
                </h2>

                <p className="texto-resumen">
                    Consulte de manera rápida la información
                    financiera y operativa del hotel.
                </p>


                <div className="tabla-contenedor">

                    <table>

                        <thead>

                            <tr>

                                <th>
                                    Módulo
                                </th>

                                <th>
                                    Información
                                </th>

                            </tr>

                        </thead>


                        <tbody>


                            {/* RESERVAS */}

                            <tr>

                                <td>
                                    📅 Reservas
                                </td>

                                <td>
                                    {totalReservas}
                                    {" "}
                                    registradas
                                </td>

                            </tr>


                            {/* RESERVAS ACTIVAS */}

                            <tr>

                                <td>
                                    📌 Reservas activas
                                </td>

                                <td>
                                    {reservasActivas}
                                </td>

                            </tr>


                            {/* HABITACIONES */}

                            <tr>

                                <td>
                                    🛏 Habitaciones
                                </td>

                                <td>
                                    {totalHabitaciones}
                                    {" "}
                                    registradas
                                </td>

                            </tr>


                            {/* DISPONIBLES */}

                            <tr>

                                <td>
                                    🟢 Disponibles
                                </td>

                                <td>
                                    {disponibles}
                                </td>

                            </tr>


                            {/* OCUPADAS */}

                            <tr>

                                <td>
                                    🔴 Ocupadas
                                </td>

                                <td>
                                    {ocupadas}
                                </td>

                            </tr>


                            {/* LIMPIEZA */}

                            <tr>

                                <td>
                                    🧹 Limpieza
                                </td>

                                <td>
                                    {limpieza}
                                </td>

                            </tr>


                            {/* MANTENIMIENTO */}

                            <tr>

                                <td>
                                    ⚙️ Mantenimiento
                                </td>

                                <td>
                                    {mantenimiento}
                                </td>

                            </tr>


                            {/* OCUPACIÓN */}

                            <tr>

                                <td>
                                    📊 Ocupación
                                </td>

                                <td>
                                    {porcentajeOcupacion}%
                                </td>

                            </tr>


                            {/* TOTAL RESERVAS */}

                            <tr>

                                <td>
                                    💵 Valor de reservas
                                </td>

                                <td>
                                    $
                                    {valorReservas.toLocaleString("es-CO")}
                                </td>

                            </tr>


                            {/* INGRESOS */}

                            <tr>

                                <td>
                                    💰 Dinero recibido
                                </td>

                                <td>
                                    $
                                    {ingresos.toLocaleString("es-CO")}
                                </td>

                            </tr>


                            {/* PENDIENTE */}

                            <tr>

                                <td>
                                    ⏳ Pendiente por cobrar
                                </td>

                                <td>
                                    $
                                    {dineroPendiente.toLocaleString("es-CO")}
                                </td>

                            </tr>


                            {/* PAGOS */}

                            <tr>

                                <td>
                                    💳 Pagos registrados
                                </td>

                                <td>
                                    {totalPagos}
                                </td>

                            </tr>

                        </tbody>

                    </table>

                </div>

            </section>

        </main>

    );
}

export default Reportes;