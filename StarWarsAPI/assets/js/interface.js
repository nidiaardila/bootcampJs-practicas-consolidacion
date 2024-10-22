// interface.js
import { state } from './state.js';
import { fetchCharacter } from './services.js';
import { createCharacterElement } from './render.js';

// Función para cargar el siguiente personaje usando yield
export function loadCharacter(start, end) {
    const sectionKey = `${start}-${end}`;
    const container = document.getElementById(`characters-${sectionKey}`);

    // Llama al siguiente valor del generador
    const characterId = state[sectionKey].next().value;

    if (characterId) {
        fetchCharacter(characterId)
            .then(character => {
                const characterElement = createCharacterElement(character, sectionKey);
                container.appendChild(characterElement);
            })
            .catch(error => {
                console.error('Error fetching character:', error);
            });
    } else {
        console.log(`No more characters in the range ${sectionKey}`);
    }
}
