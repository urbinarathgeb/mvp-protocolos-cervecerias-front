import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import Page1 from './GuidePages/Page1';
import Page2 from './GuidePages/Page2';
import Page3 from './GuidePages/Page3';
import Page4 from './GuidePages/Page4';
import Page5 from './GuidePages/Page5';

const styles = StyleSheet.create({
  page: {
    padding: 45,
    fontSize: 10,
    fontFamily: 'Helvetica',
    lineHeight: 1.5,
    color: '#333',
  },
  header: {
    marginBottom: 20,
    borderBottom: 1,
    borderBottomColor: '#228be6',
    pb: 10,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1a1b1e',
  },
  breweryName: {
    fontSize: 14,
    color: '#228be6',
    textAlign: 'center',
    marginTop: 5,
    fontWeight: 'bold',
  },
});

export const GeneralGuidePDF = ({
  brewery_name,
}: {
  brewery_name?: string;
}) => (
  <Document title="Manual de Limpieza Completo">
    {/* PÁGINA 1: PORTADA Y SUPERFICIES (POLIURETANO) */}
    <Page style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.mainTitle}>Guía de Limpieza y Desinfección</Text>
        <Text style={styles.breweryName}>
          {brewery_name || 'SU CERVECERÍA'}
        </Text>
      </View>
      {/* TAPICERÍA */}
      <Page1 />
    </Page>

    <Page2 />
    <Page3 />
    <Page4 />
    <Page5 />
  </Document>
);
