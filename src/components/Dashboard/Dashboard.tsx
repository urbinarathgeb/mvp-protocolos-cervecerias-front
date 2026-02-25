import { useState, useEffect } from 'react';
import { Container, Text, Loader, Center } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import AdminDashboard from './AdminDashboard';
import UserDashboard from './UserDashboard';

const Dashboard = () => {
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem('authToken');

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/user`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUserName(data.brewery_email);
          setUserRole(data.role);
        } else {
          console.error('Error al obtener datos del usuario:', response.status);
          // Opcional: manejar redirección si el token es inválido
        }
      } catch (error) {
        console.error('Error de conexión:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  if (loading) {
    return (
      <Container mt="xl">
        <Center>
          <Loader size="xl" />
        </Center>
        <Center mt="md">
          <Text>Cargando datos...</Text>
        </Center>
      </Container>
    );
  }

  // Renderizado condicional basado en el rol
  if (userRole === 'admin') {
    return <AdminDashboard userName={userName} onLogout={handleLogout} />;
  }

  if (userRole === 'user') {
    return <UserDashboard userName={userName} onLogout={handleLogout} />;
  }

  // Fallback por si el rol no coincide o no hay datos
  return (
    <Container mt="xl">
      <Text c="red">
        Error: No se pudo determinar el rol del usuario o no tienes permisos.
      </Text>
      <Text size="sm" c="dimmed">
        Rol detectado: {userRole || 'Ninguno'}
      </Text>
    </Container>
  );
};

export default Dashboard;
