import { useState, useEffect } from 'react';
import {
  Modal,
  TextInput,
  Select,
  Button,
  Group,
  Stack,
  Notification,
} from '@mantine/core';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface EditUserModalProps {
  opened: boolean;
  onClose: () => void;
  user: User | null;
  onUserUpdated: () => void;
}

export const EditUserModal = ({
  opened,
  onClose,
  user,
  onUserUpdated,
}: EditUserModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user',
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
      });
      setNotification(null);
    }
  }, [user]);

  const handleChange = (field: string, value: string | null) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!user) return;
    setLoading(true);
    setNotification(null);

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(
        `http://localhost:3000/api/users/${user.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setNotification({
          type: 'success',
          message: 'Usuario actualizado exitosamente.',
        });
        onUserUpdated();
        setTimeout(onClose, 1000); // Close after brief success
      } else {
        const errorData = await response.json();
        setNotification({
          type: 'error',
          message: errorData.message || 'Error al actualizar usuario.',
        });
      }
    } catch (error) {
      console.error('Error updating user:', error);
      setNotification({ type: 'error', message: 'Error de conexión.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal opened={opened} onClose={onClose} title="Editar Usuario">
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
          value={formData.name}
          onChange={(event) => handleChange('name', event.currentTarget.value)}
          required
        />
        <TextInput
          label="Email"
          value={formData.email}
          onChange={(event) => handleChange('email', event.currentTarget.value)}
          required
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
          <Button variant="default" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} loading={loading}>
            Guardar Cambios
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
};
