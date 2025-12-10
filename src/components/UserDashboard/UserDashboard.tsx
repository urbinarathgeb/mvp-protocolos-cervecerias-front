import {
  IconFileAnalytics,
  IconPresentationAnalytics,
  IconSettingsAutomation,
  IconUser,
} from '@tabler/icons-react';
import { ScrollArea } from '@mantine/core';
import LinksGroup from '../LinksGroup/LinksGroup';
import UserButton from '../UserButton/UserButton';
import classes from './UserDashboard.module.css';

const mockdata = [
  { label: 'Perfil', icon: IconUser },

  { label: 'Encuesta', icon: IconFileAnalytics },
  { label: 'Protocolo', icon: IconPresentationAnalytics },
  { label: 'Editar', icon: IconSettingsAutomation },
];

const UserDasboard = () => {
  const links = mockdata.map((item) => (
    <LinksGroup {...item} key={item.label} />
  ));

  return (
    <section>
      <nav className={classes.navbar}>
        <ScrollArea className={classes.links}>
          <div className={classes.linksInner}>{links}</div>
        </ScrollArea>

        <div className={classes.footer}>
          <UserButton />
        </div>
      </nav>
    </section>
  );
};

export default UserDasboard;
