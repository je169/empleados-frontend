// Servicio para autenticación con el microservicio de empleados/autenticación

const API_URL = "http://localhost:8080/api/auth/login"; // Cambia el puerto si es necesario

export async function login(correo, contrasena) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ correo, contrasena })
    });
    if (!response.ok) {
      throw new Error("Credenciales inválidas");
    }
    const data = await response.json();
    return data.token;
  } catch (error) {
    throw error;
  }
}
