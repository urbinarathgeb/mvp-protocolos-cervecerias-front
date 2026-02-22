import { Text, View, StyleSheet } from '@react-pdf/renderer';

type CellContent = string | string[];

interface TablePDFProps {
  headers: string[];
  data: CellContent[][];
  colWidths?: number[];
}

const styles = StyleSheet.create({
  table: {
    width: '100%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#000',
    marginVertical: 10,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomColor: '#000',
    borderBottomWidth: 1,
    minHeight: 25,
    alignItems: 'stretch',
  },
  tableLastRow: {
    borderBottomWidth: 0,
  },
  tableHeader: {
    backgroundColor: '#e4e4e4',
  },
  tableCol: {
    borderRightColor: '#000',
    borderRightWidth: 1,
    padding: 5,
  },
  tableColLast: {
    borderRightWidth: 0,
  },
  cellText: {
    fontSize: 9,
    lineHeight: 1.4,
  },
  headerText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  bulletItem: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  bulletSymbol: {
    width: 10,
    fontSize: 9,
  },
});

const TablePDF = ({ headers, data, colWidths }: TablePDFProps) => {
  const colCount = headers.length;

  const getColWidth = (index: number) => {
    if (colWidths && colWidths[index] !== undefined) {
      return { width: `${colWidths[index]}%` };
    }
    return { width: `${100 / colCount}%` };
  };

  const renderCell = (cell: CellContent, key: string) => {
    if (Array.isArray(cell)) {
      const items = cell.map((item, i) => (
        <View key={`${key}-b-${i}`} style={styles.bulletItem}>
          <Text style={styles.bulletSymbol}>•</Text>
          <Text style={styles.cellText}>{item}</Text>
        </View>
      ));
      return items;
    }
    return <Text style={styles.cellText}>{cell}</Text>;
  };

  const headerCols = headers.map((header, i) => {
    const isLast = i === colCount - 1;
    const colStyle = {
      ...styles.tableCol,
      ...getColWidth(i),
      ...(isLast ? styles.tableColLast : {}),
    };
    return (
      <View key={`h-${i}`} style={colStyle}>
        <Text style={styles.headerText}>{header}</Text>
      </View>
    );
  });

  const bodyRows = data.map((row, rowIndex) => {
    const isLastRow = rowIndex === data.length - 1;
    const rowStyle = {
      ...styles.tableRow,
      ...(isLastRow ? styles.tableLastRow : {}),
    };

    const cells = row.map((cell, cellIndex) => {
      const isLast = cellIndex === colCount - 1;
      const colStyle = {
        ...styles.tableCol,
        ...getColWidth(cellIndex),
        ...(isLast ? styles.tableColLast : {}),
      };
      return (
        <View key={`c-${rowIndex}-${cellIndex}`} style={colStyle}>
          {renderCell(cell, `${rowIndex}-${cellIndex}`)}
        </View>
      );
    });

    return (
      <View key={`r-${rowIndex}`} style={rowStyle} wrap={false}>
        {cells}
      </View>
    );
  });

  return (
    <View style={styles.table}>
      <View style={[styles.tableRow, styles.tableHeader]}>{headerCols}</View>
      {bodyRows}
    </View>
  );
};

export default TablePDF;
