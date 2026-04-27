// Estado inicial de la aplicación
export const appInitialState = {
    elementos: [],           // Lista de elementos (cada elemento tiene al menos un 'id')
    elementoEditando: null, // Elemento que se está editando actualmente (o null si no hay)
};

// Reducer: función pura que recibe el estado actual y una acción, y devuelve el nuevo estado
export const appReducer = (state, action) => {
    // Según el tipo de acción, se aplica una transformación diferente al estado
    switch (action.type) {

        // Acción: AGREGAR_ELEMENTO
        // Se espera que action.payload contenga el nuevo elemento a agregar
        case 'AGREGAR_ELEMENTO':
            return {
                ...state,                              // Mantener el resto del estado (como elementoEditando)
                elementos: [...state.elementos, action.payload], // Añadir el nuevo elemento al final del array
            };

        // Acción: EDITAR_ELEMENTO
        // action.payload debe ser el elemento ya actualizado (con el mismo id que el original)
        case 'EDITAR_ELEMENTO':
            return {
                ...state,
                // Recorrer el array de elementos: si el id coincide, reemplazar por el payload; si no, dejar el original
                elementos: state.elementos.map((item) =>
                    item.id === action.payload.id ? action.payload : item
                ),
                elementoEditando: null, // Al terminar la edición, limpiamos el elemento en edición
            };

        // Acción: ELIMINAR_ELEMENTO
        // action.payload debe contener el id del elemento a eliminar
        case 'ELIMINAR_ELEMENTO':
            return {
                ...state,
                // Filtrar: se quedan todos los elementos cuyo id sea diferente al indicado
                elementos: state.elementos.filter((item) => item.id !== action.payload),
            };

        // Acción: SELECCIONAR_ELEMENTO_EDITAR
        // Se guarda en el estado el elemento que vamos a editar (action.payload es el elemento completo)
        case 'SELECCIONAR_ELEMENTO_EDITAR':
            return {
                ...state,
                elementoEditando: action.payload,
            };

        // Acción: LIMPIAR_ELEMENTO_EDITANDO
        // Cancela la edición actual sin guardar cambios
        case 'LIMPIAR_ELEMENTO_EDITANDO':
            return {
                ...state,
                elementoEditando: null,
            };

        // Si la acción no es reconocida, devolver el estado actual sin cambios
        default:
            return state;
    }
};