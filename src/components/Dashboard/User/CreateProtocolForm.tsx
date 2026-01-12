import { useState, useEffect } from 'react';
import {
  TextInput,
  NumberInput,
  Select,
  Checkbox,
  Button,
  Group,
  Stack,
  Notification,
  Paper,
  Title,
} from '@mantine/core';
import { auth } from '../../../utils/firebaseClient';

interface Category {
  id: number;
  nombre: string;
}

interface Material {
  id: number;
  nombre: string;
}

export const CreateProtocolForm = () => {
  const [formData, setFormData] = useState({
    codigo_interno: '',
    nombre_personalizado: '',
    categoria_id: '',
    material_id: '',
    volumen_litros: 0,
    tiene_cip: false,
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [loading, setLoading] = useState(false);
  const [fetchingOptions, setFetchingOptions] = useState(true);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch('http://localhost:3000/api/equipo/', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          // Assuming backend returns { equipo: [], materiales: [] } based on screenshot
          setCategories(data.equipo || []);
          setMaterials(data.materiales || []);
        } else {
          console.error('Error fetching options');
        }
      } catch (error) {
        console.error('Error fetching options:', error);
      } finally {
        setFetchingOptions(false);
      }
    };

    fetchOptions();
  }, []);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setNotification(null);

    // Basic Validation
    if (
      !formData.codigo_interno ||
      !formData.nombre_personalizado ||
      !formData.categoria_id ||
      !formData.material_id
    ) {
      setNotification({
        type: 'error',
        message: 'Por favor complete los campos obligatorios.',
      });
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      // decode token or get user data to find user_id.
      // For now, assume backend gets it from token or we have to send it.
      // The implementation plan assumes passing it if we have it, or backend handles it.
      // Screenshot shows `user_id` in `req.body`.
      // I'll try to get it from localStorage if available (often stored with token),
      // otherwise I might need to decode the token.

      const user = auth.currentUser;

      if (!user) {
        setNotification({
          type: 'error',
          message:
            'Usuario no autenticado. Por favor inicie sesión nuevamente.',
        });
        setLoading(false);
        return;
      }

      const payload = {
        ...formData,
        // Enviamos el UID de Firebase.
        // NOTA: Si tu backend espera un ID numérico (SQL), el backend debe traducir este UID
        // o obtener el ID del usuario desde el token.
        user_id: user.uid,
      };

      const response = await fetch('http://localhost:3000/api/equipo/crear', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok || response.status === 201) {
        setNotification({
          type: 'success',
          message: 'Equipo creado exitosamente.',
        });
        setFormData({
          codigo_interno: '',
          nombre_personalizado: '',
          categoria_id: '',
          material_id: '',
          volumen_litros: 0,
          tiene_cip: false,
        });
      } else {
        const errorData = await response.json();
        setNotification({
          type: 'error',
          message: errorData.error || 'Error al crear equipo.',
        });
      }
    } catch (error) {
      console.error('Error creating equipment:', error);
      setNotification({ type: 'error', message: 'Error de conexión.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper withBorder p="md">
      <Title order={3} mb="md">
        Crear Nuevo Protocolo (Equipo)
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
          label="Identificador Único"
          placeholder="Ej: EQ-001"
          value={formData.codigo_interno}
          onChange={(event) =>
            handleChange('codigo_interno', event.currentTarget.value)
          }
          required
        />
        <TextInput
          label="Nombre"
          placeholder="Nombre descriptivo"
          value={formData.nombre_personalizado}
          onChange={(event) =>
            handleChange('nombre_personalizado', event.currentTarget.value)
          }
          required
        />
        <Select
          label="Tipo de Equipo"
          placeholder={fetchingOptions ? 'Cargando...' : 'Seleccione tipo'}
          value={formData.categoria_id}
          onChange={(value) => handleChange('categoria_id', value)}
          data={categories.map((c) => ({
            value: String(c.id),
            label: c.nombre,
          }))}
          disabled={fetchingOptions}
          required
          allowDeselect={false}
        />
        <Select
          label="Material"
          placeholder={fetchingOptions ? 'Cargando...' : 'Seleccione material'}
          value={formData.material_id}
          onChange={(value) => handleChange('material_id', value)}
          data={materials.map((m) => ({
            value: String(m.id),
            label: m.nombre,
          }))}
          disabled={fetchingOptions}
          required
          allowDeselect={false}
        />
        <NumberInput
          label="Volumen (Litros)"
          value={formData.volumen_litros}
          onChange={(value) => handleChange('volumen_litros', value)}
          min={0}
        />
        <Checkbox
          label="Sistema CIP"
          checked={formData.tiene_cip}
          onChange={(event) =>
            handleChange('tiene_cip', event.currentTarget.checked)
          }
        />

        <Group justify="flex-end" mt="md">
          <Button onClick={handleSubmit} loading={loading}>
            Crear Equipo
          </Button>
        </Group>
      </Stack>
    </Paper>
  );
};
