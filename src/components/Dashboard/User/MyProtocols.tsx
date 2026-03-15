import { useState, useEffect } from 'react';
import {
  Alert,
  Modal,
  Group,
  Paper,
  Title,
  Text,
  Table,
  Loader,
  Center,
  Button,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { ProtocolPDF } from '../../Protocols/ProtocolPDF';
import { GeneralGuidePDF } from '../../Protocols/GeneralGuidePDF';
import { auth } from '../../../utils/firebaseClient';

interface Equipo {
  id: number;
  // codigo_interno: string;
  // nombre_personalizado: string;
  equipment_name?: string; // Assuming backend might send name, or we map it
  type_name?: string;
  material_name?: string;
  volume_liters: number;
  //NUEVOS
  protocol_code?: string;
  has_cip?: boolean;
  concentration?: number;
  // Raw IDs if names not sent
  equipment_id?: number;
  type_id?: number;
  material_id?: number;
  brewery_name: string;
}

export const MyProtocols = () => {
  const [userProtocols, setUserProtocols] = useState<Equipo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProtocol, setSelectedProtocol] = useState<any>(null);
  const [steps, setSteps] = useState<any[]>([]);
  const [modalOpened, setModalOpened] = useState(false);
  const [loadingSteps, setLoadingSteps] = useState(false);
  const [guideOpened, { open: openGuide, close: closeGuide }] =
    useDisclosure(false);
  // Obtenemos el nombre de la cervecería del primer protocolo de la lista

  useEffect(() => {
    const fetchUserProtocols = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const user = auth.currentUser;

        // Use a consistent endpoint path matching CreateProtocolForm (/api/equipo/...)
        // Passing user_id as query param as a fallback/helper for the backend
        const url = user
          ? `${import.meta.env.VITE_API_URL}/api/user-protocols?firebase_uid=${user.uid}`
          : `${import.meta.env.VITE_API_URL}/api/user-protocols`;

        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUserProtocols(data);
        } else {
          console.warn(
            'Could not fetch equipments, checking if response is empty or 404',
          );
          // Fallback for demo if endpoint missing
          // setError('No se pudieron cargar los equipos. Verifica que el endpoint GET /api/equipos exista.');
          setUserProtocols([]);
        }
      } catch (err) {
        console.error(err);
        setError('Error de conexión al cargar equipos.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProtocols();
  }, []);

  const handleViewProtocol = async (protocol: any) => {
    setSteps([]);
    setSelectedProtocol(protocol);
    setLoadingSteps(true);
    setModalOpened(true);
    console.log(protocol);

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/protocol/${protocol.equipment_id}/${protocol.material_id}/${protocol.has_cip}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (response.ok) {
        const data = await response.json();
        setSteps(data);
      }
    } catch (error) {
      console.error('Error al obtener pasos:', error);
    } finally {
      setLoadingSteps(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este protocolo?')) {
      return;
    }

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/delete-protocol/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        setUserProtocols((prev) => prev.filter((p) => p.id !== id));
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Error al eliminar el protocolo');
      }
    } catch (error) {
      console.error('Error al eliminar protocolo:', error);
      alert('Error de conexión al eliminar el protocolo.');
    }
  };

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
    <>
      <Paper withBorder p="xl">
        <Title order={3} mb="md">
          Mis Protocolos
        </Title>

        {error && (
          <Text c="red" mb="md">
            {error}
          </Text>
        )}

        {/* GUIA DE LIMPIEZA Y DESINFECCION */}
        <Alert variant="light" color="blue" title="Guía de Referencia">
          <Group justify="space-between">
            <Text size="sm">
              Consulte la Guía General de Limpieza y Desinfección para conocer
              las pautas sanitarias globales de la planta.
            </Text>
            <Button variant="outline" size="xs" onClick={openGuide}>
              Ver Guía General
            </Button>
          </Group>
        </Alert>

        {/* MODAL PARA LA GUÍA GENERAL */}
        <Modal
          opened={guideOpened}
          onClose={closeGuide}
          title="Guía General de Limpieza"
          size="70%"
        >
          <PDFViewer width="100%" height="500px">
            <GeneralGuidePDF
              brewery_name={
                userProtocols.length > 0 ? userProtocols[0].brewery_name : ''
              }
            />
          </PDFViewer>
        </Modal>

        {/* TABLA */}
        {userProtocols.length === 0 && !error ? (
          <Text c="dimmed">
            No tienes equipos registrados o no se pudo conectar con el servidor.
          </Text>
        ) : (
          <Table striped highlightOnHover withTableBorder>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Código</Table.Th>
                <Table.Th>Equipo</Table.Th>
                <Table.Th>Tipo</Table.Th>
                <Table.Th>Material</Table.Th>
                <Table.Th>Volumen</Table.Th>
                <Table.Th>CIP</Table.Th>
                <Table.Th>PDF</Table.Th>
                <Table.Th>Eliminar</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {userProtocols.map((userProtocol) => (
                <Table.Tr key={userProtocol.id}>
                  <Table.Td>{userProtocol.protocol_code}</Table.Td>

                  {/* 
                    Display raw IDs if names are not joined from backend. 
                    Ideally backend returns logical names (e.g. 'Fermentador') instead of ID '1'.
                */}
                  <Table.Td>{userProtocol.equipment_name}</Table.Td>
                  <Table.Td>
                    {userProtocol.type_name ? userProtocol.type_name : '---'}
                  </Table.Td>
                  <Table.Td>{userProtocol.material_name}</Table.Td>
                  <Table.Td>
                    {userProtocol.volume_liters === 1
                      ? `${userProtocol.volume_liters} litro`
                      : `${userProtocol.volume_liters} litros`}
                  </Table.Td>
                  <Table.Td>{userProtocol.has_cip ? '✅' : '❌'}</Table.Td>
                  <Table.Td>{userProtocol.concentration}</Table.Td>
                  <Table.Td>
                    <Button
                      variant="outline"
                      color="blue"
                      size="xs"
                      onClick={() => handleViewProtocol(userProtocol)}
                    >
                      Ver
                    </Button>
                  </Table.Td>
                  <Table.Td>
                    <Button
                      variant="outline"
                      color="red"
                      size="xs"
                      onClick={() => handleDelete(userProtocol.id)}
                    >
                      Eliminar
                    </Button>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        )}
      </Paper>
      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        title="Previsualización de Protocolo"
        size="80%" // Tamaño grande para leer bien el PDF
      >
        {loadingSteps ? (
          <Center h={400}>
            <Loader />
          </Center>
        ) : (
          <>
            <PDFViewer width="100%" height="500px" style={{ border: 'none' }}>
              <ProtocolPDF protocol={selectedProtocol} steps={steps} />
            </PDFViewer>

            <Group justify="flex-end" mt="md">
              <PDFDownloadLink
                document={
                  <ProtocolPDF protocol={selectedProtocol} steps={steps} />
                }
                fileName={`Protocolo_${selectedProtocol?.protocol_code}.pdf`}
              >
                {({ loading }) => (
                  <Button color="blue" loading={loading}>
                    Descargar Archivo
                  </Button>
                )}
              </PDFDownloadLink>
            </Group>
          </>
        )}
      </Modal>
    </>
  );
};
