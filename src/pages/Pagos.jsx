import PagoForm from "../components/PagoForm";
import PagoTable from "../components/PagoTable";

function Pagos({
    pagos,
    reservas,
    agregarPago,
    eliminarPago,
    editarPago,
    actualizarPago,
    pagoEditar
}) {

    const totalPagos = pagos.length;

    const pagados = pagos.filter(
        p => p.estado === "Pagado"
    ).length;

    const pendientes = pagos.filter(
        p => p.estado === "Pendiente"
    ).length;

    const parciales = pagos.filter(
        p => p.estado === "Parcial"
    ).length;

    return (

        <main className="contenedor pagos">

            <div className="titulo-modulo">

                <p className="subtitulo-modulo">
                    CASA NOA COLONIAL ROOMS
                </p>

                <h1>Módulo de Pagos</h1>

                <p className="descripcion-modulo">
                    Administración de pagos realizados por los huéspedes.
                </p>

            </div>


            <div className="estadisticas">

                <div className="card pago-card">

                    <div className="icon-pago">
                        💳
                    </div>

                    <h3>Total Pagos</h3>

                    <h2>{totalPagos}</h2>

                    <p>Pagos registrados</p>

                </div>


                <div className="card pago-card">

                    <div className="icon-pago">
                        ✓
                    </div>

                    <h3>Pagados</h3>

                    <h2>{pagados}</h2>

                    <p>Pagos completados</p>

                </div>


                <div className="card pago-card">

                    <div className="icon-pago">
                        ⏳
                    </div>

                    <h3>Pendientes</h3>

                    <h2>{pendientes}</h2>

                    <p>Pagos pendientes</p>

                </div>


                <div className="card pago-card">

                    <div className="icon-pago">
                        ◐
                    </div>

                    <h3>Parciales</h3>

                    <h2>{parciales}</h2>

                    <p>Pagos parciales</p>

                </div>

            </div>


            <section className="formulario-pago">

                <p className="section-title">
                    GESTIÓN DE PAGOS
                </p>

                <PagoForm
                    agregarPago={agregarPago}
                    actualizarPago={actualizarPago}
                    pagoEditar={pagoEditar}
                    reservas={reservas}
                    pagos={pagos}
                />

            </section>


            <section className="listado-pagos">

                <p className="section-title">
                    REGISTROS DEL HOTEL
                </p>

                <PagoTable
                    pagos={pagos}
                    eliminarPago={eliminarPago}
                    editarPago={editarPago}
                />

            </section>

        </main>

    );
}

export default Pagos;