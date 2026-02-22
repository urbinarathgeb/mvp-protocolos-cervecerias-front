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
  IconFlask,
  IconLogout,
  IconPlus,
  IconMessageCircleQuestion,
} from '@tabler/icons-react';
import { UserHome } from './User/UserHome';
import { CreateProtocolForm } from './User/CreateProtocolForm';
import { MyProtocols } from './User/MyProtocols';
import { SupportTicketForm } from './User/SupportTicketForm';

interface UserDashboardProps {
  userName: string;
  onLogout: () => void;
}

const UserDashboard = ({ userName, onLogout }: UserDashboardProps) => {
  const [opened, { toggle }] = useDisclosure();
  const [activeTab, setActiveTab] = useState<
    'home' | 'create' | 'list' | 'support'
  >('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <UserHome />;
      case 'create':
        return <CreateProtocolForm />;
      case 'list':
        return <MyProtocols />;
      case 'support':
        return <SupportTicketForm />;
      default:
        return <UserHome />;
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
            <Title order={3}>Panel de Usuario</Title>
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
            MENU
          </Text>
          <NavLink
            label="Inicio"
            leftSection={<IconHome size={16} stroke={1.5} />}
            active={activeTab === 'home'}
            onClick={() => {
              setActiveTab('home');
              toggle();
            }}
            variant="light"
            mb="xs"
          />
          <NavLink
            label="Mis Protocolos"
            leftSection={<IconFlask size={16} stroke={1.5} />}
            active={activeTab === 'list'}
            onClick={() => {
              setActiveTab('list');
              toggle();
            }}
            variant="light"
            mb="xs"
          />
          <NavLink
            label="Crear Protocolos"
            leftSection={<IconPlus size={16} stroke={1.5} />}
            active={activeTab === 'create'}
            onClick={() => {
              setActiveTab('create');
              toggle();
            }}
            variant="light"
            mb="xs"
          />
          <NavLink
            label="Soporte"
            leftSection={<IconMessageCircleQuestion size={16} stroke={1.5} />}
            active={activeTab === 'support'}
            onClick={() => {
              setActiveTab('support');
              toggle();
            }}
            variant="light"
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

      <AppShell.Main>{renderContent()}</AppShell.Main>
    </AppShell>
  );
};

export default UserDashboard;
