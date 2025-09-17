// Servicio para consumir el microservicio de planes

const API_URL = "http://localhost:8081/api/planes"; // Cambia el puerto si es necesario

export async function getPlanes() {
  const token = localStorage.getItem('token');
  const response = await fetch(API_URL, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (!response.ok) throw new Error('Error al obtener planes');
  return await response.json();
}
