import { Container, Text } from '@mantine/core';
import classes from './Hero.module.css';

const Hero = () => {
  return (
    <div className={classes.wrapper}>
      <Container size={700} className={classes.inner}>
        <h1 className={classes.title}>
          Bienvenidos a{' '}
          <Text
            component="span"
            variant="gradient"
            gradient={{ from: 'blue', to: 'cyan' }}
            inherit
          >
            protocolos cerveceros
          </Text>{' '}
          Araucanía
        </h1>

        <Text className={classes.description} color="dimmed">
          El lugar donde encontrarás todo lo que necesitas para que tu cerveza
          sea la mejor.
        </Text>
      </Container>
    </div>
  );
};

export default Hero;
