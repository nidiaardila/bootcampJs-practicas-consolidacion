// Archivo: services.js

// services.js

const BASE_URL = 'https://swapi.dev/api/people';

// Función para obtener los datos del personaje desde la API
export async function fetchCharacter(id) {
    const response = await fetch(`${BASE_URL}/${id}/`);
    if (!response.ok) {
        throw new Error(`Error fetching character with ID ${id}`);
    }
    return await response.json();
}
