import { Container, Title, Text, Button, Paper } from '@mantine/core';

interface UserDashboardProps {
  userName: string;
  onLogout: () => void;
}

const UserDashboard = ({ userName, onLogout }: UserDashboardProps) => {
  return (
    <Container size="md" mt="xl">
      <Paper shadow="xs" p="xl">
        <Title order={1}>Mi Panel</Title>
        <Text mt="sm" c="dimmed">
          Hola, {userName}.
        </Text>

        <Text mt="xl" fw={700}>
          Mis Encuestas y Protocolos
        </Text>
        <Text>
          Aquí podrás llenar la encuesta para generar tu protocolo de limpieza
          personalizado.
        </Text>

        {/* Placeholder para encuestas */}
        <div
          style={{
            marginTop: '20px',
            padding: '20px',
            border: '1px dashed #ccc',
            borderRadius: '4px',
          }}
        >
          [Acceso a Encuesta / Protocolo próximamente]
        </div>

        <Button color="red" mt="lg" onClick={onLogout}>
          Cerrar Sesión
        </Button>
      </Paper>
    </Container>
  );
};

export default UserDashboard;
