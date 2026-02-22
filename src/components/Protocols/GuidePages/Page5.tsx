import { Page, View, Text } from '@react-pdf/renderer';
import { globalStyles as s } from './GuideStyles';
import BulletItem from './components/BulletItem';
import TablePDF from './components/Table';

const Page5 = () => {
  return (
    <Page style={s.page}>
      <View style={s.section}>
        <Text style={s.sectionSubtitle}>Medidas Generales de Seguridad</Text>
        <BulletItem
          points={[
            'Mantener todos los productos correctamente rotulados.',
            'Contar con ventilación adecuada en áreas de limpieza.',
            'Nunca mezclar hipoclorito con ácidos ni con amonios cuaternarios (riesgo de gases tóxicos).',
            'Almacenar químicos lejos de calor y radiación UV.',
            'Disponer de duchas y lavaojos si es posible.',
          ]}
        />

        <Text style={s.sectionSubtitle}>Números de Emergencia en Chile</Text>
        <TablePDF
          headers={['Servicio', 'Número']}
          colWidths={[60, 40]}
          data={[
            ['Emergencias Químicas / Bomberos', '132'],
            ['Ambulancias / SAMU', '131'],
            ['Carabineros de Chile', '133'],
            [
              'CITUC — Centro de Información Toxicológica UC (24/7 atención a intoxicaciones químicas) EMERGENCIA TOXICOLÓGICA',
              '+562 26353800',
            ],
            [
              'CITUC — Centro de Información Toxicológica UC (24/7 atención a intoxicaciones químicas) EMERGENCIA QUÍMICA',
              '+562 22473600',
            ],
          ]}
        />
        <Text style={s.content}>
          Table 3: Números oficiales de emergencia en Chile.
        </Text>
      </View>
    </Page>
  );
};

export default Page5;
