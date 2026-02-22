import { StyleSheet } from '@react-pdf/renderer';

export const globalStyles = StyleSheet.create({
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
  section: { marginTop: 15, marginBottom: 10 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    backgroundColor: '#f1f3f5',
    // padding: 5,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  sectionSubtitle: {
    fontSize: 12,
    fontWeight: 'bold',
    // padding: 5,
    color: '#000',
    marginBottom: 12,
    textDecoration: 'underline',
  },
  subtitle: {
    fontSize: 11,
    fontWeight: 'bold',
    // padding: 5,
    color: '#000',
    marginBottom: 8,
  },
  content: { marginBottom: 8 },
  bold: { fontWeight: 'bold' },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 45,
    right: 45,
    fontSize: 8,
    textAlign: 'center',
    borderTop: 0.5,
    pt: 5,
    color: '#999',
  },

  warning: {
    marginVertical: 10,
    padding: 10,
    borderLeft: 4,
    borderLeftColor: '#fab005',
    backgroundColor: '#fff9db',
  },

  // El "CSS" para las listas que no fallará
  listTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  listItem: { flexDirection: 'row', marginBottom: 5 },
  bullet: { width: 15, fontWeight: 'bold' },
  listItemContent: { flex: 1 },
});
