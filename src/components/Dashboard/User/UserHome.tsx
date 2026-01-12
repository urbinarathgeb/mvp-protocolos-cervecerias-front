import { Paper, Title, Text } from '@mantine/core';

export const UserHome = () => {
  return (
    <Paper withBorder p="xl">
      <Title order={2}>Bienvenido a tu Panel</Title>
      <Text mt="md">Aquí puedes gestionar tus protocolos y equipos.</Text>
      <Text mt="sm" c="dimmed">
        Selecciona una opción del menú lateral para comenzar.
      </Text>
    </Paper>
  );
};
