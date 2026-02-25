import { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Group,
  Text,
  ActionIcon,
  Loader,
  Center,
  Modal,
} from '@mantine/core';
import { IconTrash, IconPencil } from '@tabler/icons-react';
import { EditUserModal } from './EditUserModal';

interface User {
  id: number;
  brewery_name: string;
  brewery_email: string;
  role: string;
  address: string;
  commune: string;
  phone_number: string;
  website: string;
}

export const UsersList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Edit State
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);

  // Delete State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      } else {
        setError('Error al cargar usuarios');
      }
    } catch (err) {
      console.error(err);
      setError('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setEditModalOpen(true);
    console.log(user);
  };

  const openDeleteModal = (user: User) => {
    setUserToDelete(user);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!userToDelete) return;

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/users/${userToDelete.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.ok) {
        setUsers(users.filter((u) => u.id !== userToDelete.id));
        setDeleteModalOpen(false);
        setUserToDelete(null);
      } else {
        console.error('Failed to delete user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  if (loading) {
    return (
      <Center p="xl">
        <Loader />
      </Center>
    );
  }

  if (error) {
    return <Text c="red">{error}</Text>;
  }

  return (
    <>
      <Table striped highlightOnHover width="100%">
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Nombre</Table.Th>
            <Table.Th>Email</Table.Th>
            <Table.Th>Rol</Table.Th>
            <Table.Th>Direccion</Table.Th>
            <Table.Th>Comuna</Table.Th>
            <Table.Th>Telefono</Table.Th>
            <Table.Th>Sitio Web</Table.Th>
            <Table.Th>Acciones</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {users.map((user) => (
            <Table.Tr key={user.id}>
              <Table.Td>{user.brewery_name}</Table.Td>
              <Table.Td>{user.brewery_email}</Table.Td>
              <Table.Td>{user.role}</Table.Td>
              <Table.Td>{user.address}</Table.Td>
              <Table.Td>{user.commune}</Table.Td>
              <Table.Td>{user.phone_number}</Table.Td>
              <Table.Td>{user.website}</Table.Td>
              <Table.Td>
                <Group gap="xs">
                  <ActionIcon
                    variant="light"
                    color="blue"
                    onClick={() => openEditModal(user)}
                  >
                    <IconPencil size={16} />
                  </ActionIcon>
                  <ActionIcon
                    variant="light"
                    color="red"
                    onClick={() => openDeleteModal(user)}
                  >
                    <IconTrash size={16} />
                  </ActionIcon>
                </Group>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      {/* Edit Modal */}
      <EditUserModal
        opened={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        user={editingUser}
        onUserUpdated={() => {
          fetchUsers();
          // Optional: dont close immediately here if we want to show success message in modal,
          // but the modal handles close on success after timeout.
          // If I want to force re-fetch only:
        }}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        opened={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirmar eliminación"
      >
        <Text>
          ¿Estás seguro de que deseas eliminar al usuario{' '}
          <strong>{userToDelete?.brewery_name}</strong>?
        </Text>
        <Group mt="xl" justify="flex-end">
          <Button variant="default" onClick={() => setDeleteModalOpen(false)}>
            Cancelar
          </Button>
          <Button color="red" onClick={confirmDelete}>
            Eliminar
          </Button>
        </Group>
      </Modal>
    </>
  );
};
