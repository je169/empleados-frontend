// Servicio para consumir el microservicio de empleados

const API_URL = "http://localhost:8080/api/empleados"; // Cambia el puerto si es necesario

export async function getEmpleados() {
  const token = localStorage.getItem('token');
  const response = await fetch(API_URL, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (!response.ok) throw new Error('Error al obtener empleados');
  return await response.json();
}

export async function crearEmpleado(empleado) {
  const token = localStorage.getItem('token');
  const response = await fetch(API_URL + '/registro', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(empleado)
  });
  if (!response.ok) throw new Error('Error al crear empleado');
  return await response.json();
}
