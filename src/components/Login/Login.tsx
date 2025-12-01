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
import classes from './Login.module.css';
const Login = () => {
  return (
    <div className={classes.wrapper}>
      <Paper className={classes.form}>
        <Title order={2} className={classes.title}>
          Bienvenido a protocolos cerveceros
        </Title>

        <TextInput
          label="Usuario o email"
          placeholder="hello@gmail.com"
          size="md"
          radius="md"
        />
        <PasswordInput
          label="Contraseña"
          placeholder="******"
          mt="md"
          size="md"
          radius="md"
        />
        <Checkbox label="Mantener sesión activa" mt="xl" size="md" />
        <Button fullWidth mt="xl" size="md" radius="md">
          Iniciar sesión
        </Button>
        <Center>
          <Anchor component="button" size="sm">
            ¿Olvidaste tu contraseña?
          </Anchor>
        </Center>
      </Paper>
    </div>
  );
};

export default Login;
