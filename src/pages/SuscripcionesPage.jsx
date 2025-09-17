import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getSuscripciones, crearSuscripcion } from '../services/suscripcionesService';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, CircularProgress, Box, TextField, Button } from '@mui/material';

const SuscripcionesPage = () => {
  const [suscripciones, setSuscripciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [nuevaSuscripcion, setNuevaSuscripcion] = useState({ clienteId: '', planId: '', fechaInicio: '' });
  const [creando, setCreando] = useState(false);

  useEffect(() => {
    async function fetchSuscripciones() {
      try {
        const data = await getSuscripciones();
        setSuscripciones(data);
      } catch (err) {
        setError('Error al cargar suscripciones');
      } finally {
        setLoading(false);
      }
    }
    fetchSuscripciones();
  }, []);

  const handleChange = (e) => {
    setNuevaSuscripcion({ ...nuevaSuscripcion, [e.target.name]: e.target.value });
  };

  const handleCrearSuscripcion = async (e) => {
    e.preventDefault();
    setCreando(true);
    setError('');
    try {
      const suscripcionCreada = await crearSuscripcion(nuevaSuscripcion);
      setSuscripciones([...suscripciones, suscripcionCreada]);
      setNuevaSuscripcion({ clienteId: '', planId: '', fechaInicio: '' });
    } catch (err) {
      setError('No se pudo crear la suscripción');
    } finally {
      setCreando(false);
    }
  };

  return (
    <>
      <Navbar />
  <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', pt: 8, pb: 4 }}>
        <Paper elevation={4} sx={{ p: 4, borderRadius: 4, minWidth: 350, maxWidth: 500, width: '100%', mb: 4 }}>
          <Typography variant="h4" align="center" mb={3} fontWeight={600} color="primary">Gestión de Suscripciones</Typography>
          <Box component="form" onSubmit={handleCrearSuscripcion}>
            <Typography variant="h6" mb={2}>Nueva Suscripción</Typography>
            <TextField label="ID Cliente" name="clienteId" value={nuevaSuscripcion.clienteId} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="ID Plan" name="planId" value={nuevaSuscripcion.planId} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Fecha Inicio" name="fechaInicio" type="date" value={nuevaSuscripcion.fechaInicio} onChange={handleChange} fullWidth margin="normal" InputLabelProps={{ shrink: true }} required />
            <Button type="submit" variant="contained" color="primary" disabled={creando} sx={{ mt: 2, width: '100%' }}>
              {creando ? 'Creando...' : 'Crear Suscripción'}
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
                  <TableCell>ID Cliente</TableCell>
                  <TableCell>ID Plan</TableCell>
                  <TableCell>Fecha Inicio</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {suscripciones.map(suscripcion => (
                  <TableRow key={suscripcion.idSuscripcion || suscripcion.id} hover>
                    <TableCell>{suscripcion.idSuscripcion || suscripcion.id}</TableCell>
                    <TableCell>{suscripcion.cliente?.idCliente || suscripcion.clienteId || ''}</TableCell>
                    <TableCell>{suscripcion.plan?.idPlan || suscripcion.planId || ''}</TableCell>
                    <TableCell>{suscripcion.fechaInicio}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </>
  );
};

export default SuscripcionesPage;
