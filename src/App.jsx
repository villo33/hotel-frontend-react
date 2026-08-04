import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";

import Inicio from "./pages/Inicio";
import Reservas from "./pages/Reservas";
import Habitaciones from "./pages/Habitaciones";
import Pagos from "./pages/Pagos";
import Reportes from "./pages/Reportes";

function App() {

  // ==========================
  // ESTADOS DEL MÓDULO RESERVAS
  // ==========================

  const [reservas, setReservas] = useState([]);
  const [reservaEditar, setReservaEditar] = useState(null);

  // ===============================
  // ESTADOS DEL MÓDULO HABITACIONES
  // ===============================

  const [habitaciones, setHabitaciones] = useState([]);
  const [habitacionEditar, setHabitacionEditar] = useState(null);

  // ==========================
  // ESTADOS DEL MÓDULO PAGOS
  // ==========================

  const [pagos, setPagos] = useState([]);
  const [pagoEditar, setPagoEditar] = useState(null);

  // ==========================
  // FUNCIONES DE RESERVAS
  // ==========================

  function agregarReserva(reservaNueva) {
    setReservas([...reservas, reservaNueva]);
  }

  function eliminarReserva(id) {
    setReservas(reservas.filter(r => r.id !== id));
  }

  function editarReserva(reserva) {
    setReservaEditar(reserva);
  }

  function actualizarReserva(reservaActualizada) {

    const nuevasReservas = reservas.map((r) =>
      r.id === reservaActualizada.id ? reservaActualizada : r
    );

    setReservas(nuevasReservas);
    setReservaEditar(null);
  }

  // =================================
  // FUNCIONES DE HABITACIONES
  // =================================

  function agregarHabitacion(habitacionNueva) {
    setHabitaciones([...habitaciones, habitacionNueva]);
  }

  function eliminarHabitacion(id) {
    setHabitaciones(habitaciones.filter(h => h.id !== id));
  }

  function editarHabitacion(habitacion) {
    setHabitacionEditar(habitacion);
  }

  function actualizarHabitacion(habitacionActualizada) {

    const nuevasHabitaciones = habitaciones.map((h) =>
      h.id === habitacionActualizada.id ? habitacionActualizada : h
    );

    setHabitaciones(nuevasHabitaciones);
    setHabitacionEditar(null);
  }

  // ==========================
  // FUNCIONES DE PAGOS
  // ==========================

  function agregarPago(pagoNuevo) {
    setPagos([...pagos, pagoNuevo]);
  }

  function eliminarPago(id) {
    setPagos(pagos.filter(p => p.id !== id));
  }

  function editarPago(pago) {
    setPagoEditar(pago);
  }

  function actualizarPago(pagoActualizado) {

    const nuevosPagos = pagos.map((p) =>
      p.id === pagoActualizado.id ? pagoActualizado : p
    );

    setPagos(nuevosPagos);
    setPagoEditar(null);
  }

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Inicio />}
        />

        <Route
          path="/reservas"
          element={
            <Reservas
              reservas={reservas}
              agregarReserva={agregarReserva}
              eliminarReserva={eliminarReserva}
              editarReserva={editarReserva}
              actualizarReserva={actualizarReserva}
              reservaEditar={reservaEditar}
            />
          }
        />

        <Route
          path="/habitaciones"
          element={
            <Habitaciones
              habitaciones={habitaciones}
              agregarHabitacion={agregarHabitacion}
              eliminarHabitacion={eliminarHabitacion}
              editarHabitacion={editarHabitacion}
              actualizarHabitacion={actualizarHabitacion}
              habitacionEditar={habitacionEditar}
            />
          }
        />

        <Route
          path="/pagos"
          element={
            <Pagos
              pagos={pagos}
              agregarPago={agregarPago}
              eliminarPago={eliminarPago}
              editarPago={editarPago}
              actualizarPago={actualizarPago}
              pagoEditar={pagoEditar}
            />
          }
        />

              <Route
              path="/reportes"
             element={
             <Reportes
             reservas={reservas}
              habitaciones={habitaciones}
             pagos={pagos}
            />
  }
/>
      </Routes>

    </BrowserRouter>

  );

}

export default App;