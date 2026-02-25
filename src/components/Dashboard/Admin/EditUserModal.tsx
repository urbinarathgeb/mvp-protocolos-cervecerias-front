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
  id: number;
  brewery_name: string;
  brewery_email: string;
  role: string;
  address: string;
  commune: string;
  phone_number: string;
  website: string;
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
    brewery_name: '',
    brewery_email: '',
    role: 'user',
    address: '',
    commune: '',
    phone_number: '',
    website: '',
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (user) {
      setFormData({
        brewery_name: user.brewery_name,
        brewery_email: user.brewery_email,
        role: user.role,
        address: user.address,
        commune: user.commune,
        phone_number: user.phone_number,
        website: user.website,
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
        `${import.meta.env.VITE_API_URL}/api/users/${user.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        },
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
          value={formData.brewery_name}
          onChange={(event) =>
            handleChange('brewery_name', event.currentTarget.value)
          }
          required
        />
        <TextInput
          label="Email"
          value={formData.brewery_email}
          onChange={(event) =>
            handleChange('brewery_email', event.currentTarget.value)
          }
          required
        />
        <TextInput
          label="Dirección"
          value={formData.address}
          onChange={(event) =>
            handleChange('address', event.currentTarget.value)
          }
          required
        />

        <TextInput
          label="Comuna"
          value={formData.commune}
          onChange={(event) =>
            handleChange('commune', event.currentTarget.value)
          }
          required
        />

        <TextInput
          label="Telefono"
          value={formData.phone_number}
          onChange={(event) =>
            handleChange('phone_number', event.currentTarget.value)
          }
          required
        />

        <TextInput
          label="Sitio web"
          value={formData.website}
          onChange={(event) =>
            handleChange('website', event.currentTarget.value)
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
