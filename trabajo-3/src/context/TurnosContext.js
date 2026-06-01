import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from 'react';
import {
  turnosReducer,
  ESTADO_INICIAL,
  ACCIONES,
  filtrarTurnos,
} from '../reducer/turnosReducer';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/turnos';

/** 1️⃣ createContext — crea el “canal” de datos compartidos */
export const TurnosContext = createContext(null);

const TURNOS_DEMO = [
  {
    _id: 'demo-1',
    nombre: 'María García',
    servicio: 'Coloración',
    fecha: '2026-05-25',
    hora: '10:00',
    estado: 'confirmado',
  },
  {
    _id: 'demo-2',
    nombre: 'Lucía Fernández',
    servicio: 'Brushing',
    fecha: '2026-05-25',
    hora: '11:30',
    estado: 'pendiente',
  },
];

export function TurnosProvider({ children }) {
  const [state, dispatch] = useReducer(turnosReducer, ESTADO_INICIAL);

  const cargarTurnos = useCallback(async () => {
    dispatch({ type: ACCIONES.SET_LOADING, payload: true });
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('API no disponible');
      const data = await res.json();
      dispatch({ type: ACCIONES.SET_TURNOS, payload: data });
      dispatch({ type: ACCIONES.SET_ERROR, payload: null });
    } catch {
      dispatch({ type: ACCIONES.SET_TURNOS, payload: TURNOS_DEMO });
      dispatch({
        type: ACCIONES.SET_ERROR,
        payload:
          'Modo demo: sin backend activo. Los cambios se guardan en memoria con useReducer.',
      });
    } finally {
      dispatch({ type: ACCIONES.SET_LOADING, payload: false });
    }
  }, []);

  useEffect(() => {
    cargarTurnos();
  }, [cargarTurnos]);

  const guardarTurno = async (e) => {
    e.preventDefault();
    const { form, turnoEditando } = state;

    try {
      if (turnoEditando) {
        const res = await fetch(`${API_URL}/${turnoEditando._id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          const actualizado = await res.json();
          dispatch({ type: ACCIONES.EDITAR, payload: actualizado });
        } else {
          dispatch({
            type: ACCIONES.EDITAR,
            payload: { ...form, _id: turnoEditando._id },
          });
        }
      } else {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          const creado = await res.json();
          dispatch({ type: ACCIONES.AGREGAR, payload: creado });
        } else {
          dispatch({ type: ACCIONES.AGREGAR, payload: form });
        }
      }
    } catch {
      if (turnoEditando) {
        dispatch({
          type: ACCIONES.EDITAR,
          payload: { ...form, _id: turnoEditando._id },
        });
      } else {
        dispatch({ type: ACCIONES.AGREGAR, payload: form });
      }
    }
  };

  const eliminarTurno = async (id) => {
    if (!window.confirm('¿Eliminar este turno?')) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    } catch {
      /* modo local */
    }
    dispatch({ type: ACCIONES.ELIMINAR, payload: id });
  };

  const turnosVisibles = filtrarTurnos(
    state.turnos,
    state.busqueda,
    state.filtroEstado
  );

  const value = {
    state,
    dispatch,
    turnosVisibles,
    guardarTurno,
    eliminarTurno,
    cargarTurnos,
    acciones: ACCIONES,
  };

  /** 2️⃣ Provider — envuelve la app y entrega state + dispatch a todos los hijos */
  return (
    <TurnosContext.Provider value={value}>{children}</TurnosContext.Provider>
  );
}

/** 3️⃣ useContext — hook personalizado para consumir el contexto */
export function useTurnos() {
  const ctx = useContext(TurnosContext);
  if (!ctx) {
    throw new Error('useTurnos debe usarse dentro de <TurnosProvider>');
  }
  return ctx;
}
