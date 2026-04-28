import { useState } from "react";
import "./lista_productos.css";

export const ListaProductos = () => {
  const SERVICIOS = [
    { id: "ST-01", plan: "Plan Básico (HD)", mensualidad: 16900 },
    { id: "ST-02", plan: "Plan Estándar (4K)", mensualidad: 26900 },
    { id: "ST-03", plan: "Módulo Deportes Premium", mensualidad: 15000 },
    { id: "ST-04", plan: "Acceso Cine de Alquiler", mensualidad: 12500 },
  ];

  const [seleccionados, setSeleccionados] = useState([]);
  const [mostrarLista, setMostrarLista] = useState(false);

  const agregarPlan = (plan) => {
    const existe = seleccionados.find((item) => item.id === plan.id);

    if (!existe) {
      setSeleccionados([...seleccionados, plan]);
    }
  };

  const eliminarPlan = (id) => {
    const nuevaLista = seleccionados.filter((item) => item.id !== id);
    setSeleccionados(nuevaLista);
  };

  const total = seleccionados.reduce((acc, item) => acc + item.mensualidad, 0);

  return (
    <main>
      <h1>Stream Master</h1>

      <section className="card-servicios">
        {SERVICIOS.map((servicio) => (
          <div className="tarjetas" key={servicio.id}>
            <h2>{servicio.plan}</h2>
            <span>${servicio.mensualidad}</span>
            <button
              className="agregar-subscripcion"
              onClick={() => agregarPlan(servicio)}
            >
              Agregar Suscripción
            </button>
          </div>
        ))}
      </section>

      <button
        className="btn-suscripciones"
        onClick={() => setMostrarLista(!mostrarLista)}
      >
        {mostrarLista ? "Ocultar suscripciones" : "Ver suscripciones"}
      </button>
      {mostrarLista && (
        <section className="suscripciones">
          <h2>Lista de Suscripción</h2>

          {seleccionados.length === 0 ? (
            <p>No hay planes seleccionados</p>
          ) : (
            seleccionados.map((item) => (
              <div key={item.id}>
                <span className="info-plan">
                  {item.plan} - ${item.mensualidad}
                </span>
                <button className="btn-quitar-seleccion" onClick={() => eliminarPlan(item.id)}> Eliminar </button>
              </div>
            ))
        )}
        <h3>Total mensual: ${total}</h3>
        </section>
      )}
    </main>
  );
};
