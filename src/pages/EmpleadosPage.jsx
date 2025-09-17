import React from 'react';
import Navbar from '../components/Navbar';
import useUserRole from '../hooks/useUserRole';
import { Box, Typography, TextField, Button, CircularProgress, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody } from '@mui/material';

function EmpleadosPage() {
  const rol = useUserRole();
  const [empleados, setEmpleados] = React.useState([]);
  const [nuevoEmpleado, setNuevoEmpleado] = React.useState({ nombre: '', correo: '', password: '', rol: '' });
  const [loading, setLoading] = React.useState(true);
  const [creando, setCreando] = React.useState(false);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    fetch('http://localhost:8080/api/empleados', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(res => res.ok ? res.json() : Promise.reject('Error al cargar empleados'))
      .then(data => {
        setEmpleados(data);
        setLoading(false);
      })
      .catch(err => {
        setError(typeof err === 'string' ? err : 'Error al cargar empleados');
        setLoading(false);
      });
  }, []);

  const handleChange = e => {
    setNuevoEmpleado({ ...nuevoEmpleado, [e.target.name]: e.target.value });
  };

  const handleCrearEmpleado = e => {
    e.preventDefault();
    setCreando(true);
    setError('');
    fetch('http://localhost:8080/api/empleados/registro', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(nuevoEmpleado)
    })
      .then(res => res.ok ? res.json() : Promise.reject('No se pudo crear el empleado'))
      .then(data => {
        setEmpleados(prev => [...prev, data]);
        setNuevoEmpleado({ nombre: '', correo: '', password: '', rol: '' });
        setCreando(false);
      })
      .catch(err => {
        setError(typeof err === 'string' ? err : 'No se pudo crear el empleado');
        setCreando(false);
      });
  };
  if (rol !== 'ADMIN') {
    return (
      <>
        <Navbar />
        <Typography variant="h5" align="center" mt={4} color="error">
          Solo los administradores pueden gestionar empleados.
        </Typography>
      </>
    );
  }
  // ...existing code...
  return (
    <>
      <Navbar />
  <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', pt: 8, pb: 4 }}>
        <Paper elevation={4} sx={{ p: 4, borderRadius: 4, minWidth: 350, maxWidth: 500, width: '100%', mb: 4 }}>
          <Typography variant="h4" align="center" mb={3} fontWeight={600} color="primary">Gestión de Empleados</Typography>
          <Box component="form" onSubmit={handleCrearEmpleado}>
            <Typography variant="h6" mb={2}>Nuevo Empleado</Typography>
            <TextField label="Nombre" name="nombre" value={nuevoEmpleado.nombre} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Correo" name="correo" type="email" value={nuevoEmpleado.correo} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Contraseña" name="password" type="password" value={nuevoEmpleado.password} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Rol" name="rol" value={nuevoEmpleado.rol} onChange={handleChange} fullWidth margin="normal" required />
            <Button type="submit" variant="contained" color="primary" disabled={creando} sx={{ mt: 2, width: '100%' }}>
              {creando ? 'Creando...' : 'Crear Empleado'}
            </Button>
            {error && <Typography color="error" variant="body2" mt={1}>{error}</Typography>}
          </Box>
        </Paper>
        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>
        ) : error ? (
          <Typography color="error" align="center">{error}</Typography>
        ) : (
          <TableContainer component={Paper} elevation={3} sx={{ maxWidth: 800, width: '100%', borderRadius: 4 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Nombre</TableCell>
                  <TableCell>Correo</TableCell>
                  <TableCell>Rol</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {empleados.map(empleado => (
                  <TableRow key={empleado.id} hover>
                    <TableCell>{empleado.id}</TableCell>
                    <TableCell>{empleado.nombre}</TableCell>
                    <TableCell>{empleado.correo}</TableCell>
                    <TableCell>{empleado.rol}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
  {/* Tabla duplicada eliminada. La tabla de empleados ya se renderiza arriba. */}
    </>
  );
}
// ...existing code...

export default EmpleadosPage;
