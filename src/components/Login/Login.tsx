import {
  Anchor,
  Button,
  Center,
  Checkbox,
  Paper,
  PasswordInput,
  TextInput,
  Title,
} from '@mantine/core';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../utils/firebaseClient';
import classes from './Login.module.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // 1. Iniciar sesión con Firebase
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // 2. Obtener el Token JWT
      const idToken = await user.getIdToken();

      // 3. Almacenar el Token de forma segura
      localStorage.setItem('authToken', idToken);

      // 4. Redirigir al dashboard
      navigate('/dashboard');
    } catch (error: any) {
      // 5. Manejo de errores (ej. contraseña incorrecta)
      console.error('Error de login:', error.message);
      // Aquí deberías mostrar el error usando notificaciones de Mantine
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form action="" onSubmit={handleSubmit} className={classes.wrapper}>
      <Paper className={classes.form}>
        <Title order={2} className={classes.title}>
          Bienvenido a protocolos cerveceros
        </Title>

        <TextInput
          label="Usuario o email"
          placeholder="hello@gmail.com"
          size="md"
          radius="md"
          onChange={(e) => setEmail(e.currentTarget.value)}
        />
        <PasswordInput
          label="Contraseña"
          placeholder="******"
          mt="md"
          size="md"
          radius="md"
          onChange={(e) => setPassword(e.currentTarget.value)}
        />
        <Checkbox label="Mantener sesión activa" mt="xl" size="md" />
        <Button
          fullWidth
          mt="xl"
          size="md"
          radius="md"
          // component={Link}
          // to="/user"
          type="submit"
          loading={isLoading}
        >
          Iniciar sesión
        </Button>
        <Center>
          <Anchor component="button" size="sm">
            ¿Olvidaste tu contraseña?
          </Anchor>
        </Center>
      </Paper>
    </form>
  );
};

export default Login;
