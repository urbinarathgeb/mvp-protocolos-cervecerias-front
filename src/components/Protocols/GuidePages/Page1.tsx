import { globalStyles as s } from './GuideStyles.tsx';
import { Text, View } from '@react-pdf/renderer';
import BulletItem from './components/BulletItem.tsx';

export const Page1 = () => {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle}>Tapicería</Text>
      <Text style={s.sectionSubtitle}>Productos de Poliuretano</Text>
      <Text style={s.content}>
        Se recomienda limpiar las superficies siguiendo las pautas sanitarias de
        la planta y las instrucciones establecidas en este documento. Para
        obtener resultados consistentes, utilice los procedimientos indicados a
        continuación.
      </Text>

      <BulletItem
        title="Para suciedad ligera"
        points={[
          'Limpie con una solución al 10% de jabón líquido doméstico en agua tibia, aplicada con un paño suave y húmedo.',
          'Para suciedad adherida, use un cepillo de cerdas suaves con la misma solución.',
          'Enjuague los residuos con un paño húmedo limpio.',
        ]}
      />

      <BulletItem
        title="Para manchas difíciles"
        points={[
          'Aplique suavemente una solución de hipoclorito de sodio al 10% usando un paño blanco suave.',
          'Enjuague completamente para eliminar cualquier remanente de cloro.',
        ]}
      />

      <View style={s.warning}>
        <Text style={s.bold}>AVISO:</Text>
        <Text>
          El material de tapicería es resistente a la mayoría de las manchas de
          uso clínico, pero puede dañarse con yodo, disolventes y colorantes.
          Limpie inmediatamente cualquier derrame.
        </Text>
      </View>
      <Text style={s.sectionSubtitle}>Desinfección</Text>
      <Text style={s.content}>
        La tapicería de vinilo ha sido probada en laboratorio frente a los
        siguientes desinfectantes durante 36 horas sin presentar decoloración ni
        daño:
      </Text>
      <BulletItem
        points={[
          '70% alcohol isopropílico',
          '0.28% amonio cuaternario + 17.2% isopropanol (de fábrica, no mezclar de manera autónoma)',
          '0.25% cloruros de dimetil etil bencil amonio',
          '7.85% hipoclorito de sodio',
          '0.5% peróxido de hidrógeno',
        ]}
      />
    </View>
  );
};

export default Page1;
