import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { List, Avatar, Button, Text, Divider, Chip } from 'react-native-paper';

export default function ReviewApplicants() {
  const applicants = [
    { id: '1', name: 'Rahul S.', rating: '4.9', role: 'Head Chef', shifts: 124, status: 'Top Rated' },
    { id: '2', name: 'Priya K.', rating: '4.7', role: 'All-rounder', shifts: 45, status: 'Reliable' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Applicants for Dinner Rush</Text>
      {applicants.map((item) => (
        <View key={item.id}>
          <List.Item
            title={item.name}
            description={`${item.role} • ${item.shifts} shifts completed`}
            left={props => <Avatar.Text {...props} size={48} label={item.name[0]} />}
            right={() => (
              <View style={styles.rightContainer}>
                <Text style={styles.rating}>⭐ {item.rating}</Text>
                <Chip icon="check-decagram" style={styles.chip}>{item.status}</Chip>
              </View>
            )}
          />
          <View style={styles.actionButtons}>
            <Button mode="outlined" style={styles.btn}>View Bio</Button>
            <Button mode="contained" buttonColor="#4CAF50" onPress={() => {}}>Hire Now</Button>
          </View>
          <Divider />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 10 },
  title: { fontSize: 20, fontWeight: 'bold', marginVertical: 15 },
  rightContainer: { alignItems: 'flex-end', justifyContent: 'center' },
  rating: { fontWeight: 'bold', color: '#f1c40f' },
  chip: { height: 28, marginTop: 4 },
  actionButtons: { flexDirection: 'row', justifyContent: 'flex-end', paddingBottom: 15, gap: 10 },
  btn: { borderRadius: 8 }
});