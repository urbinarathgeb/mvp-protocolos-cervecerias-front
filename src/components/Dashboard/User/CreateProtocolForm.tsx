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

interface Equipment {
  id: number;
  name: string;
}

interface Material {
  id: number;
  name: string;
}

interface Type {
  id: number;
  name: string;
}

export const CreateProtocolForm = () => {
  const [formData, setFormData] = useState({
    codigo_interno: '',
    nombre_personalizado: '',
    categoria_id: '',
    material_id: '',
    tipo_id: '',
    volumen_litros: 0,
    tiene_cip: false,
  });

  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [fetchingEquipment, setFetchingEquipment] = useState(true);
  const [loadingMaterials, setLoadingMaterials] = useState(false);
  const [loadingTypes, setLoadingTypes] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch('http://localhost:3000/api/equipments/', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          // Assuming backend returns { equipo: [], materiales: [] }
          setEquipment(data.equipment || []);
        } else {
          console.error('Error fetching equipment');
        }
      } catch (error) {
        console.error('Error fetching equipment:', error);
      } finally {
        setFetchingEquipment(false);
      }
    };

    fetchEquipment();
  }, []);

  useEffect(() => {
    const fetchFilteredMaterials = async () => {
      if (!formData.categoria_id) {
        setMaterials([]);
        return;
      }
      setLoadingMaterials(true);
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(
          `http://localhost:3000/api/equipment/${formData.categoria_id}/materials`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        if (response.ok) {
          const data = await response.json();
          setMaterials(data);
        } else {
          console.error('Error fetching materials');
        }
      } catch (error) {
        console.error('Error fetching materials:', error);
      } finally {
        setLoadingMaterials(false);
      }
    };
    fetchFilteredMaterials();
  }, [formData.categoria_id]);

  useEffect(() => {
    const fetchFilteredTypes = async () => {
      if (!formData.categoria_id) {
        setTypes([]);
        return;
      }
      setLoadingTypes(true);

      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(
          `http://localhost:3000/api/equipment/${formData.categoria_id}/types`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        if (response.ok) {
          const data = await response.json();
          setTypes(data);
        }
      } catch (error) {
        console.error('Erros fetching types:', error);
        setTypes([]);
      } finally {
        setLoadingTypes(false);
      }
    };
    fetchFilteredTypes();
  }, [formData.categoria_id]);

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
          tipo_id: '',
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
          label="Equipo"
          placeholder={fetchingEquipment ? 'Cargando...' : 'Seleccione equipo'}
          value={formData.categoria_id}
          onChange={(value) => {
            handleChange('categoria_id', value);
            handleChange('tipo_id', '');
            handleChange('material_id', '');
          }}
          data={equipment.map((e) => ({
            value: String(e.id),
            label: e.name,
          }))}
          disabled={fetchingEquipment}
          required
          allowDeselect={false}
        />
        {types.length > 0 && (
          <Select
            label="Tipo de Equipo"
            placeholder={
              loadingTypes ? 'Cargando tipos...' : 'Seleccione tipo de equipo'
            }
            value={formData.tipo_id}
            onChange={(value) => handleChange('tipo_id', value)}
            data={types.map((t) => ({
              value: String(t.id),
              label: t.name,
            }))}
            required
            allowDeselect={false}
          />
        )}

        <Select
          label="Material"
          placeholder={
            loadingMaterials
              ? 'Cargando...'
              : !formData.categoria_id
                ? 'Primero seleccione un equipo'
                : 'Seleccione material'
          }
          value={formData.material_id}
          onChange={(value) => handleChange('material_id', value)}
          data={materials.map((m) => ({
            value: String(m.id),
            label: m.name,
          }))}
          disabled={loadingMaterials || !formData.categoria_id}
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
