import { useState } from 'react';

const PASOS = [
  {
    id: 'createContext',
    numero: '1',
    titulo: 'createContext',
    archivo: 'src/context/TurnosContext.js',
    color: '#b76e79',
    descripcion:
      'Crea el objeto TurnosContext: un “canal” vacío donde más tarde circularán turnos, formulario y funciones.',
    codigo: 'export const TurnosContext = createContext(null);',
  },
  {
    id: 'provider',
    numero: '2',
    titulo: 'Provider',
    archivo: 'TurnosProvider → envuelve App',
    color: '#9b6b8a',
    descripcion:
      'TurnosProvider usa useReducer y envuelve toda la app. Todo componente hijo puede leer el estado sin pasar props.',
    codigo: '<TurnosContext.Provider value={value}>{children}</TurnosContext.Provider>',
  },
  {
    id: 'useContext',
    numero: '3',
    titulo: 'useContext',
    archivo: 'hook useTurnos()',
    color: '#7d5a6a',
    descripcion:
      'Los componentes llaman useTurnos() (que internamente usa useContext) para leer state y dispatch sin prop drilling.',
    codigo: 'const ctx = useContext(TurnosContext);',
  },
];

const CONSUMIDORES = [
  {
    id: 'formulario',
    nombre: 'TurnoForm',
    usa: 'useTurnos → state.form, guardarTurno, dispatch',
    seccion: 'seccion-formulario',
  },
  {
    id: 'filtros',
    nombre: 'TurnoFiltros',
    usa: 'useTurnos → busqueda, filtroEstado, dispatch',
    seccion: 'seccion-filtros',
  },
  {
    id: 'lista',
    nombre: 'TurnoLista',
    usa: 'useTurnos → turnosVisibles, eliminarTurno',
    seccion: 'seccion-lista',
  },
];

export default function MapaContext() {
  const [pasoActivo, setPasoActivo] = useState('createContext');

  const irASeccion = (seccionId) => {
    document
      .querySelectorAll('.seccion-context')
      .forEach((el) => el.classList.remove('resaltada'));
    const el = document.getElementById(seccionId);
    if (el) {
      el.classList.add('resaltada');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => el.classList.remove('resaltada'), 2800);
    }
  };

  return (
    <section className="card mapa-context" aria-label="Mapa educativo Context API">
      <div className="mapa-header">
        <h2>Mapa de Context API en esta página</h2>
        <p>
          Tocá cada paso para ver qué hace. Los componentes marcados con{' '}
          <span className="pill-usecontext">useContext</span> consumen el estado global.
        </p>
      </div>

      <div className="mapa-flujo">
        {PASOS.map((paso, i) => (
          <div key={paso.id} className="mapa-flujo-item">
            <button
              type="button"
              className={`mapa-paso ${pasoActivo === paso.id ? 'activo' : ''}`}
              style={{ '--paso-color': paso.color }}
              onClick={() => setPasoActivo(paso.id)}
            >
              <span className="mapa-numero">{paso.numero}</span>
              <span className="mapa-titulo">{paso.titulo}</span>
            </button>
            {i < PASOS.length - 1 && <span className="mapa-flecha" aria-hidden>→</span>}
          </div>
        ))}
      </div>

      {PASOS.filter((p) => p.id === pasoActivo).map((paso) => (
        <div key={paso.id} className="mapa-detalle" style={{ borderColor: paso.color }}>
          <p className="mapa-archivo">{paso.archivo}</p>
          <p>{paso.descripcion}</p>
          <pre className="mapa-codigo"><code>{paso.codigo}</code></pre>
        </div>
      ))}

      <div className="mapa-reducer">
        <h3>useReducer (acciones del TP3)</h3>
        <ul>
          <li>
            <strong>AGREGAR</strong> — nuevo turno
          </li>
          <li>
            <strong>EDITAR</strong> — actualizar turno existente
          </li>
          <li>
            <strong>ELIMINAR</strong> — quitar turno de la lista
          </li>
        </ul>
        <p className="mapa-nota">
          El Provider combina <code>useReducer</code> + <code>Provider</code>: el reducer
          modifica el estado y el Provider lo comparte.
        </p>
      </div>

      <div className="mapa-consumidores">
        <h3>¿Quién usa useContext aquí?</h3>
        <div className="mapa-consumidores-grid">
          {CONSUMIDORES.map((c) => (
            <button
              key={c.id}
              type="button"
              className="mapa-consumidor-btn"
              onClick={() => irASeccion(c.seccion)}
            >
              <span className="pill-usecontext">useContext</span>
              <strong>{c.nombre}</strong>
              <small>{c.usa}</small>
            </button>
          ))}
        </div>
      </div>

    </section>
  );
}
