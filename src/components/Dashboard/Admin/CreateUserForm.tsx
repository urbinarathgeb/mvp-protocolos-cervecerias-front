import { useState } from 'react';
import {
  TextInput,
  PasswordInput,
  Select,
  Button,
  Group,
  Stack,
  Notification,
  Paper,
  Title,
} from '@mantine/core';

export const CreateUserForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'user',
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleChange = (field: string, value: string | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setNotification(null);

    // Validation
    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setNotification({
        type: 'error',
        message: 'Por favor complete todos los campos.',
      });
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setNotification({
        type: 'error',
        message: 'Las contraseñas no coinciden.',
      });
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      // Exclude confirmPassword from the payload
      const { confirmPassword, ...payload } = formData;

      const response = await fetch('http://localhost:3000/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setNotification({
          type: 'success',
          message: 'Usuario creado exitosamente.',
        });
        setFormData({
          name: '',
          email: '',
          password: '',
          confirmPassword: '',
          role: 'user',
        });
      } else {
        const errorData = await response.json();
        setNotification({
          type: 'error',
          message: errorData.message || 'Error al crear usuario.',
        });
      }
    } catch (error) {
      console.error('Error creating user:', error);
      setNotification({ type: 'error', message: 'Error de conexión.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper withBorder p="md">
      <Title order={3} mb="md">
        Agregar Nuevo Usuario
      </Title>
      {notification && (
        <Notification
          color={notification.type === 'success' ? 'green' : 'red'}
          onClose={() => setNotification(null)}
          mb="md"
        >
          {notification.message}
        </Notification>
      )}
      <Stack>
        <TextInput
          label="Nombre"
          placeholder="Nombre del usuario"
          value={formData.name}
          onChange={(event) => handleChange('name', event.currentTarget.value)}
          required
        />
        <TextInput
          label="Email"
          placeholder="correo@ejemplo.com"
          value={formData.email}
          onChange={(event) => handleChange('email', event.currentTarget.value)}
          required
        />
        <PasswordInput
          label="Contraseña"
          placeholder="Contraseña segura"
          value={formData.password}
          onChange={(event) =>
            handleChange('password', event.currentTarget.value)
          }
          required
        />
        <PasswordInput
          label="Confirmar Contraseña"
          placeholder="Repita la contraseña"
          value={formData.confirmPassword}
          onChange={(event) =>
            handleChange('confirmPassword', event.currentTarget.value)
          }
          required
          error={
            formData.password !== formData.confirmPassword &&
            formData.confirmPassword
              ? 'Las contraseñas no coinciden'
              : null
          }
        />
        <Select
          label="Rol"
          value={formData.role}
          onChange={(value) => handleChange('role', value)}
          data={[
            { value: 'user', label: 'Usuario' },
            { value: 'admin', label: 'Administrador' },
          ]}
          allowDeselect={false}
        />
        <Group justify="flex-end" mt="md">
          <Button onClick={handleSubmit} loading={loading}>
            Crear Usuario
          </Button>
        </Group>
      </Stack>
    </Paper>
  );
};
