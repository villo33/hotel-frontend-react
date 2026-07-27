import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";

import Inicio from "./pages/Inicio";
import Reservas from "./pages/Reservas";
import Habitaciones from "./pages/Habitaciones";
import Pagos from "./pages/Pagos";
import Reportes from "./pages/Reportes";

function App() {

  const [reservas, setReservas] = useState([]);
  const [reservaEditar, setReservaEditar] = useState(null);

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

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Inicio />} />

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

        <Route path="/habitaciones" element={<Habitaciones />} />

        <Route path="/pagos" element={<Pagos />} />

        <Route path="/reportes" element={<Reportes />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;