import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Text, Chip, Title, HelperText, Switch } from 'react-native-paper';

const roles = ['Chef', 'Sous Chef', 'Line Cook', 'Dishwasher', 'Barista', 'Runner', 'Cleaner'];

export default function PostJob() {
  const [role, setRole] = useState('Chef');
  const [venueName, setVenueName] = useState('TWFS Cafe');
  const [location, setLocation] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [shiftTime, setShiftTime] = useState('');
  const [notes, setNotes] = useState('');
  const [notifyNearby, setNotifyNearby] = useState(true);

  const hasErrors = () => !role || !venueName || !location || !hourlyRate || !shiftTime;

  const handlePost = async () => {
    try {
      await fetch('http://localhost:4000/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': 'employer-1',
          'x-user-role': 'EMPLOYER',
        },
        body: JSON.stringify({
          role,
          venueName,
          location,
          hourlyRate: Number(hourlyRate),
          shiftTime,
          notes,
          notifyNearby,
        }),
      });
    } catch (e) {
      console.warn('Failed to post job', e);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Title style={styles.header}>Create a shift</Title>
      <Text style={styles.subtext}>
        Post a job that will sync to the KitchSort freelancer app so nearby Pros get notified.
      </Text>

      <Text style={styles.label}>Role needed</Text>
      <View style={styles.chipRow}>
        {roles.map((r) => (
          <Chip
            key={r}
            selected={role === r}
            onPress={() => setRole(r)}
            style={[styles.chip, role === r && styles.chipSelected]}
            textStyle={{ color: role === r ? '#fff' : '#333' }}
          >
            {r}
          </Chip>
        ))}
      </View>
      <HelperText type="info" visible>
        Choose the closest role to what you need on the floor.
      </HelperText>

      <TextInput
        mode="outlined"
        label="Venue / brand name"
        value={venueName}
        onChangeText={setVenueName}
        style={styles.input}
      />

      <TextInput
        mode="outlined"
        label="Location (area, city)"
        placeholder="E.g. Bandra West, Mumbai"
        value={location}
        onChangeText={setLocation}
        style={styles.input}
      />

      <TextInput
        mode="outlined"
        label="Shift time"
        placeholder="Today • 18:00 - 22:00"
        value={shiftTime}
        onChangeText={setShiftTime}
        style={styles.input}
      />

      <TextInput
        mode="outlined"
        label="Hourly rate (in ₹)"
        keyboardType="numeric"
        value={hourlyRate}
        onChangeText={setHourlyRate}
        style={styles.input}
      />

      <TextInput
        mode="outlined"
        label="Notes for the Pro (optional)"
        placeholder="Dress code, reporting point, contact person…"
        multiline
        numberOfLines={3}
        value={notes}
        onChangeText={setNotes}
        style={styles.input}
      />

      <View style={styles.notifyRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.notifyLabel}>Notify nearby Pros</Text>
          <Text style={styles.notifyHint}>
            Sends a push in the freelancer app to people within your radius.
          </Text>
        </View>
        <Switch value={notifyNearby} onValueChange={setNotifyNearby} color="#FF5733" />
      </View>

      <Button
        mode="contained"
        buttonColor="#FF5733"
        style={styles.postButton}
        disabled={hasErrors()}
        onPress={handlePost}
      >
        Post job to KitchSort network
      </Button>

      <Text style={styles.footerText}>Powered by KitchSort 2026</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtext: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  chip: {
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
  },
  chipSelected: {
    backgroundColor: '#FF5733',
  },
  input: {
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  notifyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  notifyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  notifyHint: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  postButton: {
    marginTop: 8,
    borderRadius: 8,
    paddingVertical: 4,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#999',
    marginTop: 16,
  },
});

