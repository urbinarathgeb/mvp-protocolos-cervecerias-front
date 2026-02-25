import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Badge,
  Button,
  Group,
  Loader,
  Notification,
  Paper,
  Select,
  Stack,
  Text,
  Textarea,
  Title,
} from '@mantine/core';

type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

interface Ticket {
  id: number;
  subject: string;
  category: string;
  message: string;
  user_email: string;
  status: TicketStatus;
  admin_response: string | null;
  created_at: string;
  responded_at: string | null;
}

const STATUS_OPTIONS = [
  { value: 'open', label: 'Abierto' },
  { value: 'in_progress', label: 'En progreso' },
  { value: 'resolved', label: 'Resuelto' },
  { value: 'closed', label: 'Cerrado' },
];

const STATUS_COLORS: Record<TicketStatus, string> = {
  open: 'blue',
  in_progress: 'yellow',
  resolved: 'green',
  closed: 'gray',
};

const formatDate = (value: string | null) => {
  if (!value) return 'Sin fecha';
  return new Date(value).toLocaleString('es-CL', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

export const TicketsInbox = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<TicketStatus>('open');
  const [responseText, setResponseText] = useState('');
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const sortedTickets = useMemo(
    () =>
      [...tickets].sort((a, b) => {
        if (a.status === 'open' && b.status !== 'open') return -1;
        if (a.status !== 'open' && b.status === 'open') return 1;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }),
    [tickets],
  );

  const selectedTicket = useMemo(
    () => sortedTickets.find((item) => item.id === selectedTicketId) ?? null,
    [sortedTickets, selectedTicketId],
  );

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setNotification(null);

    try {
      const token = localStorage.getItem('authToken');
      if (!token) throw new Error('No hay sesión activa.');

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tickets`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al obtener tickets.');
      }

      const data: Ticket[] = await response.json();
      setTickets(data);

      if (data.length > 0) {
        const fallbackId = data[0].id;
        const currentId =
          selectedTicketId && data.some((ticket) => ticket.id === selectedTicketId)
            ? selectedTicketId
            : fallbackId;
        const currentTicket = data.find((ticket) => ticket.id === currentId) ?? data[0];

        setSelectedTicketId(currentTicket.id);
        setSelectedStatus(currentTicket.status);
        setResponseText(currentTicket.admin_response ?? '');
      } else {
        setSelectedTicketId(null);
        setSelectedStatus('open');
        setResponseText('');
      }
    } catch (error) {
      setNotification({
        type: 'error',
        message: error instanceof Error ? error.message : 'Error de conexión.',
      });
    } finally {
      setLoading(false);
    }
  }, [selectedTicketId]);

  useEffect(() => {
    void fetchTickets();
  }, [fetchTickets]);

  const handleSelectTicket = (ticket: Ticket) => {
    setSelectedTicketId(ticket.id);
    setSelectedStatus(ticket.status);
    setResponseText(ticket.admin_response ?? '');
  };

  const handleSave = async () => {
    if (!selectedTicket) return;

    setNotification(null);

    const normalizedResponse = responseText.trim();
    const responseChanged = normalizedResponse !== (selectedTicket.admin_response ?? '');
    const statusChanged = selectedStatus !== selectedTicket.status;

    if (!responseChanged && !statusChanged) {
      setNotification({
        type: 'error',
        message: 'No hay cambios para guardar.',
      });
      return;
    }

    if (!normalizedResponse) {
      setNotification({
        type: 'error',
        message: 'Debes escribir una respuesta para el usuario.',
      });
      return;
    }

    setSaving(true);

    try {
      const token = localStorage.getItem('authToken');
      if (!token) throw new Error('No hay sesión activa.');

      const payload: { status?: TicketStatus; admin_response: string } = {
        admin_response: normalizedResponse,
      };

      if (statusChanged) payload.status = selectedStatus;

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/tickets/${selectedTicket.id}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'No se pudo actualizar ticket.');
      }

      const data: { ticket: Ticket } = await response.json();
      const updated = data.ticket;

      setTickets((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setSelectedStatus(updated.status);
      setResponseText(updated.admin_response ?? '');
      setNotification({ type: 'success', message: 'Ticket actualizado correctamente.' });
    } catch (error) {
      setNotification({
        type: 'error',
        message: error instanceof Error ? error.message : 'Error de conexión.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Stack>
      <Group justify="space-between" align="center">
        <div>
          <Title order={3}>Tickets de soporte</Title>
          <Text size="sm" c="dimmed">
            Selecciona un ticket para revisar y responder.
          </Text>
        </div>
        <Button variant="light" onClick={() => void fetchTickets()}>
          Recargar
        </Button>
      </Group>

      {notification && (
        <Notification
          color={notification.type === 'success' ? 'green' : 'red'}
          onClose={() => setNotification(null)}
        >
          {notification.message}
        </Notification>
      )}

      {loading && (
        <Paper withBorder p="xl">
          <Group justify="center">
            <Loader />
          </Group>
          <Text ta="center" mt="md" c="dimmed">
            Cargando tickets...
          </Text>
        </Paper>
      )}

      {!loading && sortedTickets.length === 0 && (
        <Paper withBorder p="xl">
          <Text c="dimmed">No hay tickets registrados.</Text>
        </Paper>
      )}

      {!loading && sortedTickets.length > 0 && (
        <Group align="flex-start" grow>
          <Paper withBorder p="sm" miw={300}>
            <Stack gap="xs">
              {sortedTickets.map((ticket) => (
                <Paper
                  key={ticket.id}
                  withBorder
                  p="sm"
                  bg={ticket.id === selectedTicketId ? 'gray.0' : undefined}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleSelectTicket(ticket)}
                >
                  <Group justify="space-between" mb={4}>
                    <Badge color={STATUS_COLORS[ticket.status]}>
                      {STATUS_OPTIONS.find((item) => item.value === ticket.status)?.label ??
                        ticket.status}
                    </Badge>
                    <Text size="xs" c="dimmed">
                      #{ticket.id}
                    </Text>
                  </Group>
                  <Text fw={600} lineClamp={1}>
                    {ticket.subject}
                  </Text>
                  <Text size="xs" c="dimmed" lineClamp={1}>
                    {ticket.user_email}
                  </Text>
                </Paper>
              ))}
            </Stack>
          </Paper>

          <Paper withBorder p="md" style={{ flex: 1 }}>
            {!selectedTicket && <Text c="dimmed">Selecciona un ticket.</Text>}

            {selectedTicket && (
              <Stack>
                <Group justify="space-between" align="flex-start">
                  <div>
                    <Title order={4}>{selectedTicket.subject}</Title>
                    <Text size="sm" c="dimmed">
                      Usuario: {selectedTicket.user_email}
                    </Text>
                  </div>
                  <Text size="xs" c="dimmed">
                    {formatDate(selectedTicket.created_at)}
                  </Text>
                </Group>

                <Badge variant="light">{selectedTicket.category}</Badge>

                <Paper p="sm" bg="gray.0">
                  <Text size="sm">{selectedTicket.message}</Text>
                </Paper>

                {selectedTicket.admin_response && (
                  <Paper p="sm" bg="green.0">
                    <Text size="xs" fw={600} mb={4}>
                      Respuesta actual
                    </Text>
                    <Text size="sm">{selectedTicket.admin_response}</Text>
                    <Text size="xs" c="dimmed" mt={4}>
                      Respondido: {formatDate(selectedTicket.responded_at)}
                    </Text>
                  </Paper>
                )}

                <Select
                  label="Estado"
                  data={STATUS_OPTIONS}
                  value={selectedStatus}
                  onChange={(value) => {
                    if (value) setSelectedStatus(value as TicketStatus);
                  }}
                  allowDeselect={false}
                />

                <Textarea
                  label="Respuesta al usuario"
                  placeholder="Escribe la respuesta que verá el usuario."
                  minRows={4}
                  autosize
                  value={responseText}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    setResponseText(value);
                  }}
                />

                <Group justify="flex-end">
                  <Button onClick={() => void handleSave()} loading={saving}>
                    Guardar respuesta
                  </Button>
                </Group>
              </Stack>
            )}
          </Paper>
        </Group>
      )}
    </Stack>
  );
};
