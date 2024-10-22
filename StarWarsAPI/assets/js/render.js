// render.js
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
