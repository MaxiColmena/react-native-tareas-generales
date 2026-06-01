# Empoderadas — Trabajo Práctico 3

## Descripción del proyecto

Esta aplicación es un sistema de gestión de turnos para una peluquería. Permite agregar, editar, eliminar y filtrar turnos con un enfoque didáctico en el uso de React Context API y `useReducer` para el manejo global del estado.

El trabajo está realizado a nombre de **Colman Máximo**.

## Qué hace la aplicación

- Muestra una lista de turnos disponibles.
- Permite completar un formulario para crear nuevos turnos.
- Permite editar turnos existentes.
- Permite eliminar turnos.
- Incluye filtros para buscar turnos por nombre o servicio.
- Incluye un panel educativo que explica cómo funciona Context API en la aplicación.

## Funciones y hooks usados

La aplicación usa principalmente los siguientes hooks y funciones de React:

- `createContext` en `src/context/TurnosContext.js`
  - Define el contexto donde se comparte el estado de los turnos.
- `TurnosProvider` en `src/context/TurnosContext.js`
  - Envuelve la aplicación y provee el estado global.
- `useContext` mediante el hook `useTurnos()` en `src/context/TurnosContext.js`
  - Permite a los componentes acceder al estado y al `dispatch`.
- `useReducer` en `src/reducer/turnosReducer.js`
  - Maneja las acciones y la lógica de actualización del estado.
- `dispatch` de acciones como `AGREGAR`, `EDITAR` y `ELIMINAR`
  - Permite modificar el estado de forma predecible.

## Estructura principal del proyecto

- `src/context/TurnosContext.js`
  - Define el contexto, el provider y el hook `useTurnos()`.
- `src/reducer/turnosReducer.js`
  - Contiene el reducer y los tipos de acciones.
- `src/components/TurnoForm.jsx`
  - Formulario para agregar y editar turnos.
- `src/components/TurnoLista.jsx`
  - Muestra los turnos registrados.
- `src/components/TurnoFiltros.jsx`
  - Permite filtrar la lista de turnos.
- `src/components/MapaContext.jsx`
  - Visualiza en la interfaz cómo se usan `createContext`, `Provider` y `useContext`.
- `src/App.js`
  - Envuelve la aplicación con `TurnosProvider` y arma el layout principal.

## Cómo clonar el proyecto

Desde la terminal, ejecutar:

```bash
git clone <URL_DEL_REPOSITORIO> trabajo-3
cd trabajo-3
```

> Reemplaza `<URL_DEL_REPOSITORIO>` con la URL real del repositorio si la tenés.

## Cómo instalar dependencias y ejecutar

Dentro de la carpeta del proyecto:

```bash
npm install
npm start
```

Luego abrir en el navegador:

- `http://localhost:3000`

## Notas adicionales

- El proyecto está creado con React y usa la estructura estándar de `create-react-app`.
- Si no se dispone de un backend externo, la aplicación funciona en modo local con datos en memoria.

## Autor

- Colman Máximo

