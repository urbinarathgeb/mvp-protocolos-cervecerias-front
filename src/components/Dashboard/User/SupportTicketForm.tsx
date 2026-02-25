import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Badge,
  Paper,
  Title,
  Text,
  Select,
  Textarea,
  Button,
  Group,
  Stack,
  Notification,
  TextInput,
  SegmentedControl,
  Loader,
} from '@mantine/core';
import { auth } from '../../../utils/firebaseClient';

const TICKET_CATEGORIES = [
  { value: 'duda', label: '❓ Duda general' },
  { value: 'problema', label: '🚨 Problema técnico' },
  { value: 'sugerencia', label: '💡 Sugerencia' },
  { value: 'otro', label: '📋 Otro' },
];

export const SupportTicketForm = () => {
  const [view, setView] = useState<'new' | 'my'>('new');
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    message: '',
  });

  const [tickets, setTickets] = useState<
    Array<{
      id: number;
      subject: string;
      category: string;
      message: string;
      status: 'open' | 'in_progress' | 'resolved' | 'closed';
      admin_response: string | null;
      created_at: string;
      responded_at: string | null;
    }>
  >([]);
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const selectedTicket = useMemo(
    () => tickets.find((ticket) => ticket.id === selectedTicketId) ?? null,
    [tickets, selectedTicketId],
  );

  const fetchMyTickets = useCallback(async () => {
    setLoadingTickets(true);

    try {
      const token = localStorage.getItem('authToken');

      if (!token) {
        throw new Error('Sesión no válida o expirada.');
      }

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/my-tickets`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al cargar tus tickets.');
      }

      const data = await response.json();
      setTickets(data);

      if (data.length > 0) {
        const selectedExists = data.some(
          (ticket: { id: number }) => ticket.id === selectedTicketId,
        );
        setSelectedTicketId(selectedExists ? selectedTicketId : data[0].id);
      } else {
        setSelectedTicketId(null);
      }
    } catch (error) {
      setNotification({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Error de conexión al obtener tickets.',
      });
    } finally {
      setLoadingTickets(false);
    }
  }, [selectedTicketId]);

  useEffect(() => {
    void fetchMyTickets();
  }, [fetchMyTickets]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setNotification(null);

    if (
      !formData.subject.trim() ||
      !formData.category ||
      !formData.message.trim()
    ) {
      setNotification({
        type: 'error',
        message: 'Por favor complete todos los campos obligatorios.',
      });
      return;
    }

    setLoading(true);

    try {
      const token = await auth.currentUser?.getIdToken(true);
      const user = auth.currentUser;

      if (!user || !token) {
        setNotification({
          type: 'error',
          message: 'Sesión no válida o expirada.',
        });
        return;
      }

      const payload = {
        subject: formData.subject.trim(),
        category: formData.category,
        message: formData.message.trim(),
        user_id: user.uid,
        user_email: user.email,
      };

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tickets`, {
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
          message:
            'Ticket enviado exitosamente. El administrador te responderá a la brevedad.',
        });
        setFormData({ subject: '', category: '', message: '' });
        await fetchMyTickets();
        setView('my');
      } else {
        const errorData = await response.json();
        setNotification({
          type: 'error',
          message: errorData.message || 'Error al enviar el ticket.',
        });
      }
    } catch {
      setNotification({
        type: 'error',
        message: 'Error de conexión. Intenta nuevamente.',
      });
    } finally {
      setLoading(false);
    }
  };

  const formatStatus = (status: string) => {
    switch (status) {
      case 'open':
        return 'Abierto';
      case 'in_progress':
        return 'En progreso';
      case 'resolved':
        return 'Resuelto';
      case 'closed':
        return 'Cerrado';
      default:
        return status;
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'blue';
      case 'in_progress':
        return 'yellow';
      case 'resolved':
        return 'green';
      case 'closed':
        return 'gray';
      default:
        return 'gray';
    }
  };

  const formatDate = (value: string | null) => {
    if (!value) return 'Sin fecha';
    return new Date(value).toLocaleString('es-CL', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <Paper withBorder p="md">
      <Title order={3} mb={4}>
        Soporte y Consultas
      </Title>
      <Text c="dimmed" size="sm" mb="md">
        ¿Tienes dudas, problemas o sugerencias? Envíanos un mensaje y te
        responderemos a la brevedad.
      </Text>

      {notification && (
        <Notification
          color={notification.type === 'success' ? 'green' : 'red'}
          onClose={() => setNotification(null)}
          mb="md"
        >
          {notification.message}
        </Notification>
      )}

      <SegmentedControl
        value={view}
        onChange={(value) => setView(value as 'new' | 'my')}
        data={[
          { label: 'Nuevo ticket', value: 'new' },
          { label: 'Mis tickets', value: 'my' },
        ]}
        mb="md"
      />

      {view === 'new' && (
        <Stack>
          <Select
            label="Categoría"
            placeholder="¿De qué se trata tu consulta?"
            value={formData.category}
            onChange={(value) => handleChange('category', value ?? '')}
            data={TICKET_CATEGORIES}
            required
            allowDeselect={false}
          />

          <TextInput
            label="Asunto"
            placeholder="Resumen breve de tu consulta"
            value={formData.subject}
            onChange={(e) => handleChange('subject', e.currentTarget.value)}
            maxLength={120}
            required
          />

          <Textarea
            label="Mensaje"
            placeholder="Describe tu duda, problema o sugerencia con el mayor detalle posible..."
            value={formData.message}
            onChange={(e) => handleChange('message', e.currentTarget.value)}
            minRows={5}
            maxRows={10}
            autosize
            required
          />

          <Group justify="flex-end" mt="md">
            <Button onClick={handleSubmit} loading={loading}>
              Enviar Ticket
            </Button>
          </Group>
        </Stack>
      )}

      {view === 'my' && (
        <Stack>
          <Group justify="space-between">
            <Text size="sm" c="dimmed">
              Aquí puedes revisar el estado y respuestas del administrador.
            </Text>
            <Button variant="light" size="xs" onClick={() => void fetchMyTickets()}>
              Recargar
            </Button>
          </Group>

          {loadingTickets && (
            <Group justify="center">
              <Loader size="sm" />
            </Group>
          )}

          {!loadingTickets && tickets.length === 0 && (
            <Paper withBorder p="md">
              <Text c="dimmed">Aún no has enviado tickets.</Text>
            </Paper>
          )}

          {!loadingTickets && tickets.length > 0 && (
            <Group align="flex-start" grow>
              <Paper withBorder p="sm" miw={280}>
                <Stack gap="xs">
                  {tickets.map((ticket) => (
                    <Paper
                      key={ticket.id}
                      withBorder
                      p="sm"
                      bg={ticket.id === selectedTicketId ? 'gray.0' : undefined}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedTicketId(ticket.id)}
                    >
                      <Group justify="space-between">
                        <Badge color={statusColor(ticket.status)}>
                          {formatStatus(ticket.status)}
                        </Badge>
                        <Text size="xs" c="dimmed">
                          #{ticket.id}
                        </Text>
                      </Group>
                      <Text fw={600} lineClamp={1} mt={4}>
                        {ticket.subject}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {formatDate(ticket.created_at)}
                      </Text>
                    </Paper>
                  ))}
                </Stack>
              </Paper>

              <Paper withBorder p="md" style={{ flex: 1 }}>
                {!selectedTicket && (
                  <Text c="dimmed">Selecciona un ticket para ver el detalle.</Text>
                )}

                {selectedTicket && (
                  <Stack gap="sm">
                    <Group justify="space-between" align="flex-start">
                      <div>
                        <Title order={5}>{selectedTicket.subject}</Title>
                        <Text size="sm" c="dimmed">
                          Categoría: {selectedTicket.category}
                        </Text>
                      </div>
                      <Badge color={statusColor(selectedTicket.status)}>
                        {formatStatus(selectedTicket.status)}
                      </Badge>
                    </Group>

                    <Paper p="sm" bg="gray.0">
                      <Text size="sm">{selectedTicket.message}</Text>
                    </Paper>

                    {selectedTicket.admin_response ? (
                      <Paper p="sm" bg="green.0">
                        <Text size="xs" fw={600} mb={4}>
                          Respuesta del administrador
                        </Text>
                        <Text size="sm">{selectedTicket.admin_response}</Text>
                        <Text size="xs" c="dimmed" mt={4}>
                          Respondido: {formatDate(selectedTicket.responded_at)}
                        </Text>
                      </Paper>
                    ) : (
                      <Paper p="sm" bg="yellow.0">
                        <Text size="sm" c="dimmed">
                          Aún no hay respuesta del administrador.
                        </Text>
                      </Paper>
                    )}
                  </Stack>
                )}
              </Paper>
            </Group>
          )}
        </Stack>
      )}
    </Paper>
  );
};
