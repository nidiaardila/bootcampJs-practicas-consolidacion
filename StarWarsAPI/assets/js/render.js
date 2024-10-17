
// render.js

// Crea un nuevo elemento HTML para mostrar el personaje
export function createCharacterElement(character, sectionKey) {
    const div = document.createElement('div');
    div.className = `character character-${sectionKey}`;
    div.innerHTML = `
        <h3>${character.name}</h3>
        <p>Estatura: ${character.height} cm</p>
        <p>Peso: ${character.mass} kg</p>
    `;
    return div;
}
