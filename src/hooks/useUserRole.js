// Hook para obtener el rol del usuario desde el token JWT
import { useMemo } from 'react';
import { jwtDecode } from 'jwt-decode';

export default function useUserRole() {
  return useMemo(() => {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
  const decoded = jwtDecode(token);
      return decoded.rol || null;
    } catch {
      return null;
    }
  }, []);
}
