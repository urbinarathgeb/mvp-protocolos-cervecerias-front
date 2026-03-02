import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from '@react-pdf/renderer';

// Definición de estilos tipo CSS para el PDF
const styles = StyleSheet.create({
  page: { padding: 40, backgroundColor: '#fff', fontFamily: 'Helvetica' },
  header: {
    marginBottom: 20,
    borderBottom: 2,
    borderBottomColor: '#1a1b1e',
    paddingBottom: 10,
  },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  subtitle: { fontSize: 10, color: '#666', textTransform: 'uppercase' },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 15,
    marginBottom: 20,
  },
  infoBox: { width: '50%', marginBottom: 8 },
  label: { fontSize: 9, color: '#888', marginBottom: 2 },
  value: { fontSize: 11, fontWeight: 'bold' },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    backgroundColor: '#f8f9fa',
    padding: 5,
    marginTop: 10,
    marginBottom: 10,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
    pb: 8,
  },
  stepNumber: { width: 30, fontSize: 12, fontWeight: 'bold', color: '#228be6' },
  stepContent: { flex: 1 },
  stepName: { fontSize: 12, fontWeight: 'bold', marginBottom: 3 },
  stepDesc: { fontSize: 10, lineHeight: 1.4, color: '#444' },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    borderTopWidth: 0.5,
    borderTopColor: '#ccc',
    pt: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerText: { fontSize: 8, color: '#aaa' },
});

export const ProtocolPDF = ({
  protocol,
  steps,
}: {
  protocol: any;
  steps: any[];
}) => {
  const toNumber = (value: unknown) => {
    if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
    if (typeof value === 'string') {
      const normalized = value.replace(',', '.').trim();
      const parsed = Number.parseFloat(normalized);
      return Number.isFinite(parsed) ? parsed : 0;
    }
    return 0;
  };

  const processStepDescription = (
    description: string,
    volume: unknown,
    concentration: unknown,
  ) => {
    if (!description) return '';

    const volumeValue = toNumber(volume);
    const concentrationValue = toNumber(concentration);
    const solutionVolume = volumeValue * 0.3;
    const cantidadKg = (solutionVolume * concentrationValue).toFixed(2);

    return description
      .replace('{{cantidad}}', cantidadKg)
      .replace('{{volumen}}', solutionVolume.toString());
  };
  return (
    <Document>
      <Page style={styles.page}>
        {/* Encabezado */}
        <View style={styles.header}>
          <Text style={styles.subtitle}>Protocolo de Higienización</Text>
          <Text style={styles.title}>{protocol.protocol_code}</Text>
        </View>

        {/* Datos del Equipo */}
        <View style={styles.infoGrid}>
          <View style={styles.infoBox}>
            <Text style={styles.label}>CERVECERÍA</Text>
            <Text style={styles.value}>{protocol.brewery_name}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.label}>EQUIPO</Text>
            <Text style={styles.value}>{protocol.equipment_name}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.label}>MATERIAL / VOLUMEN</Text>
            <Text style={styles.value}>
              {protocol.material_name} - {protocol.volume_liters}L
            </Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.label}>SISTEMA CIP</Text>
            <Text style={styles.value}>
              {protocol.has_cip ? 'Habilitado' : 'No disponible'}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>PASOS DEL PROCEDIMIENTO</Text>

        {/* Listado de Pasos */}
        <View>
          {steps.map((step, index) => (
            <View key={index} style={styles.stepRow}>
              <Text style={styles.stepNumber}>{index + 1}</Text>
              <View style={styles.stepContent}>
                <Text style={styles.stepName}>{step.step_name}</Text>
                <Text style={styles.stepDesc}>
                  {processStepDescription(
                    step.description,
                    protocol.volume_liters,
                    protocol.detergent_concentration ?? protocol.concentration,
                  )}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Pie de página */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Fecha de emisión: {new Date().toLocaleDateString()}
          </Text>
          <Text style={styles.footerText}>
            Firma Responsable: ___________________________
          </Text>
        </View>
      </Page>
    </Document>
  );
};
