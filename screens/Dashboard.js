import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Badge, Button, Card, FAB, Paragraph, Text, Title } from 'react-native-paper';

export default function BusinessDashboard() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>KitchSort Dashboard</Text>
        
        {/* Active Shift Card (Searching State) */}
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.row}>
              <Title>Dinner Rush: Chef</Title>
              <Badge style={{backgroundColor: '#FFAB00'}}>Searching</Badge>
            </View>
            <Paragraph>Today • 18:00 - 22:00 • $25/hr</Paragraph>
            <Text style={styles.applicantText}>🔥 3 Pros have applied</Text>
          </Card.Content>
          <Card.Actions>
            <Button mode="contained" onPress={() => {}}>Review Applicants</Button>
          </Card.Actions>
        </Card>

        {/* Active Shift Card (In-Progress State) */}
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.row}>
              <Title>Floor Helper</Title>
              <Badge style={{backgroundColor: '#4CAF50'}}>Active</Badge>
            </View>
            <Paragraph>Worker: Sarah Jenkins (4.8⭐)</Paragraph>
            <Text>Status: Clocked in at 12:04 PM</Text>
          </Card.Content>
          <Card.Actions>
            <Button mode="outlined" onPress={() => {}}>Message Sarah</Button>
          </Card.Actions>
        </Card>
      </ScrollView>

      <Text style={styles.footerText}>Powered by KitchSort 2026</Text>

      {/* Floating Action Button for Posting New Shift */}
      <FAB
        style={styles.fab}
        icon="plus"
        label="Post Shift"
        onPress={() => console.log('Navigate to Post Shift')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  scrollContent: { padding: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#1A1A1A' },
  card: { marginBottom: 16, borderRadius: 12, elevation: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  applicantText: { color: '#6200EE', fontWeight: 'bold', marginTop: 8 },
  fab: { position: 'absolute', margin: 16, right: 0, bottom: 0, backgroundColor: '#FF5733' },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#999',
    paddingBottom: 56,
  },
});