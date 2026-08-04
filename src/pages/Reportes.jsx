function Reportes({

    reservas = [],
    habitaciones = [],
    pagos = []

}) {

    const totalReservas = reservas.length;

    const totalHabitaciones = habitaciones.length;

    const totalPagos = pagos.length;

    const ingresos = pagos.reduce(

        (total, pago) => total + Number(pago.valor || 0),

        0

    );

    return (

        <main className="contenedor">

            <h1>Sistema de Gestión Hotelera</h1>

            <h2>📊 Módulo de Reportes</h2>

            <p>

                Panel administrativo con estadísticas generales del hotel.

            </p>

            <div className="estadisticas">

                <div className="card">

                    <h3>Total Reservas</h3>

                    <h1>{totalReservas}</h1>

                </div>

                <div className="card">

                    <h3>Total Habitaciones</h3>

                    <h1>{totalHabitaciones}</h1>

                </div>

                <div className="card">

                    <h3>Total Pagos</h3>

                    <h1>{totalPagos}</h1>

                </div>

                <div className="card">

                    <h3>Ingresos</h3>

                    <h1>${ingresos}</h1>

                </div>

            </div>

            <br />

            <h3>Resumen General</h3>

            <table border="1" width="100%">

                <thead>

                    <tr>

                        <th>Módulo</th>

                        <th>Registros</th>

                    </tr>

                </thead>

                <tbody>

                    <tr>

                        <td>Reservas</td>

                        <td>{totalReservas}</td>

                    </tr>

                    <tr>

                        <td>Habitaciones</td>

                        <td>{totalHabitaciones}</td>

                    </tr>

                    <tr>

                        <td>Pagos</td>

                        <td>{totalPagos}</td>

                    </tr>

                </tbody>

            </table>

        </main>

    );

}

export default Reportes;