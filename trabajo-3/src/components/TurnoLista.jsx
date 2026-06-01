import { useTurnos } from '../context/TurnosContext';
import { ACCIONES } from '../reducer/turnosReducer';

export default function TurnoLista() {
  const { state, turnosVisibles, eliminarTurno, dispatch } = useTurnos();
  const { loading, error } = state;

  return (
    <section
      id="seccion-lista"
      className="card seccion-context"
      data-context="useContext"
    >
      <div className="seccion-etiqueta">
        <span className="pill-usecontext">useContext</span>
        <span className="seccion-nombre">TurnoLista</span>
      </div>
      <h2>Turnos ({turnosVisibles.length})</h2>
      {loading && <p className="loading">Cargando turnos...</p>}
      {error && <p className="aviso-demo">{error}</p>}
      {!loading && turnosVisibles.length === 0 && (
        <p className="empty">No hay turnos con esos filtros</p>
      )}
      <div className="lista">
        {turnosVisibles.map((turno) => (
          <article
            key={turno._id}
            className={`turno-item estado-${turno.estado}`}
          >
            <div className="turno-info">
              <h3>{turno.nombre}</h3>
              <p>{turno.servicio}</p>
              <p>
                {turno.fecha} · {turno.hora}
              </p>
              <span className={`badge ${turno.estado}`}>{turno.estado}</span>
            </div>
            <div className="turno-acciones">
              <button
                type="button"
                className="btn-editar"
                onClick={() =>
                  dispatch({
                    type: ACCIONES.SET_EDITANDO,
                    payload: turno,
                  })
                }
              >
                Editar
              </button>
              <button
                type="button"
                className="btn-eliminar"
                onClick={() => eliminarTurno(turno._id)}
              >
                Eliminar
              </button>
            </div>
          </article>
        ))}
      </div>
      <p className="hint-context">
        Lista desde <code>turnosVisibles</code>. Eliminar dispara la acción{' '}
        <code>ELIMINAR</code> del reducer.
      </p>
    </section>
  );
}
