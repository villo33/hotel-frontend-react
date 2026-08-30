import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Recuperar from "./pages/Recuperar";

import Calendario from "./pages/Calendario";
import Inicio from "./pages/Inicio";
import Reservas from "./pages/Reservas";
import Habitaciones from "./pages/Habitaciones";
import Pagos from "./pages/Pagos";
import Reportes from "./pages/Reportes";


function App() {

  // ==========================================
  // SESIÓN SUPABASE
  // ==========================================

  const [logueado, setLogueado] = useState(false);
  const [cargando, setCargando] = useState(true);


  useEffect(() => {

    async function comprobarSesion() {

      const {
        data: { session }
      } = await supabase.auth.getSession();

      setLogueado(!!session);
      setCargando(false);

    }

    comprobarSesion();


    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {

        setLogueado(!!session);

      }
    );


    return () => {

      subscription.unsubscribe();

    };

  }, []);


  // ==========================================
  // RESERVAS
  // ==========================================

  const [reservas, setReservas] = useState([]);
  const [reservaEditar, setReservaEditar] = useState(null);


  // ==========================================
  // CARGAR RESERVAS
  // ==========================================

  useEffect(() => {

    async function cargarReservas() {

      if (!logueado) {
        return;
      }

      const {
        data,
        error
      } = await supabase
        .from("reservas")
        .select("*")
        .order("created_at", {
          ascending: false
        });


      if (error) {

        console.error(
          "Error cargando reservas:",
          error
        );

        return;

      }


      const reservasFormateadas = data.map(
        reserva => ({

          id:
            reserva.id,

          cliente:
            reserva.cliente,

          habitacion:
            reserva.habitacion,

          entrada:
            reserva.entrada,

          salida:
            reserva.salida,

          noches:
            reserva.noches,

          // Se mantienen ambos nombres
          // para que funcionen Reservas y Calendario
          precio:
            Number(reserva.precio_noche),

          precioNoche:
            Number(reserva.precio_noche),

          total:
            Number(reserva.total),

          huespedes:
            Number(reserva.huespedes ?? 1),

          estado:
            reserva.estado,

          observaciones:
            reserva.observaciones || ""

        })
      );


      setReservas(reservasFormateadas);

    }


    cargarReservas();

  }, [logueado]);


  // ==========================================
  // AGREGAR RESERVA
  // ==========================================

  async function agregarReserva(reservaNueva) {

    const precio =
      Number(
        reservaNueva.precio ??
        reservaNueva.precioNoche ??
        0
      );

    const noches =
      Number(
        reservaNueva.noches ?? 0
      );

    const total =
      Number(
        reservaNueva.total ??
        (noches * precio)
      );


    const {
      data,
      error
    } = await supabase
      .from("reservas")
      .insert([{

        id:
          reservaNueva.id,

        cliente:
          reservaNueva.cliente,

        habitacion:
          String(reservaNueva.habitacion),

        entrada:
          reservaNueva.entrada,

        salida:
          reservaNueva.salida,

        noches:
          noches,

        precio_noche:
          precio,

        total:
          total,

        estado:
          reservaNueva.estado || "Pendiente"

      }])
      .select()
      .single();


    if (error) {

      console.error(
        "Error guardando reserva:",
        error
      );

      alert(
        "No se pudo guardar la reserva en Supabase."
      );

      return;

    }


    const reservaGuardada = {

      id:
        data.id,

      cliente:
        data.cliente,

      habitacion:
        data.habitacion,

      entrada:
        data.entrada,

      salida:
        data.salida,

      noches:
        data.noches,

      precio:
        Number(data.precio_noche),

      precioNoche:
        Number(data.precio_noche),

      total:
        Number(data.total),

      estado:
        data.estado

    };


    setReservas(prevReservas => [

      reservaGuardada,

      ...prevReservas

    ]);

  }


  // ==========================================
  // ELIMINAR RESERVA
  // ==========================================

  async function eliminarReserva(id) {

    const confirmar =
      window.confirm(
        "¿Está seguro de eliminar esta reserva?"
      );


    if (!confirmar) {
      return;
    }


    const {
      error
    } = await supabase
      .from("reservas")
      .delete()
      .eq("id", id);


    if (error) {

      console.error(
        "Error eliminando reserva:",
        error
      );

      alert(
        "No se pudo eliminar la reserva."
      );

      return;

    }


    setReservas(prevReservas =>
      prevReservas.filter(
        reserva =>
          reserva.id !== id
      )
    );

  }


  // ==========================================
  // EDITAR RESERVA
  // ==========================================

  function editarReserva(reserva) {

    setReservaEditar(reserva);

  }


  // ==========================================
  // ACTUALIZAR RESERVA
  // ==========================================

  async function actualizarReserva(
    reservaActualizada
  ) {

    const precio =
      Number(
        reservaActualizada.precio ??
        reservaActualizada.precioNoche ??
        0
      );

    const noches =
      Number(
        reservaActualizada.noches ?? 0
      );

    const total =
      Number(
        reservaActualizada.total ??
        (noches * precio)
      );


    const {
      data,
      error
    } = await supabase
      .from("reservas")
      .update({

        cliente:
          reservaActualizada.cliente,

        habitacion:
          String(
            reservaActualizada.habitacion
          ),

        entrada:
          reservaActualizada.entrada,

        salida:
          reservaActualizada.salida,

        noches:
          noches,

        precio_noche:
          precio,

        total:
          total,

        estado:
          reservaActualizada.estado ||
          "Reservada"

      })
      .eq(
        "id",
        reservaActualizada.id
      )
      .select()
      .single();


    if (error) {

      console.error(
        "Error actualizando reserva:",
        error
      );

      alert(
        "No se pudo actualizar la reserva."
      );

      return;

    }


    const reservaActualizadaFormateada = {

      id:
        data.id,

      cliente:
        data.cliente,

      habitacion:
        data.habitacion,

      entrada:
        data.entrada,

      salida:
        data.salida,

      noches:
        data.noches,

      precio:
        Number(data.precio_noche),

      precioNoche:
        Number(data.precio_noche),

      total:
        Number(data.total),

      estado:
        data.estado

    };


    setReservas(prevReservas =>
      prevReservas.map(reserva =>
        reserva.id === data.id
          ? reservaActualizadaFormateada
          : reserva
      )
    );


    setReservaEditar(null);

  }


  // ==========================================
  // HABITACIONES
  // ==========================================

  const [
    habitaciones,
    setHabitaciones
  ] = useState([]);

  const [
    habitacionEditar,
    setHabitacionEditar
  ] = useState(null);


  // ==========================================
  // CARGAR HABITACIONES
  // ==========================================

  useEffect(() => {

    async function cargarHabitaciones() {

      if (!logueado) {
        return;
      }


      const {
        data,
        error
      } = await supabase
        .from("habitaciones")
        .select("*")
        .order("numero", {
          ascending: true
        });


      if (error) {

        console.error(
          "Error cargando habitaciones:",
          error
        );

        return;

      }


      const habitacionesFormateadas =
        data.map(habitacion => ({

          id:
            habitacion.id,

          numero:
            habitacion.numero,

          tipo:
            habitacion.tipo,

          precio:
            Number(habitacion.precio),

          estado:
            habitacion.estado

        }));


      setHabitaciones(
        habitacionesFormateadas
      );

    }


    cargarHabitaciones();

  }, [logueado]);


  // ==========================================
  // AGREGAR HABITACIÓN
  // ==========================================

  async function agregarHabitacion(
    habitacionNueva
  ) {

    const {
      data,
      error
    } = await supabase
      .from("habitaciones")
      .insert([{

        id:
          habitacionNueva.id,

        numero:
          habitacionNueva.numero,

        tipo:
          habitacionNueva.tipo,

        precio:
          habitacionNueva.precio,

        estado:
          habitacionNueva.estado

      }])
      .select()
      .single();


    if (error) {

      console.error(
        "Error guardando habitación:",
        error
      );

      alert(
        "No se pudo guardar la habitación en Supabase."
      );

      return;

    }


    const habitacionGuardada = {

      id:
        data.id,

      numero:
        data.numero,

      tipo:
        data.tipo,

      precio:
        Number(data.precio),

      estado:
        data.estado

    };


    setHabitaciones(
      prevHabitaciones => [

        ...prevHabitaciones,

        habitacionGuardada

      ]
    );

  }


  // ==========================================
  // ELIMINAR HABITACIÓN
  // ==========================================

  async function eliminarHabitacion(id) {

    const habitacion =
      habitaciones.find(
        h => h.id === id
      );


    if (!habitacion) {
      return;
    }


    const tieneReserva =
      reservas.some(
        r =>
          String(r.habitacion) ===
          String(habitacion.numero)
      );


    if (tieneReserva) {

      alert(
        "No se puede eliminar esta habitación porque tiene reservas asociadas."
      );

      return;

    }


    const confirmar =
      window.confirm(
        "¿Está seguro de eliminar esta habitación?"
      );


    if (!confirmar) {
      return;
    }


    const {
      error
    } = await supabase
      .from("habitaciones")
      .delete()
      .eq("id", id);


    if (error) {

      console.error(
        "Error eliminando habitación:",
        error
      );

      alert(
        "No se pudo eliminar la habitación."
      );

      return;

    }


    setHabitaciones(
      prevHabitaciones =>
        prevHabitaciones.filter(
          h => h.id !== id
        )
    );

  }


  // ==========================================
  // EDITAR HABITACIÓN
  // ==========================================

  function editarHabitacion(
    habitacion
  ) {

    setHabitacionEditar(
      habitacion
    );

  }


  // ==========================================
  // ACTUALIZAR HABITACIÓN
  // ==========================================

  async function actualizarHabitacion(
    habitacionActualizada
  ) {

    const {
      data,
      error
    } = await supabase
      .from("habitaciones")
      .update({

        numero:
          habitacionActualizada.numero,

        tipo:
          habitacionActualizada.tipo,

        precio:
          habitacionActualizada.precio,

        estado:
          habitacionActualizada.estado

      })
      .eq(
        "id",
        habitacionActualizada.id
      )
      .select()
      .single();


    if (error) {

      console.error(
        "Error actualizando habitación:",
        error
      );

      alert(
        "No se pudo actualizar la habitación."
      );

      return;

    }


    const habitacionFormateada = {

      id:
        data.id,

      numero:
        data.numero,

      tipo:
        data.tipo,

      precio:
        Number(data.precio),

      estado:
        data.estado

    };


    setHabitaciones(
      prevHabitaciones =>
        prevHabitaciones.map(
          habitacion =>
            habitacion.id === data.id
              ? habitacionFormateada
              : habitacion
        )
    );


    setHabitacionEditar(null);

  }


  // ==========================================
  // PAGOS
  // ==========================================

  const [
    pagos,
    setPagos
  ] = useState([]);

  const [
    pagoEditar,
    setPagoEditar
  ] = useState(null);


  // ==========================================
  // CARGAR PAGOS
  // ==========================================

  useEffect(() => {

    async function cargarPagos() {

      if (!logueado) {
        return;
      }


      const {
        data,
        error
      } = await supabase
        .from("pagos")
        .select("*")
        .order("created_at", {
          ascending: false
        });


      if (error) {

        console.error(
          "Error cargando pagos:",
          error
        );

        return;

      }


      const pagosFormateados =
        data.map(pago => ({

          id:
            pago.id,

          reservaId:
            pago.reserva_id,

          cliente:
            pago.cliente,

          habitacion:
            pago.habitacion,

          metodo:
            pago.metodo,

          valor:
            Number(pago.valor),

          estado:
            pago.estado

        }));


      setPagos(
        pagosFormateados
      );

    }


    cargarPagos();

  }, [logueado]);


  // ==========================================
  // AGREGAR PAGO
  // ==========================================

  async function agregarPago(
    pagoNuevo
  ) {

    const {
      data,
      error
    } = await supabase
      .from("pagos")
      .insert([{

        id:
          pagoNuevo.id,

        reserva_id:
          pagoNuevo.reservaId,

        cliente:
          pagoNuevo.cliente,

        habitacion:
          String(pagoNuevo.habitacion),

        metodo:
          pagoNuevo.metodo,

        valor:
          pagoNuevo.valor,

        estado:
          pagoNuevo.estado

      }])
      .select()
      .single();


    if (error) {

      console.error(
        "Error guardando pago:",
        error
      );

      alert(
        "No se pudo guardar el pago en Supabase."
      );

      return;

    }


    const pagoGuardado = {

      id:
        data.id,

      reservaId:
        data.reserva_id,

      cliente:
        data.cliente,

      habitacion:
        data.habitacion,

      metodo:
        data.metodo,

      valor:
        Number(data.valor),

      estado:
        data.estado

    };


    setPagos(
      prevPagos => [

        pagoGuardado,

        ...prevPagos

      ]
    );

  }


  // ==========================================
  // ELIMINAR PAGO
  // ==========================================

  async function eliminarPago(id) {

    const confirmar =
      window.confirm(
        "¿Está seguro de eliminar este pago?"
      );


    if (!confirmar) {
      return;
    }


    const {
      error
    } = await supabase
      .from("pagos")
      .delete()
      .eq("id", id);


    if (error) {

      console.error(
        "Error eliminando pago:",
        error
      );

      alert(
        "No se pudo eliminar el pago."
      );

      return;

    }


    setPagos(
      prevPagos =>
        prevPagos.filter(
          pago => pago.id !== id
        )
    );

  }


  // ==========================================
  // EDITAR PAGO
  // ==========================================

  function editarPago(pago) {

    setPagoEditar(pago);

  }


  // ==========================================
  // ACTUALIZAR PAGO
  // ==========================================

  async function actualizarPago(
    pagoActualizado
  ) {

    const {
      data,
      error
    } = await supabase
      .from("pagos")
      .update({

        reserva_id:
          pagoActualizado.reservaId,

        cliente:
          pagoActualizado.cliente,

        habitacion:
          String(
            pagoActualizado.habitacion
          ),

        metodo:
          pagoActualizado.metodo,

        valor:
          pagoActualizado.valor,

        estado:
          pagoActualizado.estado

      })
      .eq(
        "id",
        pagoActualizado.id
      )
      .select()
      .single();


    if (error) {

      console.error(
        "Error actualizando pago:",
        error
      );

      alert(
        "No se pudo actualizar el pago."
      );

      return;

    }


    const pagoFormateado = {

      id:
        data.id,

      reservaId:
        data.reserva_id,

      cliente:
        data.cliente,

      habitacion:
        data.habitacion,

      metodo:
        data.metodo,

      valor:
        Number(data.valor),

      estado:
        data.estado

    };


    setPagos(
      prevPagos =>
        prevPagos.map(
          pago =>
            pago.id === data.id
              ? pagoFormateado
              : pago
        )
    );


    setPagoEditar(null);

  }


  // ==========================================
  // CERRAR SESIÓN
  // ==========================================

  async function cerrarSesion() {

    await supabase.auth.signOut();

    setLogueado(false);

  }


  // ==========================================
  // CARGANDO
  // ==========================================

  if (cargando) {

    return (

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "18px"
        }}
      >

        Cargando sistema...

      </div>

    );

  }


  // ==========================================
  // RUTAS
  // ==========================================

  return (

    <BrowserRouter>

      {!logueado ? (

        <Routes>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/recuperar"
            element={<Recuperar />}
          />

          <Route
            path="*"
            element={
              <Navigate
                to="/login"
                replace
              />
            }
          />

        </Routes>

      ) : (

        <>

          <Navbar
            cerrarSesion={
              cerrarSesion
            }
          />


          <Routes>

            {/* INICIO */}

            <Route
              path="/"
              element={<Inicio />}
            />


            {/* CALENDARIO */}

            <Route
              path="/calendario"
              element={
                <Calendario

                  reservas={
                    reservas
                  }

                  habitaciones={
                    habitaciones
                  }

                  pagos={
                    pagos
                  }

                  agregarReserva={
                    agregarReserva
                  }

                  agregarPago={
                    agregarPago
                  }

                />
              }
            />


            {/* RESERVAS */}

            <Route
              path="/reservas"
              element={
                <Reservas

                  reservas={
                    reservas
                  }

                  habitaciones={
                    habitaciones
                  }

                  agregarReserva={
                    agregarReserva
                  }

                  eliminarReserva={
                    eliminarReserva
                  }

                  editarReserva={
                    editarReserva
                  }

                  actualizarReserva={
                    actualizarReserva
                  }

                  reservaEditar={
                    reservaEditar
                  }

                />
              }
            />


            {/* HABITACIONES */}

            <Route
              path="/habitaciones"
              element={
                <Habitaciones

                  habitaciones={
                    habitaciones
                  }

                  agregarHabitacion={
                    agregarHabitacion
                  }

                  eliminarHabitacion={
                    eliminarHabitacion
                  }

                  editarHabitacion={
                    editarHabitacion
                  }

                  actualizarHabitacion={
                    actualizarHabitacion
                  }

                  habitacionEditar={
                    habitacionEditar
                  }

                />
              }
            />


            {/* PAGOS */}

            <Route
              path="/pagos"
              element={
                <Pagos

                  pagos={
                    pagos
                  }

                  reservas={
                    reservas
                  }

                  agregarPago={
                    agregarPago
                  }

                  eliminarPago={
                    eliminarPago
                  }

                  editarPago={
                    editarPago
                  }

                  actualizarPago={
                    actualizarPago
                  }

                  pagoEditar={
                    pagoEditar
                  }

                />
              }
            />


            {/* REPORTES */}

            <Route
              path="/reportes"
              element={
                <Reportes

                  reservas={
                    reservas
                  }

                  habitaciones={
                    habitaciones
                  }

                  pagos={
                    pagos
                  }

                />
              }
            />


            {/* RUTA NO ENCONTRADA */}

            <Route
              path="*"
              element={
                <Navigate
                  to="/"
                  replace
                />
              }
            />

          </Routes>

        </>

      )}

    </BrowserRouter>

  );

}


export default App;