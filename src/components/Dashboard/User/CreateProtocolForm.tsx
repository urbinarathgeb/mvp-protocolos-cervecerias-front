import { useState, useEffect } from 'react';
import {
  // TextInput,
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
  concentration: number;
}

interface Type {
  id: number;
  name: string;
}

export const CreateProtocolForm = () => {
  const [formData, setFormData] = useState({
    equipment_id: '',
    type_id: '',
    material_id: '',
    volume_liters: 0,
    has_cip: false,
    concentration: 0,
  });

  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [materials, setMaterialsByEquipment] = useState<Material[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [fetchingEquipment, setFetchingEquipment] = useState(true);
  const [loadingMaterials, setLoadingMaterials] = useState(false);
  const [loadingTypes, setLoadingTypes] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Fetch de equipos
  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/equipments/`, {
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

  // Fetch de materiales según la equipo
  useEffect(() => {
    const fetchFilteredMaterials = async () => {
      if (!formData.equipment_id) {
        setMaterialsByEquipment([]);
        return;
      }
      setLoadingMaterials(true);
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/equipment/${formData.equipment_id}/materials`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        if (response.ok) {
          const data = await response.json();
          setMaterialsByEquipment(data);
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
  }, [formData.equipment_id]);

  // Fetch de tipo de equipo según el equipo
  useEffect(() => {
    const fetchFilteredTypes = async () => {
      if (!formData.equipment_id) {
        setTypes([]);
        return;
      }
      setLoadingTypes(true);

      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/equipment/${formData.equipment_id}/types`,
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
  }, [formData.equipment_id]);

  // Captura los valores de los inputs
  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Maneja el envio del formulario
  const handleSubmit = async () => {
    setLoading(true);
    setNotification(null);

    // Validacion basica
    if (
      !formData.equipment_id ||
      !formData.material_id ||
      formData.volume_liters < 0
    ) {
      setNotification({
        type: 'error',
        message: 'Por favor complete los campos obligatorios.',
      });
      setLoading(false);
      return;
    }

    try {
      const token = await auth.currentUser?.getIdToken(true);
      const user = auth.currentUser;

      if (!user || !token) {
        setNotification({
          type: 'error',
          message: 'Sesión No válida o expirada.',
        });
        return;
      }

      const payload = {
        equipment_id: parseInt(formData.equipment_id),
        type_id: formData.type_id && formData.type_id !== '' ? parseInt(formData.type_id) : null,
        material_id: parseInt(formData.material_id),
        volume_liters: formData.volume_liters || 0,
        has_cip: formData.has_cip,
        user_id: user.uid,
        concentration: formData.concentration || 0,
      };

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/create-protocol`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );

      if (response.ok || response.status === 201) {
        const result = await response.json();
        setNotification({
          type: 'success',
          message: `Protocolo ${result.protocol_code} creado exitosamente.`,
        });
        setFormData({
          equipment_id: '',
          type_id: '',
          material_id: '',
          volume_liters: 0,
          has_cip: false,
          concentration: 0,
        });
      } else {
        const errorData = await response.json();
        setNotification({
          type: 'error',
          message: errorData.message || 'Error al crear protocolo.',
        });
      }
    } catch (error) {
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
        <Select
          label="Equipo"
          placeholder={fetchingEquipment ? 'Cargando...' : 'Seleccione equipo'}
          value={formData.equipment_id}
          onChange={(value) => {
            handleChange('equipment_id', value);
            handleChange('type_id', '');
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
            value={formData.type_id}
            onChange={(value) => handleChange('type_id', value)}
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
              : !formData.equipment_id
                ? 'Primero seleccione un equipo'
                : 'Seleccione material'
          }
          value={formData.material_id}
          onChange={(value) => {
            handleChange('material_id', value);
            handleChange(
              'concentration',
              materials.find((m) => String(m.id) === value)?.concentration || 0,
            );
          }}
          data={materials.map((m) => ({
            value: String(m.id),
            label: m.name,
            concentration: m.concentration,
          }))}
          disabled={loadingMaterials || !formData.equipment_id}
          required
          allowDeselect={false}
        />
        <NumberInput
          label="Volumen (Litros)"
          value={formData.volume_liters}
          onChange={(value) => handleChange('volume_liters', value)}
          min={0}
        />
        <Checkbox
          label="Sistema CIP"
          checked={formData.has_cip}
          onChange={(event) => {
            handleChange('has_cip', event.currentTarget.checked);
            console.log(formData);
          }}
        />

        <Group justify="flex-end" mt="md">
          <Button onClick={handleSubmit} loading={loading}>
            Crear Protocolo
          </Button>
        </Group>
      </Stack>
    </Paper>
  );
};
