import { Anchor, Container, Group, Text } from '@mantine/core';
import classes from './Footer.module.css';
import duffBeer from '../../assets/duff-beer.svg';
import { Link } from 'react-router-dom';

const links = [
  { link: '#', label: 'Contact' },
  { link: '#', label: 'Privacy' },
];

const Footer = () => {
  const items = links.map((link) => (
    <Anchor<'a'>
      c="dimmed"
      key={link.label}
      href={link.link}
      onClick={(event) => event.preventDefault()}
      size="sm"
    >
      {link.label}
    </Anchor>
  ));

  return (
    <div className={classes.footer}>
      <Container className={classes.inner}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <Group align="center" gap={0}>
            <img src={duffBeer} alt="Logo cerveza" width={30} />
            <Text className={classes.logoText}>PCA</Text>
          </Group>
        </Link>
        <Group className={classes.links}>{items}</Group>
      </Container>
    </div>
  );
};

export default Footer;
