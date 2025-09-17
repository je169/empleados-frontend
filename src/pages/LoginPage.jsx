import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';

const LoginPage = () => {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const token = await login(correo, contrasena);
      localStorage.setItem('token', token);
      navigate('/clientes'); // Redirige al panel principal tras login
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
      sx={{ width: '100vw', height: '100vh', p: 0, m: 0 }}
    >
      <Paper
        elevation={3}
        sx={{
          p: { xs: 2, sm: 4 },
          width: { xs: '90vw', sm: 400 },
          maxWidth: 400,
          mx: 'auto',
          boxShadow: 3,
          borderRadius: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography variant="h4" mb={3} align="center">Iniciar Sesión</Typography>
        <form onSubmit={handleLogin} style={{ width: '100%' }}>
          <TextField
            label="Correo"
            type="email"
            fullWidth
            margin="normal"
            value={correo}
            onChange={e => setCorreo(e.target.value)}
            required
          />
          <TextField
            label="Contraseña"
            type="password"
            fullWidth
            margin="normal"
            value={contrasena}
            onChange={e => setContrasena(e.target.value)}
            required
          />
          {error && <Typography color="error" variant="body2" align="center" mt={2}>{error}</Typography>}
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 3, py: 1.5, fontWeight: 'bold', fontSize: 16 }}>
            ENTRAR
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default LoginPage;
