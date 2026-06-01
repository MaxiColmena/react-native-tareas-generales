import { TurnosProvider } from './context/TurnosContext';
import Header from './components/Header';
import MapaContext from './components/MapaContext';
import TurnoForm from './components/TurnoForm';
import TurnoFiltros from './components/TurnoFiltros';
import TurnoLista from './components/TurnoLista';
import './App.css';

function AppContent() {
  return (
    <div className="app">
      <Header />
      <main className="container">
        <MapaContext />
        <div className="layout-turnos">
          <div className="columna-izq">
            <TurnoForm />
            <TurnoFiltros />
          </div>
          <div className="columna-der">
            <TurnoLista />
          </div>
        </div>
      </main>
      <footer className="footer">
        <p>
          TP3 — Context API + useReducer · Instituto Politécnico Formosa 2026
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <TurnosProvider>
      <div className="provider-badge" title="TurnosProvider envuelve toda la app">
        <span className="pill-provider">Provider</span>
        Estado global activo
      </div>
      <AppContent />
    </TurnosProvider>
  );
}
