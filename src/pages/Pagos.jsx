import PagoForm from "../components/PagoForm";
import PagoTable from "../components/PagoTable";

function Pagos({

    pagos,
    agregarPago,
    eliminarPago,
    editarPago,
    actualizarPago,
    pagoEditar

}) {

    const totalPagos = pagos.length;

    const pagados = pagos.filter(p => p.estado === "Pagado").length;

    const pendientes = pagos.filter(p => p.estado === "Pendiente").length;

    const parciales = pagos.filter(p => p.estado === "Parcial").length;

    return (

        <main className="contenedor">

            <h1>Sistema de Gestión Hotelera</h1>

            <h2>💳 Módulo de Pagos</h2>

            <p>

                Administración de pagos realizados por los huéspedes.

            </p>

            <div className="estadisticas">

                <div className="card">

                    <h3>Total Pagos</h3>

                    <h2>{totalPagos}</h2>

                </div>

                <div className="card">

                    <h3>Pagados</h3>

                    <h2>{pagados}</h2>

                </div>

                <div className="card">

                    <h3>Pendientes</h3>

                    <h2>{pendientes}</h2>

                </div>

                <div className="card">

                    <h3>Parciales</h3>

                    <h2>{parciales}</h2>

                </div>

            </div>

            <PagoForm

                agregarPago={agregarPago}
                actualizarPago={actualizarPago}
                pagoEditar={pagoEditar}

            />

            <br />

            <PagoTable

                pagos={pagos}
                eliminarPago={eliminarPago}
                editarPago={editarPago}

            />

        </main>

    );

}

export default Pagos;