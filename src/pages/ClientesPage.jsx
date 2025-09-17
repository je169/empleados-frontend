import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getClientes } from '../services/clientesService';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, CircularProgress, Box, TextField, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const ClientesPage = () => {
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [nuevoCliente, setNuevoCliente] = useState({ nombre: '', correo: '', telefono: '' });
  const [creando, setCreando] = useState(false);
  const [editando, setEditando] = useState(false);
  const [clienteEdit, setClienteEdit] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const handleOpenEdit = (cliente) => {
    setClienteEdit({ ...cliente });
    setModalOpen(true);
  };

  const handleCloseEdit = () => {
    setModalOpen(false);
    setClienteEdit(null);
  };

  const handleEditChange = (e) => {
    setClienteEdit({ ...clienteEdit, [e.target.name]: e.target.value });
  };

  const handleEditarCliente = async () => {
    setEditando(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
  const response = await fetch(`http://localhost:8081/api/clientes/${clienteEdit.idCliente}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(clienteEdit)
      });
      if (!response.ok) throw new Error('Error al editar cliente');
      const actualizado = await response.json();
      setClientes(clientes.map(c => c.id === actualizado.id ? actualizado : c));
      handleCloseEdit();
    } catch (err) {
      setError('No se pudo editar el cliente');
    } finally {
      setEditando(false);
    }
  };

  const handleEliminarCliente = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este cliente?')) return;
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8081/api/clientes/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) throw new Error('Error al eliminar cliente');
      setClientes(clientes.filter(c => c.id !== id));
    } catch (err) {
      setError('No se pudo eliminar el cliente');
    }
  };
  const handleChange = (e) => {
    setNuevoCliente({ ...nuevoCliente, [e.target.name]: e.target.value });
  };

  const handleCrearCliente = async (e) => {
    e.preventDefault();
    setCreando(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8081/api/clientes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(nuevoCliente)
      });
      if (!response.ok) throw new Error('Error al crear cliente');
      const clienteCreado = await response.json();
      setClientes([...clientes, clienteCreado]);
      setNuevoCliente({ nombre: '', correo: '', telefono: '' });
    } catch (err) {
      setError('No se pudo crear el cliente');
    } finally {
      setCreando(false);
    }
  };

  useEffect(() => {
    async function fetchClientes() {
      try {
        const data = await getClientes();
        setClientes(data);
      } catch (err) {
        setError('Error al cargar clientes');
      } finally {
        setLoading(false);
      }
    }
    fetchClientes();
  }, []);

  return (
    <>
      <Navbar />
  <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', pt: 8, pb: 4 }}>
        <Paper elevation={4} sx={{ p: 4, borderRadius: 4, minWidth: 350, maxWidth: 500, width: '100%', mb: 4 }}>
          <Typography variant="h4" align="center" mb={3} fontWeight={600} color="primary">Gestión de Clientes</Typography>
          <Box component="form" onSubmit={handleCrearCliente}>
            <Typography variant="h6" mb={2}>Nuevo Cliente</Typography>
            <TextField label="Nombre" name="nombre" value={nuevoCliente.nombre} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Correo" name="correo" type="email" value={nuevoCliente.correo} onChange={handleChange} fullWidth margin="normal" required />
            <TextField label="Teléfono" name="telefono" value={nuevoCliente.telefono} onChange={handleChange} fullWidth margin="normal" required />
            <Button type="submit" variant="contained" color="primary" disabled={creando} sx={{ mt: 2, width: '100%' }}>
              {creando ? 'Creando...' : 'Crear Cliente'}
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
                  <TableCell>Teléfono</TableCell>
                  <TableCell>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {clientes.map(cliente => (
                  <TableRow key={cliente.idCliente} hover>
                    <TableCell>{cliente.idCliente}</TableCell>
                    <TableCell>{cliente.nombre}</TableCell>
                    <TableCell>{cliente.correo}</TableCell>
                    <TableCell>{cliente.telefono}</TableCell>
                    <TableCell>
                      <IconButton color="primary" onClick={() => handleOpenEdit(cliente)}><EditIcon /></IconButton>
                      {/* <IconButton color="error" onClick={() => handleEliminarCliente(cliente.idCliente)}><DeleteIcon /></IconButton> */}
                    </TableCell>
                  </TableRow>
                ))}
                <Dialog open={modalOpen} onClose={handleCloseEdit}>
                  <DialogTitle>Editar Cliente</DialogTitle>
                  <DialogContent>
                    <TextField label="Nombre" name="nombre" value={clienteEdit?.nombre || ''} onChange={handleEditChange} fullWidth margin="normal" />
                    <TextField label="Correo" name="correo" type="email" value={clienteEdit?.correo || ''} onChange={handleEditChange} fullWidth margin="normal" />
                    <TextField label="Teléfono" name="telefono" value={clienteEdit?.telefono || ''} onChange={handleEditChange} fullWidth margin="normal" />
                  </DialogContent>
                  <DialogActions>
                    <Button onClick={handleCloseEdit}>Cancelar</Button>
                    <Button onClick={handleEditarCliente} variant="contained" color="primary" disabled={editando}>
                      {editando ? 'Guardando...' : 'Guardar'}
                    </Button>
                  </DialogActions>
                </Dialog>
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </>
  );
};

export default ClientesPage;
