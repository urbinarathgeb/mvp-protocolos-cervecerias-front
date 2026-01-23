import { useState, useEffect } from 'react';
import { Paper, Title, Text, Table, Loader, Center } from '@mantine/core';
import { auth } from '../../../utils/firebaseClient';

interface Equipo {
  id: number;
  codigo_interno: string;
  nombre_personalizado: string;
  categoria_nombre?: string; // Assuming backend might send name, or we map it
  material_nombre?: string;
  volumen_litros: number;
  // Raw IDs if names not sent
  categoria_id?: number;
  material_id?: number;
}

export const MyProtocols = () => {
  const [equipos, setEquipos] = useState<Equipo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEquipos = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const user = auth.currentUser;

        // Use a consistent endpoint path matching CreateProtocolForm (/api/equipo/...)
        // Passing user_id as query param as a fallback/helper for the backend
        const url = user
          ? `http://localhost:3000/api/mis-equipos?firebase_uid=${user.uid}`
          : 'http://localhost:3000/api/mis-equipos';

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setEquipos(data);
        } else {
          console.warn(
            'Could not fetch equipments, checking if response is empty or 404',
          );
          // Fallback for demo if endpoint missing
          // setError('No se pudieron cargar los equipos. Verifica que el endpoint GET /api/equipos exista.');
          setEquipos([]);
        }
      } catch (err) {
        console.error(err);
        setError('Error de conexión al cargar equipos.');
      } finally {
        setLoading(false);
      }
    };

    fetchEquipos();
  }, []);

  if (loading) {
    return (
      <Paper withBorder p="xl">
        <Center>
          <Loader />
        </Center>
      </Paper>
    );
  }

  return (
    <Paper withBorder p="xl">
      <Title order={3} mb="md">
        Mis Protocolos / Equipos
      </Title>

      {error && (
        <Text c="red" mb="md">
          {error}
        </Text>
      )}

      {equipos.length === 0 && !error ? (
        <Text c="dimmed">
          No tienes equipos registrados o no se pudo conectar con el servidor.
        </Text>
      ) : (
        <Table striped highlightOnHover withTableBorder>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>ID (Tag)</Table.Th>
              <Table.Th>Nombre Personalizado</Table.Th>
              <Table.Th>Equipo</Table.Th>
              <Table.Th>Material</Table.Th>
              <Table.Th>Volumen (L)</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {equipos.map((equipo) => (
              <Table.Tr key={equipo.id}>
                <Table.Td>{equipo.codigo_interno}</Table.Td>
                <Table.Td>{equipo.nombre_personalizado}</Table.Td>
                {/* 
                    Display raw IDs if names are not joined from backend. 
                    Ideally backend returns logical names (e.g. 'Fermentador') instead of ID '1'.
                */}
                <Table.Td>
                  {equipo.categoria_nombre || equipo.categoria_id}
                </Table.Td>
                <Table.Td>
                  {equipo.material_nombre || equipo.material_id}
                </Table.Td>
                <Table.Td>{equipo.volumen_litros}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      )}
    </Paper>
  );
};
