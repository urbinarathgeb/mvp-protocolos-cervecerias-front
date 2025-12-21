import { Paper, Title, Text } from '@mantine/core';

export const AdminHome = () => {
  return (
    <Paper withBorder p="xl">
      <Title order={2}>Bienvenido al Panel de Administración</Title>
      <Text mt="md">
        Desde aquí puedes gestionar los usuarios del sistema, agregar nuevos
        administradores y supervisar la plataforma.
      </Text>
      <Text mt="sm" c="dimmed">
        Selecciona una opción del menú lateral para comenzar.
      </Text>
    </Paper>
  );
};
