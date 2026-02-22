import { useState } from 'react';
import {
  AppShell,
  Burger,
  Group,
  NavLink,
  Title,
  Text,
  Box,
  ScrollArea,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconHome,
  IconMessageCircleQuestion,
  IconUserPlus,
  IconUsers,
  IconLogout,
} from '@tabler/icons-react';
import { AdminHome } from './Admin/AdminHome';
import { CreateUserForm } from './Admin/CreateUserForm';
import { UsersList } from './Admin/UsersList';
import { TicketsInbox } from './Admin/TicketsInbox';

interface AdminDashboardProps {
  userName: string;
  onLogout: () => void;
}

const AdminDashboard = ({ userName, onLogout }: AdminDashboardProps) => {
  const [opened, { toggle }] = useDisclosure();
  const [activeTab, setActiveTab] = useState<
    'home' | 'create' | 'list' | 'tickets'
  >('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <AdminHome />;
      case 'create':
        return <CreateUserForm />;
      case 'list':
        return <UsersList />;
      case 'tickets':
        return <TicketsInbox />;
      default:
        return <AdminHome />;
    }
  };

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Group justify="space-between" style={{ flex: 1 }}>
            <Title order={3}>Panel de Administración</Title>
            <Text size="sm" visibleFrom="sm" c="dimmed">
              Bienvenido, {userName}
            </Text>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <AppShell.Section>
          <Box mb="md" hiddenFrom="sm">
            <Text size="sm" c="dimmed">
              Usuario: {userName}
            </Text>
          </Box>
        </AppShell.Section>

        <AppShell.Section grow component={ScrollArea}>
          <Text size="xs" fw={500} c="dimmed" mb="xs">
            GENERAL
          </Text>
          <NavLink
            label="Inicio"
            leftSection={<IconHome size={16} stroke={1.5} />}
            active={activeTab === 'home'}
            onClick={() => {
              setActiveTab('home');
              toggle(); // auto close on mobile
            }}
            variant="light"
            mb="xs"
          />

          <Text size="xs" fw={500} c="dimmed" mb="xs" mt="md">
            GESTIÓN
          </Text>
          <NavLink
            label="Agregar Usuario"
            leftSection={<IconUserPlus size={16} stroke={1.5} />}
            active={activeTab === 'create'}
            onClick={() => {
              setActiveTab('create');
              toggle();
            }}
            variant="light"
            mb="xs"
          />
          <NavLink
            label="Lista de Usuarios"
            leftSection={<IconUsers size={16} stroke={1.5} />}
            active={activeTab === 'list'}
            onClick={() => {
              setActiveTab('list');
              toggle();
            }}
            variant="light"
          />
          <NavLink
            label="Tickets"
            leftSection={
              <IconMessageCircleQuestion size={16} stroke={1.5} />
            }
            active={activeTab === 'tickets'}
            onClick={() => {
              setActiveTab('tickets');
              toggle();
            }}
            variant="light"
            mt="xs"
          />
        </AppShell.Section>

        <AppShell.Section>
          <Text size="xs" fw={500} c="dimmed" mb="xs" mt="md">
            CUENTA
          </Text>
          <NavLink
            label="Cerrar Sesión"
            leftSection={<IconLogout size={16} stroke={1.5} />}
            onClick={onLogout}
            color="red"
            variant="subtle"
          />
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main w="100%">{renderContent()}</AppShell.Main>
    </AppShell>
  );
};

export default AdminDashboard;
