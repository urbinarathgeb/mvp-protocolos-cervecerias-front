import { useState, useEffect } from 'react';
import { Title, Container, Text, Button } from '@mantine/core';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const [userName, setUserName] = useState('...'); // Estado inicial
  const [userRole, setUserRole] = useState(''); // Estado inicial
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem('authToken');

      if (!token) {
        // Si no hay token, redirigir al login (aunque ProtectedRoute ya debería hacerlo)
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('http://localhost:3000/user', {
          headers: {
            // Enviamos el Token para que el backend nos identifique
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUserName(data.name); // <--- Guardamos el nombre dinámico
          setUserRole(data.role); // <--- Guardamos el rol dinámico
        } else {
          // Manejar error (ej. token expirado o inválido)
          console.error('Error al obtener datos del usuario:', response.status);
        }
      } catch (error) {
        console.error('Error de conexión:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []); // Se ejecuta solo una vez al montar el componente

  const navigate = useNavigate();

  const handleLogout = () => {
    // Eliminar el token de sesión
    localStorage.removeItem('authToken');
    // Redirigir al login
    navigate('/login');
  };

  // return (
  //   <Container size="md" mt="xl">
  //     <Title order={1}>Bienvenido, {userName}!</Title>
  //     <Text mt="md">
  //       Has iniciado sesión exitosamente. Aquí es donde irá la lógica para crear
  //       y ver protocolos.
  //     </Text>
  //     <Button color="red" mt="lg" onClick={handleLogout}>
  //       Cerrar Sesión
  //     </Button>
  //   </Container>
  // );
  // 💡 Renderizado condicional
  if (loading) {
    return (
      <Container mt="xl">
        <Text>Cargando datos...</Text>
      </Container>
    );
  }

  return (
    <Container size="md" mt="xl">
      {/* Usamos el estado 'userName' aquí */}
      <Title order={1}>Bienvenido, {userName}!</Title>
      <Text mt="md">Tu rol es: {userRole}</Text>
      <Button color="red" mt="lg" onClick={handleLogout}>
        Cerrar Sesión
      </Button>
    </Container>
  );
};

export default UserDashboard;
