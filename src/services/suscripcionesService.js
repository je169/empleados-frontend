// Servicio para consumir el microservicio de suscripciones

const API_URL = "http://localhost:8081/api/suscripciones"; // Cambia el puerto si es necesario

export async function getSuscripciones() {
  const token = localStorage.getItem('token');
  const response = await fetch(API_URL, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (!response.ok) throw new Error('Error al obtener suscripciones');
  return await response.json();
}

export async function crearSuscripcion(suscripcion) {
  const token = localStorage.getItem('token');
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(suscripcion)
  });
  if (!response.ok) throw new Error('Error al crear suscripción');
  return await response.json();
}
