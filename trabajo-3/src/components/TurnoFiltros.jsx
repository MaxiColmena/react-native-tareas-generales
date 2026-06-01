import { useTurnos } from '../context/TurnosContext';
import { ACCIONES } from '../reducer/turnosReducer';

export default function TurnoFiltros() {
  const { state, dispatch } = useTurnos();

  return (
    <section
      id="seccion-filtros"
      className="card seccion-context"
      data-context="useContext"
    >
      <div className="seccion-etiqueta">
        <span className="pill-usecontext">useContext</span>
        <span className="seccion-nombre">TurnoFiltros</span>
      </div>
      <h2>Buscar y filtrar</h2>
      <div className="filtros">
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={state.busqueda}
          onChange={(e) =>
            dispatch({
              type: ACCIONES.SET_BUSQUEDA,
              payload: e.target.value,
            })
          }
        />
        <select
          value={state.filtroEstado}
          onChange={(e) =>
            dispatch({
              type: ACCIONES.SET_FILTRO_ESTADO,
              payload: e.target.value,
            })
          }
        >
          <option value="">Todos los estados</option>
          <option value="pendiente">Pendiente</option>
          <option value="confirmado">Confirmado</option>
          <option value="cancelado">Cancelado</option>
        </select>
      </div>
      <p className="hint-context">
        Actualiza el estado global con <code>SET_BUSQUEDA</code> y{' '}
        <code>SET_FILTRO_ESTADO</code>; la lista se recalcula con{' '}
        <code>turnosVisibles</code>.
      </p>
    </section>
  );
}
