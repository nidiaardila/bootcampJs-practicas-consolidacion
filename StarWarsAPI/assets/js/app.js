
const state = {
    '1-5': createCharacterGenerator(1, 5),
    '6-10': createCharacterGenerator(6, 10),
    '11-15': createCharacterGenerator(11, 15)
};

// Función generadora devuelve personajes uno a uno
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
    }else {
        Swal.fire({
            title: `¡No mas personajes hay en la seccion  ${sectionKey}! Hmmm.`,
            icon: 'info',
            confirmButtonText: 'Ok',
            customClass: {
                popup: 'yoda-alert'
            }
        });
    }
}

// Función para obtener los datos del personaje de la API
const BASE_URL = 'https://swapi.dev/api/people';

async function fetchCharacter(id, container, sectionKey) {
    const response = await fetch(`${BASE_URL}/${id}/`);
    const character = await response.json();
    const characterElement = createCharacterElement(character, sectionKey);
    container.appendChild(characterElement);
}

// Funcion para crear un nuevo elemento HTML para mostrar el personaje
function createCharacterElement(character, sectionKey) {
    const div = document.createElement('div');
    div.className = `character character-${sectionKey}`;
    div.innerHTML = `
        <h4>${character.name}</h4>
        <p>Estatura: ${character.height} cm.  Peso: ${character.mass} kg</p>
    `;
    return div;
}
