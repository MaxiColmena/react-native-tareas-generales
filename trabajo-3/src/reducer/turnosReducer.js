export const FORM_INICIAL = {
  nombre: '',
  servicio: '',
  fecha: '',
  hora: '',
  estado: 'pendiente',
};

export const ESTADO_INICIAL = {
  turnos: [],
  loading: false,
  error: null,
  busqueda: '',
  filtroEstado: '',
  form: { ...FORM_INICIAL },
  turnoEditando: null,
};

export const ACCIONES = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_TURNOS: 'SET_TURNOS',
  AGREGAR: 'AGREGAR',
  EDITAR: 'EDITAR',
  ELIMINAR: 'ELIMINAR',
  SET_BUSQUEDA: 'SET_BUSQUEDA',
  SET_FILTRO_ESTADO: 'SET_FILTRO_ESTADO',
  SET_FORM: 'SET_FORM',
  SET_EDITANDO: 'SET_EDITANDO',
  RESET_FORM: 'RESET_FORM',
};

function nuevoId() {
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function turnosReducer(state, action) {
  switch (action.type) {
    case ACCIONES.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACCIONES.SET_ERROR:
      return { ...state, error: action.payload };

    case ACCIONES.SET_TURNOS:
      return { ...state, turnos: action.payload, error: null };

    case ACCIONES.AGREGAR: {
      const turno = {
        _id: action.payload._id || nuevoId(),
        ...action.payload,
      };
      return {
        ...state,
        turnos: [...state.turnos, turno],
        form: { ...FORM_INICIAL },
        turnoEditando: null,
        error: null,
      };
    }

    case ACCIONES.EDITAR:
      return {
        ...state,
        turnos: state.turnos.map((t) =>
          t._id === action.payload._id ? { ...t, ...action.payload } : t
        ),
        form: { ...FORM_INICIAL },
        turnoEditando: null,
        error: null,
      };

    case ACCIONES.ELIMINAR:
      return {
        ...state,
        turnos: state.turnos.filter((t) => t._id !== action.payload),
        error: null,
      };

    case ACCIONES.SET_BUSQUEDA:
      return { ...state, busqueda: action.payload };

    case ACCIONES.SET_FILTRO_ESTADO:
      return { ...state, filtroEstado: action.payload };

    case ACCIONES.SET_FORM:
      return { ...state, form: { ...state.form, ...action.payload } };

    case ACCIONES.SET_EDITANDO:
      return {
        ...state,
        turnoEditando: action.payload,
        form: action.payload
          ? {
              nombre: action.payload.nombre,
              servicio: action.payload.servicio,
              fecha: action.payload.fecha,
              hora: action.payload.hora,
              estado: action.payload.estado,
            }
          : { ...FORM_INICIAL },
      };

    case ACCIONES.RESET_FORM:
      return { ...state, form: { ...FORM_INICIAL }, turnoEditando: null };

    default:
      return state;
  }
}

export function filtrarTurnos(turnos, busqueda, filtroEstado) {
  return turnos.filter((t) => {
    const coincideNombre = t.nombre
      .toLowerCase()
      .includes(busqueda.trim().toLowerCase());
    const coincideEstado = !filtroEstado || t.estado === filtroEstado;
    return coincideNombre && coincideEstado;
  });
}
