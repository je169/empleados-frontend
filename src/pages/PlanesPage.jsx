import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getPlanes } from '../services/planesService';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, CircularProgress, Box, TextField, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const PlanesPage = () => {
  // Editar plan en el backend
  const handleEditarPlan = async () => {
    setEditando(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8081/api/planes/${planEdit.idPlan}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(planEdit)
      });
      if (!response.ok) throw new Error('Error al editar plan');
      const actualizado = await response.json();
      setPlanes(planes.map(p => p.idPlan === actualizado.idPlan ? actualizado : p));
      setModalOpen(false);
    } catch (err) {
      setError('No se pudo editar el plan');
    } finally {
      setEditando(false);
    }
  } 

  // Eliminar plan en el backend
  const handleEliminarPlan = async (idPlan) => {
    if (!window.confirm('¿Seguro que deseas eliminar este plan?')) return;
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8081/api/planes/${idPlan}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) throw new Error('Error al eliminar plan');
      setPlanes(planes.filter(p => p.idPlan !== idPlan));
    } catch (err) {
      setError('No se pudo eliminar el plan');
    }
  } 
  // Maneja el cambio de los campos del formulario de edición de plan
  const handleEditChange = (e) => {
    setPlanEdit({ ...planEdit, [e.target.name]: e.target.value });
  };
  // Maneja el cambio de los campos del formulario de nuevo plan
  const handleChange = (e) => {
    setNuevoPlan({ ...nuevoPlan, [e.target.name]: e.target.value });
  };
  const [planes, setPlanes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [nuevoPlan, setNuevoPlan] = useState({ nombrePlan: '', descripcion: '', precio: '', estado: '' });
  const [creando, setCreando] = useState(false);
  const [editando, setEditando] = useState(false);
  const [planEdit, setPlanEdit] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const handleOpenEdit = (plan) => {
    setPlanEdit({ ...plan });
    setModalOpen(true);
  };

  const handleCloseEdit = () => {
    setModalOpen(false);
    setPlanEdit(null);
  };

  const handleCrearPlan = async (e) => {
    e.preventDefault();
    setCreando(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8081/api/planes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(nuevoPlan)
      });
      if (!response.ok) throw new Error('Error al crear plan');
      const planCreado = await response.json();
      setPlanes([...planes, planCreado]);
      setNuevoPlan({ nombrePlan: '', descripcion: '', precio: '', estado: '' });
    } catch (err) {
      setError('No se pudo crear el plan');
    } finally {
      setCreando(false);
    }
  };

  useEffect(() => {
    async function fetchPlanes() {
      try {
        const data = await getPlanes();
        console.log('Respuesta planes:', data);
        // Si la respuesta es un objeto único, lo convertimos en array
        let planesArray = [];
        if (Array.isArray(data)) {
          planesArray = data;
        } else if (data && typeof data === 'object') {
          planesArray = [data];
        }
        // Filtrar planes vacíos
        const planesFiltrados = planesArray.filter(plan =>
          plan.nombrePlan || plan.descripcion || plan.precio || plan.estado
        );
        setPlanes(planesFiltrados);
        setError("");
      } catch (err) {
        console.error('Error al cargar planes:', err);
        setError('Error al cargar planes: ' + (err.message || err));
        setPlanes([]);
      } finally {
        setLoading(false);
      }
    }
    fetchPlanes();
  }, []);

  return (
    <>
      <Navbar />
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', pt: 8, pb: 4 }}>
        <Paper elevation={4} sx={{ p: 4, borderRadius: 4, minWidth: 350, maxWidth: 500, width: '100%', mb: 4 }}>
          <Typography variant="h4" align="center" mb={3} fontWeight={600} color="primary">Gestión de Planes</Typography>
          <Box component="form" onSubmit={handleCrearPlan}>
            <Typography variant="h6" mb={2}>Nuevo Plan</Typography>
            <TextField label="Nombre" name="nombrePlan" value={nuevoPlan.nombrePlan} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Descripción" name="descripcion" value={nuevoPlan.descripcion} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Precio" name="precio" type="number" value={nuevoPlan.precio} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Estado" name="estado" value={nuevoPlan.estado} onChange={handleChange} fullWidth margin="normal" required />
            <Button type="submit" variant="contained" color="primary" disabled={creando} sx={{ mt: 2, width: '100%' }}>
              {creando ? 'Creando...' : 'Crear Plan'}
            </Button>
            {error && <Typography color="error" variant="body2" mt={1}>{error}</Typography>}
          </Box>
        </Paper>
        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}><CircularProgress /></Box>
        ) : error ? (
          <Box display="flex" flexDirection="column" alignItems="center" mt={4}>
            <Typography color="error" align="center" sx={{ mb: 2 }}>{error}</Typography>
            <Typography color="error" align="center" sx={{ mb: 2 }}>Revisa la consola para más detalles.</Typography>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <TableContainer component={Paper} elevation={3} sx={{ maxWidth: 800, width: '100%', borderRadius: 4 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Nombre</TableCell>
                    <TableCell>Descripción</TableCell>
                    <TableCell>Precio</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell>Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {planes.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center">No hay planes disponibles o hubo un error al cargar.</TableCell>
                    </TableRow>
                  ) : (
                    planes.map(plan => (
                      <TableRow key={plan.idPlan} hover>
                        <TableCell>{plan.idPlan}</TableCell>
                        <TableCell>{plan.nombrePlan ?? '-'}</TableCell>
                        <TableCell>{plan.descripcion ?? '-'}</TableCell>
                        <TableCell>{plan.precio ?? '-'}</TableCell>
                        <TableCell>{plan.estado ?? '-'}</TableCell>
                        <TableCell>
                          <IconButton color="primary" onClick={() => handleOpenEdit(plan)}><EditIcon /></IconButton>
                          <IconButton color="error" onClick={() => handleEliminarPlan(plan.idPlan)}><DeleteIcon /></IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                  {/* El modal de edición se mueve fuera del TableBody */}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Box>
      <Dialog open={modalOpen} onClose={handleCloseEdit}>
        <DialogTitle>Editar Plan</DialogTitle>
        <DialogContent>
          <TextField label="Nombre" name="nombrePlan" value={planEdit?.nombrePlan || ''} onChange={handleEditChange} fullWidth margin="normal" />
          <TextField label="Descripción" name="descripcion" value={planEdit?.descripcion || ''} onChange={handleEditChange} fullWidth margin="normal" />
          <TextField label="Precio" name="precio" type="number" value={planEdit?.precio || ''} onChange={handleEditChange} fullWidth margin="normal" />
          <TextField label="Estado" name="estado" value={planEdit?.estado || ''} onChange={handleEditChange} fullWidth margin="normal" />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEdit}>Cancelar</Button>
          <Button onClick={handleEditarPlan} variant="contained" color="primary" disabled={editando}>
            {editando ? 'Guardando...' : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PlanesPage;
