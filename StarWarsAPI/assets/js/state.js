// state.js

// Estado de los personajes por rango
export const state = {
    '1-5': createCharacterGenerator(1, 5),
    '6-10': createCharacterGenerator(6, 10),
    '11-15': createCharacterGenerator(11, 15)
};

// Función generadora que devuelve personajes uno a uno
export function* createCharacterGenerator(start, end) {
    for (let i = start; i <= end; i++) {
        yield i;  // Devuelve el siguiente personaje
    }
}
