import {
  Burger,
  Button,
  Divider,
  Drawer,
  Group,
  ScrollArea,
  Text,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { MantineLogo } from '@mantinex/mantine-logo';
import { Link } from 'react-router-dom';
import classes from './Navbar.module.css';
import duffBeer from '../../assets/duff-beer.svg';

const Navbar = () => {
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] =
    useDisclosure(false);

  return (
    <>
      <header className={classes.header}>
        <Group justify="space-between" h="100%">
          {/* <MantineLogo size={30} /> */}
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Group align="center" gap={0}>
              <img src={duffBeer} alt="Logo cerveza" width={50} />
              <Text className={classes.logoText}>PCA</Text>
            </Group>
          </Link>

          <Group h="100%" gap={0} visibleFrom="sm">
            <Link to="/" className={classes.link}>
              Home
            </Link>
            <a href="#" className={classes.link}>
              Blog
            </a>
            <a href="#" className={classes.link}>
              FAQ
            </a>
          </Group>

          <Group visibleFrom="sm">
            <Button component={Link} to="/login">
              Iniciar sesión
            </Button>
          </Group>

          <Burger
            opened={drawerOpened}
            onClick={toggleDrawer}
            hiddenFrom="sm"
          />
        </Group>
      </header>

      <Drawer
        opened={drawerOpened}
        onClose={closeDrawer}
        size="100%"
        padding="md"
        title="Navigation"
        hiddenFrom="sm"
        zIndex={1000000}
      >
        <ScrollArea h="calc(100vh - 80px)" mx="-md">
          <Divider my="sm" />

          <Link to="/" className={classes.link}>
            Home
          </Link>

          <a href="#" className={classes.link}>
            Learn
          </a>
          <a href="#" className={classes.link}>
            Academy
          </a>

          <Divider my="sm" />

          <Group justify="center" grow pb="xl" px="md">
            <Button component={Link} to="/login">
              Iniciar sesión
            </Button>
          </Group>
        </ScrollArea>
      </Drawer>
    </>
  );
};

export default Navbar;
