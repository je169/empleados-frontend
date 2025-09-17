import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Gestión TIGO
        </Typography>
        <Button color="inherit" component={Link} to="/clientes">Clientes</Button>
        <Button color="inherit" component={Link} to="/planes">Planes</Button>
        <Button color="inherit" component={Link} to="/suscripciones">Suscripciones</Button>
        <Button color="inherit" component={Link} to="/empleados">Empleados</Button>
        <Button color="inherit" onClick={handleLogout}>Cerrar sesión</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
