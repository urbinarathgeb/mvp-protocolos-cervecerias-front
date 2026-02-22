import { Page, View, Text } from '@react-pdf/renderer';
import { globalStyles as s } from './GuideStyles';
import TablePDF from './components/Table';

const Page4 = () => {
  return (
    <Page style={s.page}>
      <View style={s.section}>
        <Text style={s.sectionTitle}>
          Seguridad Química, EPPs y Números de Emergencia
        </Text>
        <Text style={s.sectionSubtitle}>
          Sustancias Peligrosas Utilizadas en Procedimientos de Limpieza
        </Text>
        <Text style={s.content}>
          A continuación se presentan los principales productos químicos
          mencionados en este protocolo, junto con sus peligros según el Sistema
          Globalmente Armonizado (GHS):
        </Text>

        <TablePDF
          headers={['Sustancia', 'Peligros GHS', 'Indicaciones de Riesgo (H)']}
          colWidths={[30, 30, 40]}
          data={[
            [
              'Alcohol isopropílico 70%',
              ['Líquido	inflamable (GHS02)', 'Irritación	ocular (GHS07)'],
              'H225: Líquido y vapores muy inflamables. H319: Provoca irritación ocular.',
            ],
            [
              'Hipoclorito de sodio (lejía)',
              ['Corrosivo (GHS05)', 'Nocivo para el ambiente acuático (GHS09)'],
              'H290: Puede ser corrosivo para los metales. H314: Provoca quemaduras graves. H400: Muy tóxico para los organismos acuáticos.',
            ],
            [
              'Peróxido de hidrógeno (0.5–3%)',
              ['Oxidante (GHS03)', 'Irritación ocular y dérmica (GHS07)'],
              'H272: Puede agravar incendios; comburente. H315: Causa irritación cutánea. H319: Provoca irritación ocular grave.',
            ],
            [
              'Amonios cuaternarios (QA)',
              ['Irritación cutánea (GHS07)', 'Tóxico acuático (GHS09)'],
              'H315: Irritación de la piel. H400: Muy tóxico para la vida acuática.',
            ],
          ]}
        />
        <Text style={s.content}>
          Tabla 1: Clasificación GHS de sustancias utilizadas en limpieza y
          desinfección.
        </Text>

        <Text style={s.sectionSubtitle}>
          Equipos de Protección Personal Recomendados
        </Text>
        <TablePDF
          headers={['Actividad', 'EPP Recomendado']}
          colWidths={[50, 60]}
          data={[
            [
              'Manipulación de detergentes neutros',
              [
                'Guantes de nitrilo.',
                'Delantal impermeable.',
                'Zapatos cerrados antideslizantes.',
              ],
            ],
            [
              'Uso de hipoclorito, peróxido o amonios cuaternarios',
              [
                'Guantes de nitrilo de alta resistencia.',
                'Protección ocular (antiparras o visor).',
                'Delantal impermeable de PVC.',
                'Mascarilla P100 / multiproposito si existe riesgo de vapores.',
              ],
            ],
            [
              'Limpieza con alcohol isopropílico',
              [
                'Guantes de nitrilo.',
                'Gafas de seguridad.',
                'Evitar fuentes de ignición (no fumar, no chispas).',
              ],
            ],
            [
              'Lavado y enjuague de superficies',
              ['Guantes de uso general.', 'Botas de goma'],
            ],
          ]}
        />
        <Text style={s.content}>
          Table 2: Recomendación de EPP según actividad.
        </Text>
      </View>
    </Page>
  );
};

export default Page4;
