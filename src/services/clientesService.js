// Servicio para consumir el microservicio de clientes

const API_URL = "http://localhost:8081/api/clientes"; // Cambia el puerto si es necesario

export async function getClientes() {
  const token = localStorage.getItem('token');
  const response = await fetch(API_URL, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (!response.ok) throw new Error('Error al obtener clientes');
  return await response.json();
}
