import React from 'react';
import { Page, View, Text } from '@react-pdf/renderer';
import { globalStyles as s } from './GuideStyles.tsx';
import BulletItem from './components/BulletItem';

const Page3 = () => {
  return (
    <Page style={s.page}>
      <View style={s.section}>
        <Text style={s.sectionSubtitle}>
          Lista de Utensilios Comunes Recomendados
        </Text>
        <BulletItem
          points={[
            'Guantes de nitrilo o látex para labores generales.',
            'Esponjas de microfibra.',
            'Cepillos de cerdas suaves.',
            'Paños de algodón sin pelusa.',
            'Detergente neutro o solución jabonosa suave.',
            'Botellas rociadoras para soluciones de limpieza.',
            'Guantes resistentes al calor o químicos según la operación.',
          ]}
        ></BulletItem>
      </View>
    </Page>
  );
};

export default Page3;
