import { useTurnos } from '../context/TurnosContext';
import { ACCIONES } from '../reducer/turnosReducer';

const SERVICIOS = [
  'Corte de puntas',
  'Brushing',
  'Coloración',
  'Balayage',
  'Keratina',
  'Peinado de evento',
  'Tratamiento hidratante',
];

export default function TurnoForm() {
  const { state, dispatch, guardarTurno } = useTurnos();
  const { form, turnoEditando } = state;

  return (
    <section
      id="seccion-formulario"
      className="card seccion-context"
      data-context="useContext"
    >
      <div className="seccion-etiqueta">
        <span className="pill-usecontext">useContext</span>
        <span className="seccion-nombre">TurnoForm</span>
      </div>
      <h2>{turnoEditando ? 'Editar turno' : 'Reservar turno'}</h2>
      <form onSubmit={guardarTurno} className="form">
        <input
          type="text"
          placeholder="Nombre de la clienta"
          value={form.nombre}
          onChange={(e) =>
            dispatch({
              type: ACCIONES.SET_FORM,
              payload: { nombre: e.target.value },
            })
          }
          required
        />
        <select
          value={form.servicio}
          onChange={(e) =>
            dispatch({
              type: ACCIONES.SET_FORM,
              payload: { servicio: e.target.value },
            })
          }
          required
        >
          <option value="">Elegir servicio</option>
          {SERVICIOS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div className="form-row">
          <input
            type="date"
            value={form.fecha}
            onChange={(e) =>
              dispatch({
                type: ACCIONES.SET_FORM,
                payload: { fecha: e.target.value },
              })
            }
            required
          />
          <input
            type="time"
            value={form.hora}
            onChange={(e) =>
              dispatch({
                type: ACCIONES.SET_FORM,
                payload: { hora: e.target.value },
              })
            }
            required
          />
        </div>
        {turnoEditando && (
          <select
            value={form.estado}
            onChange={(e) =>
              dispatch({
                type: ACCIONES.SET_FORM,
                payload: { estado: e.target.value },
              })
            }
          >
            <option value="pendiente">Pendiente</option>
            <option value="confirmado">Confirmado</option>
            <option value="cancelado">Cancelado</option>
          </select>
        )}
        <div className="form-buttons">
          <button type="submit" className="btn-primary">
            {turnoEditando ? 'Guardar cambios' : 'Agregar turno'}
          </button>
          {turnoEditando && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => dispatch({ type: ACCIONES.RESET_FORM })}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
      <p className="hint-context">
        Este formulario lee <code>state.form</code> y dispara{' '}
        <code>AGREGAR</code> o <code>EDITAR</code> en el reducer vía el Provider.
      </p>
    </section>
  );
}
