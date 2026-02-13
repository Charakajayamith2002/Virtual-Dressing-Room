import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

// Define styles for the PDF document
const styles = StyleSheet.create({
  page: {
    padding: 20,
  },
  section: {
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    fontSize: 12,
  },
});

const ModelPDF = ({ modelState, modelName }) => (
  <Document>
    <Page style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.title}>{modelName}</Text>
        <Text style={styles.content}>Current Model: {modelState.current || 'None'}</Text>
        <Text style={styles.content}>Colors:</Text>
        {Object.entries(modelState.colors).map(([key, value]) => (
          <Text key={key} style={styles.content}>{`${key}: ${value}`}</Text>
        ))}
        {/* Add the "4to" field if it exists in modelState */}
        {modelState.hasOwnProperty('4to') && (
          <Text style={styles.content}>4to: {modelState['4to'] || 'Not specified'}</Text>
        )}
    
                            <Text style={styles.copyright}>
                                This PDF document and its content, including text, images, and
                                formatting, are protected by copyright law.
                                The document has been
                                generated using an automated system
                                developed by Virtual Dressing Room. The use, reproduction, distribution, or
                                modification of this document or its content without prior written
                                permission from Virtual Dressing Room System is strictly
                                prohibited and may result in legal action
                            </Text>
                
      </View>
    </Page>
  </Document>
);

export default ModelPDF;
