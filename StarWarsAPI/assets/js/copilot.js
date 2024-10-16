
// const state = {
//     '1-5': {current: 1, end: 5},
//     '6-10': {current: 6, end: 10},
//     '11-15': {current: 11, end: 15}
// };

// function loadCharacter(start, end) {
//     const sectionKey = `${start}-${end}`;
//     const container = document.getElementById(`characters-${sectionKey}`);

//     if (state[sectionKey].current <= state[sectionKey].end) {
//         fetchCharacter(state[sectionKey].current, container, sectionKey);
//         state[sectionKey].current++;
//     } else {
//         console.log(`No more characters in the range ${sectionKey}`);
//     }
// }

// async function fetchCharacter(id, container, sectionKey) {
//     const response = await fetch(`https://swapi.dev/api/people/${id}/`);
//     const character = await response.json();
//     const characterElement = createCharacterElement(character, sectionKey);
//     container.appendChild(characterElement);
// }

// function createCharacterElement(character, sectionKey) {
//     const div = document.createElement('div');
//     div.className = `character character-${sectionKey}`;
//     div.innerHTML = `
//         <h2>${character.name}</h2>
//         <p>Estatura: ${character.height} cm</p>
//         <p>Peso: ${character.mass} kg</p>
//     `;
//     return div;
// }


const state = {
    '1-5': createCharacterGenerator(1, 5),
    '6-10': createCharacterGenerator(6, 10),
    '11-15': createCharacterGenerator(11, 15)
};

// Función generadora que devuelve personajes uno a uno
function* createCharacterGenerator(start, end) {
    for (let i = start; i <= end; i++) {
        yield i;  // Devuelve el siguiente personaje (pausa aquí hasta que se llame de nuevo)
    }
}

// Función para cargar el siguiente personaje usando yield
function loadCharacter(start, end) {
    const sectionKey = `${start}-${end}`;
    const container = document.getElementById(`characters-${sectionKey}`);
    
    // Llama al siguiente valor del generador
    const characterId = state[sectionKey].next().value;
    
    if (characterId) {
        fetchCharacter(characterId, container, sectionKey);
    } else {
        console.log(`No more characters in the range ${sectionKey}`);
    }
}

// Función para obtener los datos del personaje desde la API
async function fetchCharacter(id, container, sectionKey) {
    const response = await fetch(`https://swapi.dev/api/people/${id}/`);
    const character = await response.json();
    const characterElement = createCharacterElement(character, sectionKey);
    container.appendChild(characterElement);
}

// Crea un nuevo elemento HTML para mostrar el personaje
function createCharacterElement(character, sectionKey) {
    const div = document.createElement('div');
    div.className = `character character-${sectionKey}`;
    div.innerHTML = `
        <h2>${character.name}</h2>
        <p>Estatura: ${character.height} cm</p>
        <p>Peso: ${character.mass} kg</p>
    `;
    return div;
}
