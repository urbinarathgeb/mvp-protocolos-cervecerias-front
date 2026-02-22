import { Text, View, Page } from '@react-pdf/renderer';
import { globalStyles as s } from './GuideStyles.tsx';
import BulletItem from './components/BulletItem.tsx';

const Page2 = () => {
  return (
    <Page style={s.page}>
      <View style={s.section}>
        <Text style={s.sectionTitle}>Superficies Metálicas Pintadas</Text>
        <BulletItem
          points={[
            'Limpie las superficies pintadas con un paño suave y detergente neutro.',
            'Evite productos abrasivos que puedan dañar la pintura.',
            'Se recomienda limpieza semanal como mínimo.',
          ]}
        ></BulletItem>

        <Text style={s.sectionSubtitle}>
          Consideraciones de Limpieza y Mantenimiento de Materiales
        </Text>

        <Text style={s.subtitle}>Acero Inoxidable (AISI 304 y AISI 316)</Text>

        <BulletItem
          title="Recomendaciones Generales"
          points={[
            'Utilizar paños suaves, esponjas no abrasivas o microfibra.',
            'Emplear detergentes neutros o soluciones jabonosas suaves.',
            'Enjuagar abundantemente para eliminar restos químicos.',
            'Secar completamente para evitar manchas y depósitos minerales.',
          ]}
        />

        <BulletItem
          title="Evitar"
          points={[
            'Virutilla de acero o esponjas metálicas (pueden rayar y contaminar con hierro).',
            'Limpiadores clorados o con altos niveles de cloruros, especialmente en acero 304.',
            'Contacto prolongado con ácidos fuertes sin enjuague inmediato.',
            'Utensilios abrasivos y lijas.',
          ]}
        />

        <BulletItem
          title="Diferencias entre 304 y 316"
          points={[
            'AISI 304: más susceptible a corrosión por cloruros y ambientes salinos.',
            'AISI 316: mayor resistencia al picado gracias al molibdeno; aun así, debe evitarse el contacto con cloruros concentrados o mal enjuagados.',
          ]}
        />

        <Text style={s.subtitle}>
          Plásticos (PP, PE, PET u otros de uso alimentario)
        </Text>

        <BulletItem
          title="Recomendaciones Generales"
          points={[
            'Lavado con detergentes neutros y agua tibia.',
            'Evitar exceder la temperatura máxima recomendada por el fabricante',
            'Usar esponjas suaves para prevenir microfisuras.',
            'Secar completamente para evitar proliferación microbiana.',
          ]}
        />
      </View>

      <BulletItem
        title="Evitar"
        points={[
          'Solventes como alcoholes fuertes, acetona o thinner.',
          'Agua demasiado caliente en plásticos no termoestables.',
          'Esponjas abrasivas o cepillos rígidos.',
          'Exposición prolongada al sol si el plástico no es UV-estable',
        ]}
      />
    </Page>
  );
};

export default Page2;
